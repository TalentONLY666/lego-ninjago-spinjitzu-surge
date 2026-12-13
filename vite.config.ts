import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const VIRTUAL_VIDEO_LIST_ID = 'virtual:cinematic-videos';
const RESOLVED_VIRTUAL_VIDEO_LIST_ID = `\0${VIRTUAL_VIDEO_LIST_ID}`;

/**
 * 扫描 public/videos 目录生成过场视频文件名清单：
 * - 运行时无需 fetch 探测（零 404 控制台报错）
 * - 把生成的 .mp4 / .webm 放入 public/videos/ 后立即被识别
 */
function cinematicVideosManifestPlugin(): Plugin {
  const readVideoFiles = (): string[] => {
    const videosDir = path.resolve(process.cwd(), 'public', 'videos');
    if (!fs.existsSync(videosDir)) return [];
    try {
      return fs
        .readdirSync(videosDir)
        .filter((file) => /\.(mp4|webm)$/i.test(file))
        .sort();
    } catch {
      return [];
    }
  };

  return {
    name: 'cinematic-videos-manifest',
    resolveId(id) {
      if (id === VIRTUAL_VIDEO_LIST_ID) {
        return RESOLVED_VIRTUAL_VIDEO_LIST_ID;
      }
      return null;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_VIDEO_LIST_ID) {
        const files = readVideoFiles();
        return `export const AVAILABLE_CINEMATIC_VIDEOS = ${JSON.stringify(files)};\n`;
      }
      return null;
    },
    configureServer(server) {
      const videosDir = path.resolve(process.cwd(), 'public', 'videos');
      if (fs.existsSync(videosDir)) {
        server.watcher.add(videosDir);
      }
      const invalidate = (file: string): void => {
        if (!file.includes(`${path.sep}videos${path.sep}`)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_VIDEO_LIST_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
        }
      };
      server.watcher.on('add', invalidate);
      server.watcher.on('unlink', invalidate);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [cinematicVideosManifestPlugin()],
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
