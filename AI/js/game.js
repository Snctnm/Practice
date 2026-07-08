import { LEVELS } from './levels.js';
import { NodeEditor } from './editor.js';
import { Simulator } from './simulator.js';
import { RoverView } from './rover.js';
import { getNodeDef } from './nodes.js';

export class Game {
  constructor() {
    this.currentLevel = 1;
    this.completedLevels = new Set(JSON.parse(localStorage.getItem('rover-completed') || '[]'));
    this.isRunning = false;

    this.editor = new NodeEditor(
      document.getElementById('editor-canvas'),
      document.getElementById('connections-svg'),
      document.getElementById('node-palette'),
      () => this.onEditorChange()
    );

    this.rover = new RoverView(document.getElementById('rover-canvas'));
    this.simulator = null;

    this.bindUI();
    this.editor.initEvents();
    this.showStartModal();
  }

  bindUI() {
    document.getElementById('btn-run').addEventListener('click', () => this.runSimulation());
    document.getElementById('btn-restart').addEventListener('click', () => this.restartLevel());
    document.getElementById('btn-start').addEventListener('click', () => this.startGame());
    document.getElementById('btn-prev-level').addEventListener('click', () => this.changeLevel(-1));
    document.getElementById('btn-next-level').addEventListener('click', () => this.changeLevel(1));
    document.getElementById('btn-victory-restart').addEventListener('click', () => {
      this.hideVictoryModal();
      this.restartLevel();
    });
    document.getElementById('btn-victory-next').addEventListener('click', () => {
      this.hideVictoryModal();
      if (this.currentLevel < LEVELS.length - 1) {
        this.loadLevel(this.currentLevel + 1);
      }
    });
  }

  showStartModal() {
    const modal = document.getElementById('start-modal');
    const select = document.getElementById('level-select');
    select.innerHTML = LEVELS.map((l, i) => `
      <div class="level-option ${i === 0 ? 'selected' : ''} ${this.completedLevels.has(l.id) ? 'completed' : ''}" data-level="${i}">
        <span class="level-num">${l.id}</span>
        <div class="level-info">
          <div class="l-name">${l.title}</div>
          <div class="l-desc">${l.subtitle}</div>
        </div>
      </div>`).join('');

    select.querySelectorAll('.level-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        select.querySelectorAll('.level-option').forEach((o) => o.classList.remove('selected'));
        opt.classList.add('selected');
        this.currentLevel = parseInt(opt.dataset.level, 10);
      });
    });

    modal.hidden = false;
  }

  startGame() {
    document.getElementById('start-modal').hidden = true;
    this.loadLevel(this.currentLevel);
  }

  loadLevel(index) {
    if (index < 0 || index >= LEVELS.length) return;
    this.currentLevel = index;
    const level = LEVELS[index];
    this.simulator = new Simulator(level);

    this.editor.clear();
    this.editor.setPalette(level.palette);
    this.rover.setLevel(level);
    this.rover.setSystems(level.systems.map((s) => ({ ...s })));
    this.rover.reset();

    this.updateHeader(level);
    this.updateProblems(level.problems);
    this.setProgress(0);
    this.clearLog();
    this.hideFeedback();
    this.hideVictoryModal();
    this.hideMissionAnimation();

    document.getElementById('alarm-light').classList.remove('ok');
    document.getElementById('btn-prev-level').disabled = index === 0;
    document.getElementById('btn-next-level').disabled = index >= LEVELS.length - 1;

    this.log(`Уровень ${level.id}: ${level.title}`, 'info');
    this.log(level.problem, 'warn');
    this.log('Перетащите ноды из палитры и соедините их в рабочую цепочку.', 'info');
    this.log('Подсказка: тяните от зелёного порта (выход) к синему (вход). ПКМ по линии — удалить связь.', 'info');

    this.markBrokenNodes(level);
  }

  markBrokenNodes(level) {
    const errors = new Set([level.brokenNode]);
    this.editor.setNodeStates({ errors, ok: new Set(), running: new Set() });
  }

  updateHeader(level) {
    document.getElementById('level-badge').textContent = `УРОВЕНЬ ${level.id}/${LEVELS.length}`;
    document.getElementById('level-title').textContent = level.title;
  }

  updateProblems(problems) {
    const list = document.getElementById('problem-list');
    list.innerHTML = problems.map((p) => `
      <li class="problem-item" data-id="${p.id}">
        <span class="p-status critical">CRITICAL</span>
        <span>${p.text}</span>
      </li>`).join('');
  }

  fixProblem(id) {
    const item = document.querySelector(`.problem-item[data-id="${id}"]`);
    if (item) {
      item.classList.add('fixed');
      item.querySelector('.p-status').textContent = 'OK';
      item.querySelector('.p-status').className = 'p-status ok';
    }
  }

  setProgress(pct) {
    document.getElementById('progress-fill').style.width = (pct * 100) + '%';
    document.getElementById('progress-text').textContent = Math.round(pct * 100) + '%';
  }

  log(msg, type = '') {
    const el = document.getElementById('system-log');
    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;
    entry.textContent = `> ${msg}`;
    el.appendChild(entry);
    el.scrollTop = el.scrollHeight;
  }

  clearLog() {
    document.getElementById('system-log').innerHTML = '';
  }

  showFeedback(success, text) {
    const block = document.getElementById('feedback-block');
    block.hidden = false;
    block.className = `feedback-block ${success ? 'success' : 'error'}`;
    document.getElementById('feedback-icon').textContent = success ? '✓' : '✗';
    document.getElementById('feedback-text').textContent = text;
  }

  hideFeedback() {
    document.getElementById('feedback-block').hidden = true;
  }

  showMissionAnimation(text) {
    const el = document.getElementById('mission-animation');
    document.getElementById('anim-text').textContent = text;
    el.hidden = false;
  }

  hideMissionAnimation() {
    document.getElementById('mission-animation').hidden = true;
  }

  onEditorChange() {
    if (this.isRunning) return;
    const level = LEVELS[this.currentLevel];
    const { nodes, connections } = this.editor.getState();
    const result = this.simulator.validate(nodes, connections);

    const errors = new Set();
    if (!result.valid) {
      errors.add(level.brokenNode);
    }
    this.editor.setNodeStates({ errors, ok: new Set(), running: new Set() });

    const brokenConns = this.simulator.getBrokenConnectionIndices(nodes, connections, result.chain);
    this.editor.renderConnections(brokenConns);
  }

  async runSimulation() {
    if (this.isRunning) return;
    const level = LEVELS[this.currentLevel];
    const { nodes, connections } = this.editor.getState();

    if (nodes.length === 0) {
      this.showFeedback(false, 'Добавьте ноды на рабочее поле из палитры слева.');
      this.log('Ошибка: нет нодов на поле', 'error');
      return;
    }

    const preCheck = this.simulator.validate(nodes, connections);
    if (!preCheck.valid) {
      this.showFeedback(false, preCheck.errors.join('\n'));
      preCheck.errors.forEach((e) => this.log(e, 'error'));
      preCheck.warnings.forEach((w) => this.log(w, 'warn'));

      const brokenConns = this.simulator.getBrokenConnectionIndices(nodes, connections, preCheck.chain);
      this.editor.renderConnections(brokenConns);
      this.editor.setNodeStates({ errors: new Set([level.brokenNode]), ok: new Set(), running: new Set() });
      return;
    }

    this.isRunning = true;
    this.hideFeedback();
    document.getElementById('btn-run').disabled = true;
    this.log('▶ Запуск симуляции...', 'info');

    const running = new Set();
    const ok = new Set();

    await this.simulator.runSimulation(nodes, connections, {
      onStep: async (text, progress) => {
        this.showMissionAnimation(text);
        this.log(text, 'info');
        this.setProgress(progress);
        const stepIdx = Math.floor(progress * (level.animationSteps?.length || 1));
        await this.rover.playAnimation(level.id, stepIdx);
      },
      onNodeActive: (type) => {
        running.clear();
        running.add(type);
        this.editor.setNodeStates({ errors: new Set(), ok, running });

        const def = getNodeDef(type);
        this.log(`Активен: ${def?.title || type}`, 'info');

        const activeConn = new Set();
        connections.forEach((c, idx) => {
          const from = nodes.find((n) => n.id === c.fromNode);
          if (from?.type === type) activeConn.add(idx);
        });
        this.editor.renderConnections(null, activeConn);
      },
      onComplete: () => {
        preCheck.chain.forEach((t) => ok.add(t));
        this.editor.setNodeStates({ errors: new Set(), ok, running: new Set() });
        this.editor.renderConnections();

        level.problems.forEach((p) => this.fixProblem(p.id));
        this.setProgress(1);
        document.getElementById('alarm-light').classList.add('ok');
        this.showFeedback(true, level.victoryMessage);
        this.log('✓ Система восстановлена!', 'success');
        this.hideMissionAnimation();

        this.completedLevels.add(level.id);
        localStorage.setItem('rover-completed', JSON.stringify([...this.completedLevels]));

        setTimeout(() => this.showVictoryModal(level), 1200);
      },
      onError: (errors, warnings) => {
        this.showFeedback(false, errors.join('\n'));
        errors.forEach((e) => this.log(e, 'error'));
        warnings.forEach((w) => this.log(w, 'warn'));
        this.editor.setNodeStates({
          errors: new Set([level.brokenNode]),
          ok: new Set(),
          running: new Set(),
        });
      },
    });

    this.isRunning = false;
    document.getElementById('btn-run').disabled = false;
  }

  showVictoryModal(level) {
    const modal = document.getElementById('victory-modal');
    document.getElementById('victory-message').textContent = level.victoryMessage;
    const nextBtn = document.getElementById('btn-victory-next');
    nextBtn.hidden = this.currentLevel >= LEVELS.length - 1;
    modal.hidden = false;
  }

  hideVictoryModal() {
    document.getElementById('victory-modal').hidden = true;
  }

  restartLevel() {
    this.loadLevel(this.currentLevel);
  }

  changeLevel(delta) {
    const next = this.currentLevel + delta;
    if (next >= 0 && next < LEVELS.length) {
      this.loadLevel(next);
    }
  }
}
