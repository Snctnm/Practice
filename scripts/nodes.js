export const NODE_TYPES = {
  // Level 1 — Wheels
  encoder: { icon: '🔄', title: 'Энкодер', inputs: [], outputs: ['signal'] },
  current_sensor: { icon: '⚡', title: 'Датчик тока', inputs: ['signal'], outputs: ['fault'] },
  gyro: { icon: '🧭', title: 'Гироскоп', inputs: [], outputs: ['yaw'] },
  accel: { icon: '📐', title: 'Акселерометр', inputs: [], outputs: ['accel'] },
  thrust_calc: { icon: '🧮', title: 'Калькулятор тяги', inputs: ['fault', 'yaw'], outputs: ['power'] },
  pwm_driver: { icon: '⚙', title: 'ШИМ контроллер', inputs: ['power'], outputs: ['motors'] },

  // Level 2 — Camera
  motor_sensor: { icon: '🔌', title: 'Датчик мотора', inputs: [], outputs: ['status'] },
  heat_ctrl: { icon: '🔥', title: 'Контроллер нагрева', inputs: ['status'], outputs: ['heat'] },
  vib_ctrl: { icon: '〰', title: 'Контроллер вибрации', inputs: ['status'], outputs: ['vib'] },
  angle_encoder: { icon: '📐', title: 'Энкодер угла', inputs: ['heat', 'vib'], outputs: ['angle'] },
  focus_relay: { icon: '🔀', title: 'Реле фокуса', inputs: ['angle'], outputs: ['relay'] },
  laser_rangefinder: { icon: '🎯', title: 'Лазерный дальномер', inputs: ['relay'], outputs: ['distance'] },
  kinematic_calc: { icon: '🧮', title: 'Кинемат. калькулятор', inputs: ['distance'], outputs: ['angles'] },
  arm_driver: { icon: '🦾', title: 'Драйвер руки', inputs: ['angles'], outputs: ['arm'] },

  // Level 3 — Drill
  cable_switch: { icon: '🔀', title: 'Резервный кабель', inputs: [], outputs: ['channel'] },
  turret_heat: { icon: '🔥', title: 'Нагрев турели', inputs: ['channel'], outputs: ['warm'] },
  drill_vib: { icon: '〰', title: 'Вибрация бура', inputs: ['warm'], outputs: ['loose'] },
  power_pulse: { icon: '💥', title: 'Импульс мощности', inputs: ['loose'], outputs: ['spin'] },
  drill_calib: { icon: '🎯', title: 'Калибровка бура', inputs: ['spin'], outputs: ['calibrated'] },
  drill_start: { icon: '🔩', title: 'Запуск бурения', inputs: ['calibrated'], outputs: ['sample'] },

  // Level 4 — Battery
  temp_sensor: { icon: '🌡', title: 'Датчик температуры', inputs: [], outputs: ['temp'] },
  day_night: { icon: '☀', title: 'День / Ночь', inputs: ['temp'], outputs: ['mode'] },
  heater: { icon: '🔥', title: 'Нагреватель', inputs: ['mode'], outputs: ['heat'] },
  cooler: { icon: '❄', title: 'Охладитель', inputs: ['mode'], outputs: ['cool'] },
  temp_balance: { icon: '⚖', title: 'Балансировщик t°', inputs: ['heat', 'cool', 'mode'], outputs: ['balanced'] },
  batt_controller: { icon: '🔋', title: 'Контроллер батарей', inputs: ['balanced'], outputs: ['stable'] },

  // Level 5 — Communication
  backup_bus: { icon: '🔌', title: 'Резервная шина', inputs: [], outputs: ['power'] },
  antenna_heat: { icon: '🔥', title: 'Обогрев антенны', inputs: ['power'], outputs: ['warm'] },
  wiggle: { icon: '↔', title: 'Расшатывание', inputs: ['warm'], outputs: ['moved'] },
  unlock_pulse: { icon: '💥', title: 'Разблокировка', inputs: ['moved'], outputs: ['unlocked'] },
  earth_point: { icon: '🌍', title: 'Наведение на Землю', inputs: ['unlocked'], outputs: ['pointed'] },
  test_signal: { icon: '📡', title: 'Тестовый сигнал', inputs: ['pointed'], outputs: ['link'] },
};

export function getNodeDef(type) {
  return NODE_TYPES[type] || null;
}

export function createNodeId() {
  return 'node_' + Math.random().toString(36).slice(2, 9);
}

export function NodeEncoder() {
  this.addOutput("Сигнал", "text");
  this.title = "Энкодер";
  this.onExecute = function () {
    this.setOutputData(0, 'encoder_signal');
  }
}

export function NodeCurrentSensor() {
  this.addInput("Сигнал", "text");
  this.addOutput("Ошибка", "text");
  this.title = "Датчик тока";
  this.onExecute = function () {
    var inp = this.getInputData(0);
    if (inp != 'encoder_signal') throw "Датчик тока ожидал сигнал от энкодера, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'current_sensor_fault');
  }
}

export function NodeGyro() {
  this.addOutput("Рыскание", "text");
  this.title = "Гироскоп";
  this.onExecute = function () {
    this.setOutputData(0, 'gyro_yaw');
  }
}

export function NodeAccel() {
  this.addOutput("Ускорение", "text");
  this.title = "Акселерометр";
  this.onExecute = function () {
    this.setOutputData(0, 'accel');
  }
}

export function NodeThrustCalc() {
  this.addInput("Ошибка", "text");
  this.addInput("Рыскание", "text");
  this.addOutput("Мощность", "text");
  this.title = "Калькулятор тяги";
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'current_sensor_fault') throw "Калькулятор тяги ожидал уведомление об ошибке от датчика тока, но не получил его, либо получил некорректный сигнал!"
    var inp1 = this.getInputData(1);
    if (inp1 != 'gyro_yaw') throw "Калькулятор тяги ожидал значение рыскания от гироскопа, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'thrust_calc_power');
  }
}

export function NodePwmDriver() {
  this.addInput("Мощность", "text");
  this.title = "ШИМ контроллер";
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'thrust_calc_power') throw "ШИМ контроллер ожидал значение мощности от калькулятора тяги, но не получил его, либо получил некорректный сигнал!"
  }
}