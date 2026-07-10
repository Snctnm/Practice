import { LEVELS } from './levels.js';

let currentSystemId = null;

function getMissionSystems() {
    return LEVELS.map((level) => ({
        id: `mission-${level.id}`,
        title: level.title,
        status: 'active',
        position: level.position || { top: '50%', left: '50%' },
        description: level.problem,
        hint: level.hint || level.subtitle
    }));
}

function renderPuhososSystems() {
    const markersContainer = document.getElementById('task-markers');
    const taskList = document.getElementById('task-list');w
    if (!markersContainer || !taskList) return;

    const systems = getMissionSystems();
    markersContainer.innerHTML = '';
    taskList.innerHTML = '';

    systems.forEach((sys) => {
        const marker = document.createElement('div');
        marker.className = 'task-marker';
        marker.dataset.system = sys.id;
        marker.dataset.status = sys.status;
        marker.style.top = sys.position.top;
        marker.style.left = sys.position.left;
        marker.innerHTML = `
            <div class="marker-icon">${sys.status === 'completed' ? '✓' : '!'}</div>
            <div class="marker-label">${sys.title}</div>
        `;
        if (sys.status !== 'locked') {
            marker.addEventListener('click', () => selectSystem(sys.id));
        }
        markersContainer.appendChild(marker);

        const item = document.createElement('div');
        item.className = `task-item ${sys.status}`;
        item.dataset.system = sys.id;
        item.innerHTML = `
            <span>${sys.title}</span>
            <span class="status-badge">${sys.status === 'completed' ? 'Готово' : sys.status === 'active' ? 'Требует ремонта' : 'Проблемы'}</span>
        `;
        taskList.appendChild(item);
    });

    updateProgress();
}

function selectSystem(systemId) {
    const systems = getMissionSystems();
    const sys = systems.find((item) => item.id === systemId);
    if (!sys || sys.status === 'completed') return;

    currentSystemId = systemId;
    document.querySelectorAll('.task-marker, .task-item').forEach((el) => {
        el.classList.toggle('active', el.dataset.system === systemId);
    });

    const hintElement = document.getElementById('puhosos-hint');
    if (hintElement) {
        hintElement.textContent = `${sys.description}\n${sys.hint}`;
    }
}

function updateProgress() {
    const systems = getMissionSystems();
    const completedCount = systems.filter((sys) => sys.status === 'completed').length;
    const totalCount = systems.length;
    const progressCount = document.getElementById('progress-count');
    const progressFill = document.getElementById('progress-fill');

    if (progressCount) {
        progressCount.textContent = `${completedCount}/${totalCount}`;
    }
    if (progressFill) {
        progressFill.style.width = `${Math.round((completedCount / totalCount) * 100)}%`;
    }
}

renderPuhososSystems();