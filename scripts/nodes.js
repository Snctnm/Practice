function NodeEncoder() {
  this.addOutput("Сигнал энкодера", "text");
  this.title = "Энкодер";
  this.resizable = false;
  this.onExecute = function () {
    this.setOutputData(0, 'encoder_signal');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeCurrentSensor() {
  this.addInput("Сигнал энкодера", "text");
  this.addOutput("Ошибка тока", "text");
  this.title = "Датчик тока";
  this.resizable = false;
  this.onExecute = function () {
    var inp = this.getInputData(0);
    if (inp != 'encoder_signal') throw "Датчик тока ожидал сигнал от энкодера, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'current_sensor_fault');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeGyro() {
  this.addOutput("Рыскание", "text");
  this.title = "Гироскоп";
  this.resizable = false;
  this.onExecute = function () {
    this.setOutputData(0, 'gyro_yaw');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeAccel() {
  this.addOutput("Ускорение", "text");
  this.title = "Акселерометр";
  this.resizable = false;
  this.onExecute = function () {
    this.setOutputData(0, 'accel');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeThrustCalc() {
  this.addInput("Ошибка тока", "text");
  this.addInput("Рыскание", "text");
  this.addOutput("Мощность", "text");
  this.title = "Калькулятор тяги";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'current_sensor_fault') throw "Калькулятор тяги ожидал уведомление об ошибке от датчика тока, но не получил его, либо получил некорректный сигнал!"
    var inp1 = this.getInputData(1);
    if (inp1 != 'gyro_yaw') throw "Калькулятор тяги ожидал значение рыскания от гироскопа, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'thrust_calc_power');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodePwmDriver() {
  this.addInput("Мощность", "text");
  this.title = "ШИМ контроллер";
  this.size = [280, 25]
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'thrust_calc_power') throw "ШИМ контроллер ожидал значение мощности от калькулятора тяги, но не получил его, либо получил некорректный сигнал!";
    throw "Pwm driver success";
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

// level 2 - Camera

function NodeMotorSensor() {
  this.addOutput("Статус мотора", "text");
  this.title = "Датчик мотора";
  this.resizable = false;
  this.onExecute = function () {
    this.setOutputData(0, 'motor_sensor_status');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeHeatController() {
  this.addInput("Статус мотора", "text");
  this.addOutput("Нагрев мотора", "text");
  this.title = "Контроллер нагрева";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'motor_sensor_status') throw "Контроллер нагрева ожидал статус от датчика мотора, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'heat_controller_heat');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeVibCtrl() {
  this.addInput("Статус мотора", "text");
  this.addOutput("Вибрация мотора", "text");
  this.title = "Контроллер вибрации";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'motor_sensor_status') throw "Контроллер вибрации ожидал статус от датчика мотора, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'vib_controller_vib');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeAngleEncoder() {
  this.addInput("Вибрация мотора", "text");
  this.addInput("Нагрев мотора", "text");
  this.title = "Энкодер угла руки";
  this.resizable = false;
  this.addOutput("Угол руки", "text");
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'vib_controller_vib') throw "Энкодер угла руки ожидал значение вибрации от контроллера вибрации, но не получил его, либо получил некорректный сигнал!"
    var inp1 = this.getInputData(1);
    if (inp1 != 'heat_controller_heat') throw "Энкодер угла руки ожидал значение нагрева от контроллера нагрева, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'angle_encoder_angle');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeFocusRelay() {
  this.addInput("Угол", "text");
  this.addOutput("Переключение", "text");
  this.title = "Реле фокуса";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'angle_encoder_angle') throw "Реле фокуса ожидало значение угла от энкодера угла, но не получило его, либо получило некорректный сигнал!"
    this.setOutputData(0, 'focus_relay_switch');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeLaserRangefinder() {
  this.addInput("Переключение", "text");
  this.addOutput("Дистанция", "text");
  this.title = "Лазерный дальномер";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'focus_relay_switch') throw "Лазерный дальномер ожидал сигнал переключения от реле фокуса, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'laser_rangefinder_distance');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeKinematicCalc() {
  this.addInput("Дистанция", "text");
  this.addOutput("Рассчитанный угол", "text");
  this.title = "Кинематический калькулятор";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'laser_rangefinder_distance') throw "Кинематический калькулятор ожидал значение дистанции от лазерного дальномера, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'kinematic_calc_angles');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeArmDriver() {
  this.addInput("Рассчитанный угол", "text");
  this.title = "Мотор руки";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'kinematic_calc_angles') throw "Мотор руки ожидал значение рассчитанного угла от кинематического калькулятора, но не получил его, либо получил некорректный сигнал!";
    throw "Arm driver success";
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

// Level 3 - Drill

function NodeCableSwitch() {
  this.addOutput("Резервный канал", "text");
  this.title = "Резервный кабель";
  this.size = [300, 25]
  this.resizable = false;
  this.onExecute = function () {
    this.setOutputData(0, 'cable_switch_reserv_channel');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeTurretHeat() {
  this.addInput("Резервный канал", "text");
  this.addOutput("Нагрев бура", "text");
  this.title = "Сенсор нагрева бура";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'cable_switch_reserv_channel') throw "Сенсор нагрева бура ожидал резервный канал от резервного кабеля, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'turret_heat_heat');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeDrillVib() {
  this.addInput("Резервный канал", "text");
  this.addOutput("Вибрация бура", "text");
  this.title = "Сенсор вибрации бура";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'cable_switch_reserv_channel') throw "Сенсор вибрации бура ожидал резервный канал от резервного кабеля, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'drill_vib_vib');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodePowerPulse() {
  this.addInput("Резервный канал", "text");
  this.addOutput("Пульсация мощности", "text");
  this.title = "Сенсор пульсации мощности";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'cable_switch_reserv_channel') throw "Сенсор пульсации мощности ожидал резервный канал от резервного кабеля, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'power_pulse_pulse');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeDrillCalib() {
  this.addInput("Нагрев бура", "text");
  this.addInput("Вибрация бура", "text");
  this.addInput("Пульсация мощности", "text");
  this.addOutput("Калиброванный сигнал", "text");
  this.title = "Калибратор бура";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'turret_heat_heat') throw "Калибратор бура ожидал знаечение нагрева от сенсора нагрева бура, но не получил его, либо получил некорректный сигнал!"
    var inp1 = this.getInputData(1);
    if (inp1 != 'drill_vib_vib') throw "Калибратор бура ожидал значение вибрации от сенсора вибрации бура, но не получил его, либо получил некорректный сигнал!"
    var inp2 = this.getInputData(2);
    if (inp2 != 'power_pulse_pulse') throw "Калибратор бура ожидал значение пульсации мощности от сенсора пульсации мощности, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'drill_calib_calibration');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeDrill() {
  this.addInput("Калиброванный сигнал", "text");
  this.title = "Бур";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'drill_calib_calibration') throw "Бур ожидал калиброванный сигнал от калибратора, но не получил его, либо получил некорректный сигнал!";
    throw "Drill success";
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

// Level 4
function NodeTempSensor() {
  this.addOutput("Температура", "text");
  this.title = "Датчик температуры";
  this.size = [350, 25]
  this.resizable = false;
  this.onExecute = function () {
    this.setOutputData(0, 'temp_sensor_temperature');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeDayNightSensor() {
  this.addOutput("Время суток", "text");
  this.title = "Датчик времени суток";
  this.size = [350, 25]
  this.resizable = false;
  this.onExecute = function () {
    this.setOutputData(0, 'day_night_sensor_state');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeHeater() {
  this.addInput("Температура", "text");
  this.addOutput("Нагрев", "text");
  this.title = "Нагреватель";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'temp_sensor_temperature') throw "Нагреватель ожидал значение температуры от датчика температуры, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'heater_heat');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}
function NodeCooler() {
  this.addInput("Температура", "text");
  this.addOutput("Охлаждение", "text");
  this.title = "Охладитель";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'temp_sensor_temperature') throw "Охладитель ожидал значение температуры от датчика температуры, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'cooler_cool');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeTempBalancer() {
  this.addInput("Температура", "text");
  this.addInput("Время суток", "text");
  this.addInput("Нагрев", "text");
  this.addInput("Охлаждение", "text");
  this.addOutput("Сбалансированная температура", "text");
  this.title = "Балансировщик температуры";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'temp_sensor_temperature') throw "Балансировщик температуры ожидал значение температуры от датчика температуры, но не получил его, либо получил некорректный сигнал!"
    var inp1 = this.getInputData(1);
    if (inp1 != 'day_night_sensor_state') throw "Балансировщик температуры ожидал состояние от датчика времени суток, но не получил его, либо получил некорректный сигнал!"
    var inp2 = this.getInputData(2);
    if (inp2 != 'heater_heat') throw "Балансировщик температуры ожидал нагрев от нагревателя, но не получил его, либо получил некорректный сигнал!"
    var inp3 = this.getInputData(3);
    if (inp3 != 'cooler_cool') throw "Балансировщик температуры ожидал охлаждение от охладителя, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'temp_balancer_balanced');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeBatteryController() {
  this.addInput("Сбалансированная температура", "text");
  this.title = "Контроллер батарей";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'temp_balancer_balanced') throw "Контроллер батарей ожидал сбалансированную температуру от балансировщика температур, но не получил её, либо получил некорректный сигнал!";
    throw "Battery controller success"
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

// Level 5

function NodeBackupBus() {
  this.addOutput("Питание", "text");
  this.title = "Шина резервного питания";
  this.size = [375, 25]
  this.resizable = false;
  this.onExecute = function () {
    this.setOutputData(0, 'backup_bus_power');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeAntennaHeater() {
  this.addInput("Питание", "text");
  this.addOutput("Обогрев антенны", "text");
  this.title = "Обогреватель антенны";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'backup_bus_power') throw "Обогреватель антенны ожидал питание от шины резервного питания, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'antenna_heater_heat');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeAntennaWiggler() { // Звучит смешно
  this.addInput("Питание", "text");
  this.addOutput("Расшатывание антенны", "text");
  this.title = "Расшатыватель антенны";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'backup_bus_power') throw "Расшатыватель антенны ожидал питание от шины резервного питания, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'antenna_wiggler_wiggle');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeAntennaUnlocker() {
  this.addInput("Обогрев антенны", "text");
  this.addInput("Расшатывание антенны", "text");
  this.addInput("Питание", "text");
  this.addOutput("Разблокировка антенны", "text");
  this.title = "Разблокировка антенны";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'antenna_heater_heat') throw "Элемент разблокировки антенны ожидал обогрев от обогревателя антенны, но не получил его, либо получил некорректный сигнал!"
    var inp1 = this.getInputData(1);
    if (inp1 != 'antenna_wiggler_wiggle') throw "Элемент разблокировки антенны ожидал расшатывание от расшатывателя антенны, но не получил его, либо получил некорректный сигнал!"
    var inp2 = this.getInputData(2);
    if (inp2 != 'backup_bus_power') throw "Элемент разблокировки антенны ожидал питание от шины резервного питания, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'antenna_unlocker_unlocked');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeEarthPointer() {
  this.addInput("Разблокировка антенны", "text");
  this.addOutput("Корректная наводка", "text");
  this.title = "Наведение на Землю";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'antenna_unlocker_unlocked') throw "Элемент наведения на Землю ожидал разблокировку от элемента разблокировки антенны, но не получил его, либо получил некорректный сигнал!"
    this.setOutputData(0, 'earth_pointer_pointed');
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

function NodeTestSignal() {
  this.addInput("Корректная наводка", "text");
  this.title = "Тестовый сигнал";
  this.resizable = false;
  this.onExecute = function () {
    var inp0 = this.getInputData(0);
    if (inp0 != 'earth_pointer_pointed') throw "Элемент тестового сигнала ожидал корректную наводку от элемента наведения на Землю, но не получил его, либо получил некорректный сигнал!";
    throw "Test signal success"
  }
  this.addWidget('button', 'Удалить', 0, function(value, widget, node) {node.graph.remove(node)});
}

// Level arrays

export const NODES = [
  {
    id: 'encoder',
    title: "Энкодер",
    inputs: [],
    outputs: ['Сигнал энкодера'],
    node: NodeEncoder,
    level: 1
  },
  {
    id: 'current_sensor',
    title: "Датчик тока",
    inputs: ['Сигнал энкодера'],
    outputs: ['Ошибка тока'],
    node: NodeCurrentSensor,
    level: 1,
  },
  {
    id: 'gyro',
    title: "Гироскоп",
    inputs: [],
    outputs: ['Рыскание'],
    node: NodeGyro,
    level: 1,
  },
  {
    id: 'accel',
    title: "Акселерометр",
    inputs: [],
    outputs: ['Ускорение'],
    node: NodeAccel,
    level: 1,
  },
  {
    id: 'thrust_calc',
    title: "Калькулятор тяги",
    inputs: ['Ошибка тока', 'Рыскание'],
    outputs: ['Мощность'],
    node: NodeThrustCalc,
    level: 1,
  },
  {
    id: 'pwm_driver',
    title: "ШИМ Контроллер",
    inputs: ['Мощность'],
    outputs: [],
    node: NodePwmDriver,
    level: 1,
  },
  {
    id: 'motor_sensor',
    title: "Датчик мотора",
    inputs: [],
    outputs: ['Статус мотора'],
    node: NodeMotorSensor,
    level: 2,
  },
  {
    id: 'heat_ctrl',
    title: "Контроллер нагрева",
    inputs: ['Статус мотора'],
    outputs: ['Нагрев мотора'],
    node: NodeHeatController,
    level: 2,
  },
  {
    id: 'vib_ctrl',
    title: "Контроллер вибрации",
    inputs: ['Статус мотора'],
    outputs: ['Вибрация мотора'],
    node: NodeVibCtrl,
    level: 2,
  },
  {
    id: 'angle_encoder',
    title: "Энкодер угла руки",
    inputs: ['Вибрация мотора', 'Нагрев мотора'],
    outputs: ['Угол руки'],
    node: NodeAngleEncoder,
    level: 2,
  },
  {
    id: 'focus_relay',
    title: "Реле фокуса",
    inputs: ['Угол руки'],
    outputs: ['Переключение'],
    node: NodeFocusRelay,
    level: 2,
  },
  {
    id: 'laser_rangefinder',
    title: "Лазерный дальномер",
    inputs: ['Переключение'],
    outputs: ['Дистанция'],
    node: NodeLaserRangefinder,
    level: 2,
  },
  {
    id: 'kinematic_calc',
    title: "Кинематический калькулятор",
    inputs: ['Дистанция'],
    outputs: ['Расчитанный угол'],
    node: NodeKinematicCalc,
    level: 2,
  },
  {
    id: 'arm_driver',
    title: "Мотор руки",
    inputs: ['Расчитанный угол'],
    outputs: [],
    node: NodeArmDriver,
    level: 2,
  },
  {
    id: 'cable_switch',
    title: "Резервный кабель",
    inputs: [],
    outputs: ['Резервный канал'],
    node: NodeCableSwitch,
    level: 3,
  },
  {
    id: 'turret_heat',
    title: "Сенсор нагрева бура",
    inputs: ['Резервный канал'],
    outputs: ['Нагрев бура'],
    node: NodeTurretHeat,
    level: 3,
  },
  {
    id: 'drill_vib',
    title: "Сенсор вибрации бура",
    inputs: ['Резервный канал'],
    outputs: ['Вибрации бура'],
    node: NodeDrillVib,
    level: 3,
  },
  {
    id: 'power_pulse',
    title: "Сенсор пульсации мощности",
    inputs: ['Резервный канал'],
    outputs: ['Пульсация мощности'],
    node: NodePowerPulse,
    level: 3,
  },
  {
    id: 'drill_calib',
    title: "Калибратор бура",
    inputs: ['Нагрев бура', 'Вибрация бура', 'Пульсация мощности'],
    outputs: ['Калиброванный сигнал'],
    node: NodeDrillCalib,
    level: 3,
  },
  {
    id: 'drill_start',
    title: "Бур",
    inputs: ['Калиброванный сигнал'],
    outputs: [],
    node: NodeDrill,
    level: 3,
  },
  {
    id: 'temp_sensor',
    title: "Датчик температуры",
    inputs: [],
    outputs: ['Температура'],
    node: NodeTempSensor,
    level: 4,
  },
  {
    id: 'day_night',
    title: "Датчик времени суток",
    inputs: [],
    outputs: ['Время суток'],
    node: NodeDayNightSensor,
    level: 4,
  },
  {
    id: 'heater',
    title: "Нагреватель",
    inputs: ['Температура'],
    outputs: ['Нагрев'],
    node: NodeHeater,
    level: 4,
  },
  {
    id: 'cooler',
    title: "Охладитель",
    inputs: ['Температура'],
    outputs: ['Охлаждение'],
    node: NodeCooler,
    level: 4,
  },
  {
    id: 'temp_balance',
    title: "Балансировщик температуры",
    inputs: ['Температура', 'Время суток', 'Нагрев', 'Охлаждение'],
    outputs: ['Сбалансированная температура'],
    node: NodeTempBalancer,
    level: 4,
  },
  {
    id: 'batt_controller',
    title: "Контроллер батарей",
    inputs: ['Сбалансированная температура'],
    outputs: [],
    node: NodeBatteryController,
    level: 4,
  },
  {
    id: 'backup_bus',
    title: "Шина резервного питания",
    inputs: [],
    outputs: ['Питание'],
    node: NodeBackupBus,
    level: 5,
  },
  {
    id: 'antenna_heat',
    title: "Обогреватель антенны",
    inputs: ['Питание'],
    outputs: ['Обогрев антенны'],
    node: NodeAntennaHeater,
    level: 5,
  },
  {
    id: 'wiggle',
    title: "Расшатыватель антенны",
    inputs: ['Питание'],
    outputs: ['Расшатывание антенны'],
    node: NodeAntennaWiggler,
    level: 5,
  },
  {
    id: 'unlock_pulse',
    title: "Разблокировка антенны",
    inputs: ['Обогрев антенны', 'Расшатывание антенны', 'Питание'],
    outputs: ['Разблокировка антенны'],
    node: NodeAntennaUnlocker,
    level: 5,
  },
  {
    id: 'earth_point',
    title: "Наведение на Землю",
    inputs: ['Разблокировка антенны'],
    outputs: ['Корректная наводка'],
    node: NodeEarthPointer,
    level: 5,
  },
  {
    id: 'test_signal',
    title: "Тестовый сигнал",
    inputs: ['Корректная наводка'],
    outputs: [],
    node: NodeTestSignal,
    level: 5,
  },
]

export function getLevelNodes(level) {
  let ret = []
  for (let i = 0; i < NODES.length; i++) {
    if (NODES[i].level == level) {
      ret.push(NODES[i]);
    }
  }
  return ret;
}