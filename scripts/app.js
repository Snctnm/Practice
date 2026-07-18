import { LEVELS } from './levels.js';
import { NodeEditor } from './editor.js';
import { translateText, translateIndex } from './translate.js';

const screens = {
  menu: document.getElementById('screen-menu'),
  missions: document.getElementById('screen-missions'),
  editor: document.getElementById('screen-editor')
};

const bgMusic = document.getElementById('bg-music');
const menuButtons = document.getElementById('menu-panel');
const settingsPanel = document.getElementById('settings-panel');
const volumeSlider = document.getElementById('volume-slider');

let musicPlaying = false;
let currentLevelIndex = 0;
let currentProblemIndex = 0;

let editor = null;

if (bgMusic) {
  bgMusic.volume = settings.volume;
}

function startMusic() {
  if (!settings.music || musicPlaying || !bgMusic) return;
  bgMusic.play().catch(() => {});
  musicPlaying = true;
}

function stopMusic() {
  if (!bgMusic) return;
  bgMusic.pause();
  bgMusic.currentTime = 0;
  musicPlaying = false;
}

function showScreen(screenName) {
  Object.values(screens).forEach((screen) => {
    if (screen) {
      screen.classList.remove('screen-active');
      screen.classList.add('hidden');
    }
  });

  const target = screens[screenName];
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('screen-active');
    if (screenName === 'editor') {
      editor?.refresh();
    }
    if (screenName === 'missions') {
      renderMissionList();
      document.getElementById('mission-markers').classList.remove('hidden')
    } else {
      document.getElementById('mission-markers').classList.add('hidden')
    }
  }
}

function openSettings() {

  console.log(1)
  if (menuButtons) menuButtons.classList.add('hidden');
  if (settingsPanel) settingsPanel.classList.remove('hidden');
}

function closeSettings() {
  if (menuButtons) menuButtons.classList.remove('hidden');
  if (settingsPanel) settingsPanel.classList.add('hidden');
}

function updateMissionDetails() {
  const titleEl = document.getElementById('mission-title');
  const summaryEl = document.getElementById('mission-problem-summary');
  const detailsEl = document.getElementById('mission-problem-details');
  const problemsEl = document.getElementById('mission-problems');
  const markersEl = document.getElementById('mission-markers');
  const broken_now_title = document.getElementById('mission-select-broken-badge')
  const breakdowns_title = document.getElementById('mission-breakdowns-title')
  const level = LEVELS[currentLevelIndex];
  if (!level) return;

  if (settings.completed.includes(level.id) ) {
    if (titleEl) titleEl.textContent = level.title[settings.language];
    if (summaryEl) summaryEl.textContent = translateText('mission-select-task-completed', settings.language)
    if (detailsEl) detailsEl.textContent = translateText('mission-select-task-completed-desc', settings.language)
    if (markersEl) {
      markersEl.querySelectorAll('.mission-marker').forEach((marker) => {
        marker.classList.toggle('active', Number(marker.dataset.index) === currentLevelIndex);
      });
    }
    problemsEl.innerHTML = '';
    broken_now_title.textContent = translateText('mission-select-completed-badge', settings.language)
    broken_now_title.classList = ['mission-info-badge-completed']
    if (breakdowns_title) breakdowns_title.classList.add('hidden');
    return;
  }

  if (breakdowns_title) breakdowns_title.classList.remove('hidden');

  broken_now_title.textContent = translateText('mission-select-broken-badge', settings.language)
  broken_now_title.classList = ['mission-info-badge']

  if (titleEl) titleEl.textContent = level.title[settings.language];
  if (summaryEl) summaryEl.textContent = level.problem[settings.language];
  if (detailsEl) detailsEl.textContent = level.problems[currentProblemIndex][settings.language]?.text || level.problem[settings.language];

  if (markersEl) {
    markersEl.querySelectorAll('.mission-marker').forEach((marker) => {
      marker.classList.toggle('active', Number(marker.dataset.index) === currentLevelIndex);
    });
  }

  if (problemsEl) {
    problemsEl.innerHTML = level.problems.map((problem, index) => `
      <button class="problem-chip ${index === currentProblemIndex ? 'active' : ''}" data-problem-index="${index}">
        <span class="problem-dot"></span>
        <span class="problem-chip-text">
          <span class="problem-chip-title">${problem.text[settings.language]}</span>
          <span class="problem-chip-desc">${(settings.language == 'ru') ? (problem.critical ? 'Критично' : 'Нужно проверить') : (problem.critical ? 'Critical' : 'Needs checking')}</span>
        </span>
      </button>
    `).join('');

    problemsEl.querySelectorAll('.problem-chip').forEach((button) => {
      button.addEventListener('click', () => {
        currentProblemIndex = Number(button.dataset.problemIndex);
        updateMissionDetails();
      });
    });
  }
}

function renderMissionList() {
  const markersEl = document.getElementById('mission-markers');
  if (!markersEl) return;

  markersEl.innerHTML = LEVELS.map((level, index) => `
    <button class="mission-marker ${index === currentLevelIndex ? 'active' : ''}" data-index="${index}" style="left: ${level.position?.left || '50%'}; top: ${level.position?.top || '50%'};">
      <span class="${settings.completed.includes(index+1) ? 'marker-dot-completed' : 'marker-dot'}"></span>
      <span class="mission-marker-label">${level.title[settings.language]}</span>
    </button>
  `).join('');

  markersEl.querySelectorAll('.mission-marker').forEach((button) => {
    button.addEventListener('click', () => {
      currentLevelIndex = Number(button.dataset.index);
      currentProblemIndex = 0;
      updateMissionDetails();
    });
  });

  updateMissionDetails();
}

function initEditor() {
  const canvas = document.getElementById('editor-canvas');
  const svg = document.getElementById('connections-svg');
  const palette = document.getElementById('node-palette');
  const log = document.getElementById('system-log');

  if (!canvas || !svg || !palette || !log) return;

  editor = new NodeEditor(canvas, svg, palette, log, [showScreen, 'missions'], settings.language);
  editor.initEvents();
  window.addEventListener('resize', () => {editor.resize()})

  const loadLevel = (index) => {
    const level = LEVELS[index];
    if (!level) return;
    if (settings.completed.includes(level.id)) settings.completed.splice(settings.completed.indexOf(level.id), 1);
    editor.setLevel(level);

    document.getElementById('problem-list').innerHTML = level.problems.map((p) => `
      <li class="problem-item"><span class="p-status critical">CRITICAL</span> <span>${p.text[settings.language]}</span></li>
    `).join('');
  };

  document.getElementById('btn-mission-start')?.addEventListener('click', () => {
    loadLevel(currentLevelIndex);
    showScreen('editor');
  });

  document.getElementById('btn-prev-level')?.addEventListener('click', () => {
    currentLevelIndex = Math.max(0, currentLevelIndex - 1);
    loadLevel(currentLevelIndex);
  });
  document.getElementById('btn-next-level')?.addEventListener('click', () => {
    currentLevelIndex = Math.min(LEVELS.length - 1, currentLevelIndex + 1);
    loadLevel(currentLevelIndex);
  });
}

function resetProgress() {
  settings.completed = [];
  renderMissionList();
}

const runButton = document.getElementById('btn-run');
const restartButton = document.getElementById('btn-restart');

runButton?.addEventListener('click', () => {
  if (!editor) initEditor();
  editor?.runCheck();
});

restartButton?.addEventListener('click', () => {
  if (!editor) initEditor();
  editor?.restart();
});

document.getElementById('btn-open-missions')?.addEventListener('click', () => {
  startMusic();
  renderMissionList();
  showScreen('missions');
});

window.showEditorScreen = () => showScreen('editor');

initEditor();

document.getElementById('btn-settings')?.addEventListener('click', openSettings);
document.getElementById('btn-back-to-main-menu')?.addEventListener('click', closeSettings);
document.getElementById('btn-back-to-menu')?.addEventListener('click', () => showScreen('menu'));
document.getElementById('btn-back-to-missions')?.addEventListener('click', () => showScreen('missions'));

document.getElementById('music-toggle')?.addEventListener('click', function () {
  settings.music = !settings.music;
  this.classList.toggle('active', settings.music);
  if (settings.language == 'ru') 
    this.textContent = settings.music ? 'Вкл' : 'Выкл';
  else 
    this.textContent = settings.music ? 'On' : 'Off';
  settings.music ? startMusic() : stopMusic();
});

document.getElementById('language-toggle')?.addEventListener('click', function () {
  if (settings.language == 'ru') settings.language = 'en';
  else settings.language = 'ru';
  this.classList.toggle('active', settings.language);
  this.textContent = settings.language;
  translateIndex(settings.language)
});

volumeSlider?.addEventListener('input', (event) => {
  settings.volume = Number(event.target.value) / 100;
  if (bgMusic) bgMusic.volume = settings.volume;
});

window.showEditorScreen = () => showScreen('editor');

translateIndex(settings.language);
document.getElementById('language-toggle').textContent = settings.language;