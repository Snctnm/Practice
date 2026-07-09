let currentSystemId = null;

const puhososSystems = {
    wheels: {
        id: 'wheels',
        title: 'Колеса',
        status: 'active',
        position: { top: '50%', left: '50%' },
        description: 'Одно из колес вышло из строя, энергия не распределяется равномерно.',
        hint: 'Вам нужно отбалансировать мощность между левой и правой сторонами марсохода.'
    },
    camera: {
        id: 'camera',
        title: 'Камера',
        status: 'active',
        position: { top: '35%', left: '80%' },
        description: 'Прибор Sherlock застрял с пылезащитной крышкой, автофокус не работает.',
        hint: 'Отключите сломанный внутренний фокус и переназначьте фокусировку на руку.'
    },
    arm: {
        id: 'arm',
        title: 'Хватайка',
        status: 'active',
        position: { top: '35%', left: '88%' },
        description: 'Рука-манипулятор потеряла связь из-за поврежденного кабеля.',
        hint: 'Переключитесь на резервный кабель и активируйте нагрев для разблокировки.'
    },
    battery: {
        id: 'battery',
        title: 'Аккумуляторы',
        status: 'active',
        position: { top: '30%', left: '50%' },
        description: 'Температура аккумуляторов выходит за безопасный диапазон.',
        hint: 'Стабилизируйте температуру, чтобы стрелка осталась в зеленой зоне.'
    },
    comms: {
        id: 'comms',
        title: 'Связь',
        status: 'active',
        position: { top: '35%', left: '60%' },
        description: 'Антенна застряла и не может навестись на Землю.',
        hint: 'Переключитесь на резервную шину и проведите калибровку наведения.'
    }
};

function renderPuhososSystems() {
    const markersContainer = document.getElementById('task-markers');
    const taskList = document.getElementById('task-list');
    if (!markersContainer || !taskList) return;

    markersContainer.innerHTML = '';
    taskList.innerHTML = '';

    Object.values(puhososSystems).forEach(sys => {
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
    const sys = puhososSystems[systemId];
    if (!sys || sys.status === 'completed') return;

    currentSystemId = systemId;
    document.querySelectorAll('.task-marker, .task-item').forEach(el => {
        el.classList.toggle('active', el.dataset.system === systemId);
    });

    const hintElement = document.getElementById('puhosos-hint');
    if (hintElement) {
        hintElement.textContent = sys.description + '\n' + sys.hint;
    }
}

function updateProgress() {
    const completedCount = Object.values(puhososSystems).filter(sys => sys.status === 'completed').length;
    const totalCount = Object.keys(puhososSystems).length;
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