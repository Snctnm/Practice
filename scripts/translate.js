export const TRANSLATION = {
    // Общее
    'tr-btn-back': {'ru': 'Назад', 'en': 'Go Back'},
    // index.html Заставка
    'index-page-title': {'ru': 'МАРСОХОД - Починка', 'en': "MARSROVER - Fixing"},
    // 'index-game-title': {'ru': 'Марсоход', 'en': 'Mars Rover'}, - заменено на картинку
    'index-subtitle': {'ru': 'Система отладки и восстановления бортовых систем', 'en': 'Onboard systems debugging and recovery system'},
    'index-main-menu-text': {'ru': 'Главное меню', 'en': 'Main menu'},
    'index-game-start-btn': {'ru': 'Начать<br>игру', 'en': 'Start<br>game'},
    'index-btn-settings': {'ru': 'Настройки', 'en': 'Settings'},
    'index-settings-menu-text': {'ru': 'Настройки', 'en': 'Settings'},
    'index-music-label': {'ru': 'Музыка', 'en': 'Music'},
    'index-volume-label': {'ru': 'Громкость', 'en': 'Volume'},
    // index.html Выбор миссии
    'mission-select-text': {'ru': 'Выбор миссии', 'en': 'Mission selection'},
    'mission-select-subtitle': {'ru': 'На Марсоходе обнаружены неисправности.<br>Выберите деталь и отремонтируйте её.', 'en': 'Malfunctions have been detected on the Mars rover.<br>Select a part and repair it.'},
    'mission-select-broken-badge': {'ru': 'Сломано сейчас', 'en': 'Broken now'},
    'mission-breakdowns-title': {'ru': 'Поломки:', 'en': 'Breakdowns:'}, //добавила
    'mission-select-completed-badge': {'ru': 'Выполнено', 'en': 'Completed'},
    // 'mission-select-short-desc': {'ru': 'Кратко', 'en': 'Short description'},
    'mission-select-open-editor': {'ru': 'Открыть редактор', 'en': 'Open editor'},
    'mission-select-task-completed': {'ru': 'Задача выполнена!', 'en': 'Task Completed!'},
    'mission-select-task-completed-desc': {'ru': 'Задача успешно выполнена, но вы можете решить ее заново, перейдя в редактор (прогресс сбросится)', 'en': 'This task is completed, but you can try it again by opening editor (progress on this task will be lost)'},
    // index.html Редактор
    'editor-text': {'ru': 'Нодовый редактор', 'en': 'Node editor'},
    'editor-hint': {'ru': 'Перетащите ноды и соедините их', 'en': 'Drag nodes and connect them'},
    'editor-system-state': {'ru': 'Состояние системы', 'en': 'System state'},
    'editor-progress-label': {'ru': 'Прогресс', 'en': 'Progress'},
    'editor-problems': {'ru': 'Проблемы', 'en': 'Problems'},
    'editor-log': {'ru': 'Журнал ошибок', 'en': 'Error log'},
    'editor-to-missions': {'ru': 'К миссиям', 'en': 'To missions'},
    'editor-reset': {'ru': 'Сброс', 'en': 'Reset'},
    'editor-check': {'ru': 'Проверить', 'en': 'Check'},

    // Nodes
    'node-remove': {'ru': 'Удалить', 'en': 'Remove'},
    'nodes-io': {
        'encoder_signal': {'ru': 'Сигнал энкодера', 'en': 'Encoder signal'},
        'current_sensor_fault': {'ru': 'Ошибка тока', 'en': 'Current fault'},
        'gyro_yaw': {'ru': 'Рыскание', 'en': 'Yaw'},
        'accel': {'ru': 'Ускорение', 'en': 'Acceleration'},
        'thrust_calc_power': {'ru': 'Мощность', 'en': 'Thrust'},
        'motor_sensor_status': {'ru': 'Статус мотора', 'en': 'Motor status'},
        'heat_controller_heat': {'ru': 'Нагрев мотора', 'en': 'Motor heat'},
        'vib_controller_vib': {'ru': 'Вибрация мотора', 'en': 'Motor vibration'},
        'angle_encoder_angle': {'ru': 'Угол руки', 'en': 'Arm angle'},
        'focus_relay_switch': {'ru': 'Переключение', 'en': 'Switching'},
        'laser_rangefinder_distance': {'ru': 'Дистанция', 'en': 'Distance'},
        'kinematic_calc_angles': {'ru': 'Рассчитанный угол', 'en': 'Calculated angle'},
        'cable_switch_reserv_channel': {'ru': 'Резервный канал', 'en': 'Reserv channel'},
        'turret_heat_heat': {'ru': 'Нагрев бура', 'en': 'Drill heat'},
        'drill_vib_vib': {'ru': 'Вибрация бура', 'en': 'Drill vibration'},
        'power_pulse_pulse': {'ru': 'Пульсация мощности', 'en': 'Power pulsation'},
        'drill_calib_calibration': {'ru': 'Калиброванный сигнал', 'en': 'Calibrated signal'},
        'temp_sensor_temperature': {'ru': 'Температура', 'en': 'Temperature'},
        'day_night_sensor_state': {'ru': 'Время суток', 'en': 'Time of day'},
        'heater_heat': {'ru': 'Нагрев', 'en': 'Heating'},
        'cooler_cool': {'ru': 'Охлажение', 'en': 'Cooling'},
        'temp_balancer_balanced': {'ru': 'Сбалансированная температура', 'en': 'Balanced temperature'},
        'backup_bus_power': {'ru': 'Питание', 'en': 'Power'},
        'antenna_heater_heat': {'ru': 'Обогрев антенны', 'en': 'Antenna heater'},
        'antenna_wiggler_wiggle': {'ru': 'Расшатывание антенны', 'en': 'Antenna wiggle'},
        'antenna_unlocker_unlocked': {'ru': 'Разблокировка антенны', 'en': 'Antenna unlock'},
        'earth_pointer_pointed': {'ru': 'Корректная наводка', 'en': 'Correct pointing'}
    },

    'node-encoder': {'ru': 'Энкодер', 'en': 'Encoder'},
    'node-current_sensor': {'ru': 'Датчик тока', 'en': 'Current sensor'},
    'node-gyro': {'ru': 'Гироскоп', 'en': 'Gyroscope'},
    'node-accel': {'ru': 'Акселерометр', 'en': 'Accelerometer'},
    'node-thrust_calc': {'ru': 'Калькулятор тяги', 'en': 'Thrust calculator'},
    'node-pwm_driver': {'ru': 'ШИМ Контроллер', 'en': 'PWM Driver'},
    'node-motor_sensor': {'ru': 'Датчик мотора', 'en': 'Motor sensor'},
    'node-heat_ctrl': {'ru': 'Контроллер нагрева', 'en': 'Heat controller'},
    'node-vib_ctrl': {'ru': 'Контроллер вибрации', 'en': 'Vibration controller'},
    'node-angle_encoder': {'ru': 'Энкодер угла руки', 'en': 'Arm angle encoder'},
    'node-focus_relay': {'ru': 'Реле фокуса', 'en': 'Focus relay'},
    'node-laser_rangefinder': {'ru': 'Лазерный дальномер', 'en': 'Laser rangefinder'},
    'node-kinematic_calc': {'ru': 'Кинематический калькулятор', 'en': 'Kinematic calculator'},
    'node-arm_driver': {'ru': 'Мотор руки', 'en': 'Arm driver'},
    'node-cable_switch': {'ru': 'Резервный кабель', 'en': 'Reserv cable'},
    'node-turret_heat': {'ru': 'Сенсор нагрева бура', 'en': 'Drill heat sensor'},
    'node-drill_vib': {'ru': 'Сенсор вибрации бура', 'en': 'Drill vibration sensor'},
    'node-power_pulse': {'ru': 'Сенсор пульсации мощности', 'en': 'Power pulsation sensor'},
    'node-drill_calib': {'ru': 'Калибратор бура', 'en': 'Drill calibrator'},
    'node-drill_start': {'ru': 'Бур', 'en': 'Drill'},
    'node-temp_sensor': {'ru': 'Датчик температуры', 'en': 'Temperature sensor'},
    'node-day_night': {'ru': 'Датчик времени суток', 'en': 'Time of day sensor'},
    'node-heater': {'ru': 'Нагреватель', 'en': 'Heater'},
    'node-cooler': {'ru': 'Охладитель', 'en': 'Cooler'},
    'node-temp_balance': {'ru': 'Балансировщик температуры', 'en': 'Temperature balancer'},
    'node-batt_controller': {'ru': 'Контроллер батареи', 'en': 'Battery controller'},
    'node-backup_bus': {'ru': 'Шина резервного питания', 'en': 'Backup power bus'},
    'node-antenna_heat': {'ru': 'Обогреватель антенны', 'en': 'Antenna heater'},
    'node-wiggle': {'ru': 'Расшатыватель антенны', 'en': 'Antenna wiggler'},
    'node-unlock_pulse': {'ru': 'Разблокировка антенны', 'en': 'Antenna unlocker'},
    'node-earth_point': {'ru': 'Наведение на Землю', 'en': 'Earth pointer'},
    'node-test_signal': {'ru': 'Тестовый сигнал', 'en': 'Test signal'},
    
} 

export function translateText(item, lang) {
    let t = TRANSLATION[item];
    if (t !== undefined) {
        t = t[lang];
    } else {
        return item;
    }
    if (t !== undefined) {
        return t;
    } else {
        return item;
    }
}

export function translateNodeIO(item, lang) {
    let t = TRANSLATION['nodes-io'][item]
    if (t !== undefined) t = t[lang];
    else return item;
    if (t !== undefined) return t;
    else return item;
}

export function translateIndex(lang) {
    document.title = translateText('index-page-title', lang)
    if (lang == 'en') {
        document.getElementById('english-game-title').classList.remove('hidden');
        document.getElementById('russian-game-title').classList.add('hidden');
    }
    else {
        document.getElementById('english-game-title').classList.add('hidden');
        document.getElementById('russian-game-title').classList.remove('hidden');
    }
    if (settings.language == 'ru') 
        document.getElementById('music-toggle').textContent = settings.music ? 'Вкл' : 'Выкл';
    else 
        document.getElementById('music-toggle').textContent = settings.music ? 'On' : 'Off';

    // document.getElementById('game-title').innerHTML = translateText('index-game-title', lang)
    document.getElementById('game-subtitle').innerHTML = translateText('index-subtitle', lang)
    document.getElementById('main-menu-text').innerHTML = translateText('index-main-menu-text', lang)
    document.getElementById('game-start-btn').innerHTML = translateText('index-game-start-btn', lang)
    document.getElementById('btn-settings').innerHTML = translateText('index-btn-settings', lang)
    document.getElementById('settings-menu-text').innerHTML = translateText('index-settings-menu-text', lang)
    document.getElementById('music-label').innerHTML = translateText('index-music-label', lang)
    document.getElementById('volume-label').innerHTML = translateText('index-volume-label', lang)
    let b_btns = document.getElementsByClassName('tr-btn-back')
    for (let i = 0; i < b_btns.length; i++) b_btns[i].innerHTML = translateText('tr-btn-back', lang)
    document.getElementById('mission-select-text').innerHTML = translateText('mission-select-text', lang)
    document.getElementById('mission-select-subtitle').innerHTML = translateText('mission-select-subtitle', lang)
    document.getElementById('mission-breakdowns-title').innerHTML = translateText('mission-breakdowns-title', lang) //добавила
    // document.getElementById('mission-select-short-desc').innerHTML = translateText('mission-select-short-desc', lang)
    document.getElementById('mission-select-open-editor').innerHTML = translateText('mission-select-open-editor', lang) 
    document.getElementById('editor-text').innerHTML = translateText('editor-text', lang) //добавила
    document.getElementById('editor-hint').innerHTML = translateText('editor-hint', lang)
    document.getElementById('editor-system-state').innerHTML = translateText('editor-system-state', lang)
    document.getElementById('editor-progress-label').innerHTML = translateText('editor-progress-label', lang)
    document.getElementById('editor-log').innerHTML = translateText('editor-log', lang)
    document.getElementById('editor-problems').innerHTML = translateText('editor-problems', lang)
    document.getElementById('btn-back-to-missions').innerHTML = translateText('editor-to-missions', lang)
    document.getElementById('btn-restart').innerHTML = translateText('editor-reset', lang)
    document.getElementById('btn-run').innerHTML = translateText('editor-check', lang)    
}