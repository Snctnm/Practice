export const LEVELS = [
  {
    id: 1,
    title: 'Колёса',
    subtitle: 'Балансировка привода',
    problem: 'Одно из колёс вышло из строя, энергия не распределяется равномерно.',
    hint: 'Нужно отбалансировать мощность между левой и правой сторонами марсохода.',
    position: { top: '85%', left: '22%' },
    problems: [
      { id: 'wheel', text: 'Ток мотора колеса составляет ноль ', critical: true },
      { id: 'asymmetry', text: 'Асимметрия тяги увод вправо', critical: true }
    ],
    palette: ['encoder', 'current_sensor', 'gyro', 'accel', 'thrust_calc', 'pwm_driver'],
    requiredChain: ['encoder', 'current_sensor', 'thrust_calc', 'pwm_driver'],
    brokenNode: 'current_sensor',
    animationSteps: ['Диагностика...', 'Балансировка...', 'Восстановлено.'],
    editorSuccessMessage: "Pwm driver success",
    endNode: "ШИМ контроллер"
  },

  {
    id: 2,
    title: 'Камера',
    subtitle: 'Восстановление SHERLOC',
    problem: 'Пылезащитная крышка камеры застряла, автофокус не работает.',
    hint: 'Отключите сломанный внутренний фокус и переназначьте фокусировку на резервный канал.',
    position: { top: '48%', left: '95%' },
    problems: [
      { id: 'cover', text: 'Крышка: угол 45°', critical: true },
      { id: 'lens', text: 'Автофокус заклинило', critical: true }
    ],
    palette: ['motor_sensor', 'heat_ctrl', 'vib_ctrl', 'angle_encoder', 'focus_relay', 'laser_rangefinder', 'kinematic_calc', 'arm_driver'],
    requiredChain: ['motor_sensor', 'heat_ctrl', 'angle_encoder', 'focus_relay', 'laser_rangefinder', 'kinematic_calc', 'arm_driver'],
    brokenNode: 'motor_sensor',
    animationSteps: ['Диагностика...', 'Открытие крышки...', 'Фокус восстановлен.'],
    editorSuccessMessage: "Arm driver success",
    endNode: "Мотор руки"
  },
  {
    id: 3,
    title: 'Хватайка',
    subtitle: 'Рука-манипулятор',
    problem: 'Рука-манипулятор потеряла связь из-за повреждённого кабеля.',
    hint: 'Переключитесь на резервный кабель и активируйте нагрев для разблокировки.',
    position: { top: '48%', left: '82%' },
    problems: [
      { id: 'cable', text: 'Основной кабель: обрыв', critical: true },
      { id: 'calib', text: 'Калибровка манипулятора сбита', critical: false }
    ],
    palette: ['cable_switch', 'turret_heat', 'drill_vib', 'power_pulse', 'drill_calib', 'drill_start'],
    requiredChain: ['cable_switch', 'turret_heat', 'drill_vib', 'power_pulse', 'drill_calib', 'drill_start'],
    brokenNode: 'cable_switch',
    animationSteps: ['Переключение...', 'Разогрев...', 'Манипулятор готов.'],
    editorSuccessMessage: "Drill success",
    endNode: "Бур"
  },
  {
    id: 4,
    title: 'Аккумуляторы',
    subtitle: 'Температурный контроль',
    problem: 'Температура аккумуляторов вышла за безопасный диапазон.',
    hint: 'Стабилизируйте температуру, чтобы стрелка осталась в зелёной зоне.',
    position: { top: '45%', left: '35%' },
    problems: [
      { id: 'battery', text: 'Термодатчик: перегрев', critical: true },
      { id: 'cooling', text: 'Охлаждение не отвечает', critical: false }
    ],
    palette: ['temp_sensor', 'day_night', 'heater', 'cooler', 'temp_balance', 'batt_controller'],
    requiredChain: ['temp_sensor', 'day_night', 'heater', 'temp_balance', 'batt_controller'],
    brokenNode: 'temp_sensor',
    animationSteps: ['Сканирование...', 'Стабилизация...', 'Питание нормализовано.'],
    editorSuccessMessage: "Battery controller success",
    endNode: "Контроллер батарей"
  },
  {
    id: 5,
    title: 'Связь',
    subtitle: 'Резервная антенна',
    problem: 'Антенна застряла и не может навестись на Землю.',
    hint: 'Переключитесь на резервную шину и проведите калибровку наведения.',
    position: { top: '67%', left: '48%' },
    problems: [
      { id: 'antenna', text: 'Антенна: блокировка поворота', critical: true },
      { id: 'bus', text: 'Резервная шина не активирована', critical: false }
    ],
    palette: ['backup_bus', 'antenna_heat', 'wiggle', 'unlock_pulse', 'earth_point', 'test_signal'],
    requiredChain: ['backup_bus', 'antenna_heat', 'wiggle', 'unlock_pulse', 'earth_point', 'test_signal'],
    brokenNode: 'backup_bus',
    animationSteps: ['Поиск сигнала...', 'Переключение...', 'Связь восстановлена.'],
    editorSuccessMessage: "Test signal success",
    endNode: "Тестовый сигнал"
  }
];