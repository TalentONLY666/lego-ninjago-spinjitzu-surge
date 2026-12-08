import './styles/main.css';
import { GameEngine } from './game/GameEngine';

const appEl = document.getElementById('app');
if (!appEl) {
  throw new Error('未找到 #app 挂载容器');
}

const engine = new GameEngine(appEl);

window.addEventListener('beforeunload', () => {
  engine.dispose();
});
