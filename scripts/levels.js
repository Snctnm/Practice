export const LEVELS = [
  {
    id: 1,
    title: {'ru': 'Колёса', 'en': 'Wheels'},
    subtitle: {'ru': 'Балансировка привода', 'en': 'Drive shaft'},
    problem: {'ru': 'Одно из колёс вышло из строя, энергия не распределяется равномерно.', 'en': 'One of the wheels is broken, energy is not distributed evenly'},
    hint: {'ru': 'Нужно отбалансировать мощность между левой и правой сторонами марсохода.', 'en': 'The task is to balance the power between the left and right sides of the rover.'},
    position: { top: '84%', left: '21%' },
    problems: [
      { id: 'wheel', text: {'ru': 'Ток мотора колеса составляет ноль', 'en': 'The wheel motor current is zero'}, critical: true },
      { id: 'asymmetry', text: {'ru': 'Асимметрия тяги, увод вправо', 'en': 'Thrust asymmetry, pull to the right'}, critical: true }
    ],
    palette: ['encoder', 'current_sensor', 'gyro', 'accel', 'thrust_calc', 'pwm_driver'],
    requiredChain: ['encoder', 'current_sensor', 'thrust_calc', 'pwm_driver'],
    brokenNode: 'current_sensor',
    animationSteps: {'ru': ['Диагностика...', 'Балансировка...', 'Восстановлено.'], 'en': ['Diagnostics...', 'Balancing...', 'Restored.']},
    editorSuccessMessage: "Pwm driver success",
    endNode: "pwm_driver"
  },

  {
    id: 2,
    title: {'ru': 'Камера', 'en': 'Camera'},
    subtitle: {'ru': 'Восстановление SHERLOC', 'en': 'Recovery of SHERLOC'},
    problem: {'ru': 'Пылезащитная крышка камеры застряла, автофокус не работает.', 'en': 'The camera dust cover is stuck, autofocus does not work.'},
    hint: {'ru': 'Отключите сломанный внутренний фокус и переназначьте фокусировку на резервный канал.', 'en': 'Disable the broken internal focus and reassign focus to the backup channel.'},
    position: { top: '47%', left: '89%' },
    problems: [
      { id: 'cover', text: {'ru': 'Крышка камеры - некорректный угол', 'en': 'Camera lid - wrong angle'}, critical: true },
      { id: 'lens', text: {'ru': 'Некорректный автофокус', 'en': 'Incorrect autofocus'}, critical: true }
    ],
    palette: ['motor_sensor', 'heat_ctrl', 'vib_ctrl', 'angle_encoder', 'focus_relay', 'laser_rangefinder', 'kinematic_calc', 'arm_driver'],
    requiredChain: ['motor_sensor', 'heat_ctrl', 'angle_encoder', 'focus_relay', 'laser_rangefinder', 'kinematic_calc', 'arm_driver'],
    brokenNode: 'motor_sensor',
    animationSteps: {'ru': ['Диагностика...', 'Открытие крышки...', 'Фокус восстановлен.'], 'en': ['Diagnostics...', 'Opening cover...', 'Focus restored.']},
    editorSuccessMessage: "Arm driver success",
    endNode: "arm_driver"
  },
  {
    id: 3,
    title: {'ru': 'Хваталка', 'en': 'Manipulator'},
    subtitle: {'ru': 'Рука - манипулятор', 'en': 'Manipulator arm'},
    problem: {'ru': 'Рука-манипулятор потеряла связь из-за повреждённого кабеля.', 'en': 'The robotic arm lost communication due to a damaged cable.'},
    hint: {'ru': 'Переключитесь на резервный кабель и активируйте нагрев для разблокировки.', 'en': 'Switch to the backup cable and activate heating to unlock.'},
    position: { top: '43%', left: '82%' },
    problems: [
      { id: 'cable', text: {'ru': 'Основной кабель: обрыв', 'en': 'Main cable is broken'}, critical: true },
      { id: 'calib', text: {'ru': 'Калибровка манипулятора сбита', 'en': 'Manipulator calibration is incorrect'}, critical: false }
    ],
    palette: ['cable_switch', 'turret_heat', 'drill_vib', 'power_pulse', 'drill_calib', 'drill_start'],
    requiredChain: ['cable_switch', 'turret_heat', 'drill_vib', 'power_pulse', 'drill_calib', 'drill_start'],
    brokenNode: 'cable_switch',
    animationSteps: {'ru': ['Переключение...', 'Разогрев...', 'Манипулятор готов.'], 'en': ['Switching...', 'Warming up...', 'Manipulator ready.']},
    editorSuccessMessage: "Drill success",
    endNode: "drill_start"
  },
  {
    id: 4,
    title: {'ru': 'Аккумуляторы', 'en': 'Batteries'},
    subtitle: {'ru': 'Температурный контроль', 'en': 'Temperature control'},
    problem: {'ru': 'Температура аккумуляторов вышла за безопасный диапазон.', 'en': 'Battery temperature is not in safe range'},
    hint: {'ru': 'Стабилизируйте температуру на контроллере', 'en': 'Stabilize temperature on the controller'},
    position: { top: '52%', left: '25%' },
    problems: [
      { id: 'battery', text: {'ru': 'Термодатчик: перегрев', 'en': 'Temperature sensor: overheating'}, critical: true },
      { id: 'cooling', text: {'ru': 'Охлаждение не активируется', 'en': 'Cooler is unavailable'}, critical: false }
    ],
    palette: ['temp_sensor', 'day_night', 'heater', 'cooler', 'temp_balance', 'batt_controller'],
    requiredChain: ['temp_sensor', 'day_night', 'heater', 'temp_balance', 'batt_controller'],
    brokenNode: 'temp_sensor',
    animationSteps: {'ru': ['Сканирование...', 'Стабилизация...', 'Температура нормализована.'], 'en': ['Scanning...', 'Stabilizing...', 'Temperature normalized.']},
    editorSuccessMessage: "Battery controller success",
    endNode: "batt_controller"
  },
  {
    id: 5,
    title: {'ru': 'Связь', 'en': 'Link'},
    subtitle: {'ru': 'Резервная антенна', 'en': 'Backup antenna'},
    problem: {'ru': 'Антенна застряла и не может навестись на Землю.', 'en': 'Antenna is stuck and can not point to the Earth.'},
    hint: {'ru': 'Переключитесь на резервную шину и проведите калибровку наведения.', 'en': 'Switch to backup bus and point antenna correctly.'},
    position: { top: '67%', left: '30%' },
    problems: [
      { id: 'antenna', text: {'ru': 'Антенна: блокировка поворота', 'en': 'Antenna: moving is blocked'}, critical: true },
      { id: 'bus', text: {'ru': 'Резервная шина не активирована', 'en': 'Backup bus is not used'}, critical: false }
    ],
    palette: ['backup_bus', 'antenna_heat', 'wiggle', 'unlock_pulse', 'earth_point', 'test_signal'],
    requiredChain: ['backup_bus', 'antenna_heat', 'wiggle', 'unlock_pulse', 'earth_point', 'test_signal'],
    brokenNode: 'backup_bus',
    animationSteps: {'ru': ['Поиск сигнала...', 'Переключение...', 'Связь восстановлена.'], 'en': ['Searching for signal...', 'Switching...', 'Connection restored.']},
    editorSuccessMessage: "Test signal success",
    endNode: "test_signal"
  }
];