# 过场视频文件放置说明 (`public/videos/`)

本游戏支持在开局出场、Boss 登场和通关胜利时自动播放外部高清过场视频；若对应槽位暂无视频文件，系统将自动无缝回退至 **3D 实时运镜过场动画**，绝不会报错或卡死。

---

## 一、推荐视频规格

- **分辨率与画幅**：`1920 × 1080`（16:9 横屏，可直接使用「开发者摄影棚」导出的 1080p 首尾帧图生视频）
- **文件格式**：`.mp4`（推荐 H.264 编码 + AAC 音频）或 `.webm`（同名同时存在时优先使用 `.mp4`）
- **建议时长**：`3 ~ 6` 秒（紧扣爽游快节奏，支持玩家按 `Space` / `ESC` / 点击随时跳过）

---

## 二、13 个专属槽位 + 2 个通用回退命名表

将做好的视频按下列**精确文件名**放入当前目录（`public/videos/`）即可自动生效：

### 1. 主角开局出场（优先专属 → 回退通用 → 回退 3D 实时演出）
| 角色 | 专属文件名 | 通用回退文件名 |
| :--- | :--- | :--- |
| 凯 (Kai · 火焰) | `intro_kai.mp4` | `intro_default.mp4` |
| 杰 (Jay · 雷电) | `intro_jay.mp4` | `intro_default.mp4` |
| 赞 (Zane · 寒冰) | `intro_zane.mp4` | `intro_default.mp4` |
| 寇 (Cole · 大地) | `intro_cole.mp4` | `intro_default.mp4` |
| 劳埃德 (Lloyd · 黄金能量) | `intro_lloyd.mp4` | `intro_default.mp4` |

### 2. 阶段 Boss 登场（优先专属 → 回退 3D 实时演出）
| Boss | 专属文件名 |
| :--- | :--- |
| 萨穆凯 (Samukai · 四臂骷髅将军) | `boss_samukai.mp4` |
| 派梭 (Pythor · 蛇怪大将军) | `boss_pythor.mp4` |
| 加满都魔王 (Lord Garmadon · 暗影四臂霸主) | `boss_garmadon.mp4` |

### 3. 通关胜利动画（优先专属 → 回退通用 → 回退 3D 实时演出）
| 角色 | 专属文件名 | 通用回退文件名 |
| :--- | :--- | :--- |
| 凯 (Kai) | `victory_kai.mp4` | `victory_default.mp4` |
| 杰 (Jay) | `victory_jay.mp4` | `victory_default.mp4` |
| 赞 (Zane) | `victory_zane.mp4` | `victory_default.mp4` |
| 寇 (Cole) | `victory_cole.mp4` | `victory_default.mp4` |
| 劳埃德 (Lloyd) | `victory_lloyd.mp4` | `victory_default.mp4` |

---

## 三、如何快速制作并预览

1. 在游戏网址末尾加上 `?dev=1` 或按 **`F9`** 解锁开发者模式，打开主菜单右上角的 **「🎬 开发者摄影棚」**。
2. 在左侧选择任意预设主题，用「首帧机位 / 尾帧机位」或自由拖曳相机，点击 **「📸 一键连拍首帧+尾帧」** 下载 1920×1080 纯净无 UI 截图。
3. 将首尾帧放入你常用的图生视频模型生成 3~6 秒视频后，可在摄影棚右下角直接 **拖入本地 MP4 文件试播** 验证宽屏与字幕效果，满意后重命名为上表文件名放入本目录并重新构建即可。
