const screens = {
    menu: document.getElementById('screen-menu'),
    puhosos: document.getElementById('screen-puhosos'),
    nodes: document.getElementById('screen-nodes')
};

let currentScreen = 'menu';
let settings = { music: true, volume: 0.1 };

const bgMusic = document.getElementById('bg-music');
const menuButtons = document.querySelector('.menu-buttons');
const settingsPanel = document.getElementById('settings-panel');
const volumeSlider = document.getElementById('volume-slider');
let musicPlaying = false;

if (bgMusic) {
    bgMusic.volume = settings.volume;
}

function startMusic() {
    if (!settings.music || musicPlaying || !bgMusic) {
        return;
    }

    bgMusic.play().catch(error => {
        console.log('Браузер не дал запустить музыку:', error);
    });
    musicPlaying = true;
}

function stopMusic() {
    if (!bgMusic) {
        return;
    }

    bgMusic.pause();
    bgMusic.currentTime = 0;
    musicPlaying = false;
}

function updateVolume(value) {
    settings.volume = value;
    if (bgMusic) {
        bgMusic.volume = value;
    }
}

function openSettings() {
    if (menuButtons) {
        menuButtons.classList.add('hidden');
    }
    if (settingsPanel) {
        settingsPanel.classList.remove('hidden');
    }
}

function closeSettings() {
    if (menuButtons) {
        menuButtons.classList.remove('hidden');
    }
    if (settingsPanel) {
        settingsPanel.classList.add('hidden');
    }
}

function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        if (screen) {
            screen.classList.remove('screen-active');
            screen.classList.add('hidden');
        }
    });

    const targetScreen = screens[screenName];
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        targetScreen.classList.add('screen-active');
    }

    currentScreen = screenName;
}

function initPuhososScreen() {
    renderPuhososSystems();
}

document.getElementById('btn-start').addEventListener('click', () => {
    startMusic();
    showScreen('puhosos');
    initPuhososScreen();
});

document.getElementById('btn-back-to-menu').addEventListener('click', () => {
    showScreen('menu');
});

document.getElementById('btn-settings').addEventListener('click', () => {
    openSettings();
});

document.getElementById('music-toggle').addEventListener('click', function() {
    settings.music = !settings.music;
    this.classList.toggle('active', settings.music);
    this.textContent = settings.music ? 'Вкл' : 'Выкл';

    if (settings.music) {
        startMusic();
    }
    else {
        stopMusic();
    }
});

document.getElementById('btn-back-to-main-menu').addEventListener('click', () => {
    closeSettings();
});

if (volumeSlider) {
    volumeSlider.addEventListener('input', (event) => {
        const value = parseFloat(event.target.value) / 100;
        updateVolume(value);
    });
}
