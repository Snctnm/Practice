export const LEVELS = [
  {
    id: 1,
    title: 'Колёса',
    subtitle: 'Балансировка привода',
    problem: 'Одно из колёс вышло из строя, энергия не распределяется равномерно.',
    hint: 'Нужно отбалансировать мощность между левой и правой сторонами марсохода.',
    position: { top: '88%', left: '21%' },
    problems: [
      { id: 'wheel', text: 'Ток мотора колеса составляет ноль ', critical: true },
      { id: 'asymmetry', text: 'Асимметрия тяги увод вправо', critical: true }
    ],
    palette: ['encoder', 'current_sensor', 'gyro', 'accel', 'thrust_calc', 'pwm_driver'],
    requiredChain: ['encoder', 'current_sensor', 'thrust_calc', 'pwm_driver'],
    brokenNode: 'current_sensor',
    animationSteps: ['Диагностика...', 'Балансировка...', 'Восстановлено.']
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
    animationSteps: ['Диагностика...', 'Открытие крышки...', 'Фокус восстановлен.']
  },
  {
    id: 3,
    title: 'Хватайка',
    subtitle: 'Рука-манипулятор',
    problem: 'Рука-манипулятор потеряла связь из-за повреждённого кабеля.',
    hint: 'Переключитесь на резервный кабель и активируйте нагрев для разблокировки.',
    position: { top: '45%', left: '89%' },
    problems: [
      { id: 'cable', text: 'Основной кабель: обрыв', critical: true },
      { id: 'calib', text: 'Калибровка манипулятора сбита', critical: false }
    ],
    palette: ['cable_switch', 'turret_heat', 'drill_vib', 'power_pulse', 'drill_calib', 'drill_start'],
    requiredChain: ['cable_switch', 'turret_heat', 'drill_vib', 'power_pulse', 'drill_calib', 'drill_start'],
    brokenNode: 'cable_switch',
    animationSteps: ['Переключение...', 'Разогрев...', 'Манипулятор готов.']
  },
  {
    id: 4,
    title: 'Аккумуляторы',
    subtitle: 'Температурный контроль',
    problem: 'Температура аккумуляторов вышла за безопасный диапазон.',
    hint: 'Стабилизируйте температуру, чтобы стрелка осталась в зелёной зоне.',
    position: { top: '52%', left: '15%' },
    problems: [
      { id: 'battery', text: 'Термодатчик: перегрев', critical: true },
      { id: 'cooling', text: 'Охлаждение не отвечает', critical: false }
    ],
    palette: ['encoder', 'current_sensor', 'gyro', 'accel', 'thrust_calc', 'pwm_driver'],
    requiredChain: ['encoder', 'current_sensor', 'thrust_calc', 'pwm_driver'],
    brokenNode: 'current_sensor',
    animationSteps: ['Сканирование...', 'Стабилизация...', 'Питание нормализовано.']
  },
  {
    id: 5,
    title: 'Связь',
    subtitle: 'Резервная антенна',
    problem: 'Антенна застряла и не может навестись на Землю.',
    hint: 'Переключитесь на резервную шину и проведите калибровку наведения.',
    position: { top: '67%', left: '32%' },
    problems: [
      { id: 'antenna', text: 'Антенна: блокировка поворота', critical: true },
      { id: 'bus', text: 'Резервная шина не активирована', critical: false }
    ],
    palette: ['motor_sensor', 'heat_ctrl', 'vib_ctrl', 'angle_encoder', 'focus_relay', 'laser_rangefinder', 'kinematic_calc', 'arm_driver'],
    requiredChain: ['motor_sensor', 'heat_ctrl', 'angle_encoder', 'focus_relay', 'laser_rangefinder', 'kinematic_calc', 'arm_driver'],
    brokenNode: 'motor_sensor',
    animationSteps: ['Поиск сигнала...', 'Переключение...', 'Связь восстановлена.']
  }
];
