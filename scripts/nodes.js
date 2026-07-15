import { translateNodeIO, translateText } from "./translate.js";

// Level arrays

export let NODES = [
  {
    id: 'encoder',
    title: "Энкодер",
    orig_inputs: [],
    orig_outputs: ['encoder_signal'],
    node: null,
    level: 1,
    onExecute: function () {
      this.setOutputData(0, 'encoder_signal');
    },
    size: null
  },
  {
    id: 'current_sensor',
    title: "Датчик тока",
    orig_inputs: ['encoder_signal'],
    orig_outputs: ['current_sensor_fault'],
    node: null,
    level: 1,
    onExecute: function () {
      var inp = this.getInputData(0);
      if (inp != 'encoder_signal') throw "Датчик тока ожидал сигнал от энкодера, но не получил его, либо получил некорректный сигнал!"
      this.setOutputData(0, 'current_sensor_fault');
    },
    size: null
  },
  {
    id: 'gyro',
    title: "Гироскоп",
    orig_inputs: [],
    orig_outputs: ['gyro_yaw'],
    node: null,
    level: 1,
    onExecute: function () {
      this.setOutputData(0, 'gyro_yaw');
    },
    size: null
  },
  {
    id: 'accel',
    title: "Акселерометр",
    orig_inputs: [],
    orig_outputs: ['accel'],
    node: null,
    level: 1,
    onExecute: function () {
      this.setOutputData(0, 'accel');
    },
    size: null
  },
  {
    id: 'thrust_calc',
    title: "Калькулятор тяги",
    orig_inputs: ['current_sensor_fault', 'gyro_yaw'],
    orig_outputs: ['thrust_calc_power'],
    node: null,
    level: 1,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'current_sensor_fault') throw {'node': 'thrust_calc', 'expected': 'current_sensor_fault', 'from': 'current_sensor'}
      var inp1 = this.getInputData(1);
      if (inp1 != 'gyro_yaw') throw {'node': 'thrust_calc', 'expected': 'gyro_yaw', 'from': 'gyro'}
      this.setOutputData(0, 'thrust_calc_power');
    },
    size: null
  },
  {
    id: 'pwm_driver',
    title: "ШИМ Контроллер",
    orig_inputs: ['thrust_calc_power'],
    orig_outputs: [],
    node: null,
    level: 1,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'thrust_calc_power') throw {'node': 'pwm_driver', 'expected': 'thrust_calc_power', 'from': 'thrust_calc'}
      throw "Pwm driver success";
    },
    size: [280, 25]
  },
  {
    id: 'motor_sensor',
    title: "Датчик мотора",
    orig_inputs: [],
    orig_outputs: ['motor_sensor_status'],
    node: null,
    level: 2,
    onExecute: function () {
      this.setOutputData(0, 'motor_sensor_status');
    },
    size: null
  },
  {
    id: 'heat_ctrl',
    title: "Контроллер нагрева",
    orig_inputs: ['motor_sensor_status'],
    orig_outputs: ['heat_controller_heat'],
    node: null,
    level: 2,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'motor_sensor_status') throw {'node': 'heat_ctrl', 'expected': 'motor_sensor_status', 'from': 'motor_sensor'}
      this.setOutputData(0, 'heat_controller_heat');
    },
    size: null
  },
  {
    id: 'vib_ctrl',
    title: "Контроллер вибрации",
    orig_inputs: ['motor_sensor_status'],
    orig_outputs: ['vib_controller_vib'],
    node: null,
    level: 2,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'motor_sensor_status') throw {'node': 'vib_ctrl', 'expected': 'motor_sensor_status', 'from': 'motor_sensor'}
      this.setOutputData(0, 'vib_controller_vib');
    },
    size: null
  },
  {
    id: 'angle_encoder',
    title: "Энкодер угла руки",
    orig_inputs: ['vib_controller_vib', 'heat_controller_heat'],
    orig_outputs: ['angle_encoder_angle'],
    node: null,
    level: 2,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'vib_controller_vib') throw {'node': 'angle_encoder', 'expected': 'vib_controller_vib', 'from': 'vib_ctrl'}
      var inp1 = this.getInputData(1);
      if (inp1 != 'heat_controller_heat') throw {'node': 'angle_encoder', 'expected': 'heat_controller_heat', 'from': 'heat_ctrl'}
      this.setOutputData(0, 'angle_encoder_angle');
    },
    size: null
  },
  {
    id: 'focus_relay',
    title: "Реле фокуса",
    orig_inputs: ['angle_encoder_angle'],
    orig_outputs: ['focus_relay_switch'],
    node: null,
    level: 2,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'angle_encoder_angle') throw {'node': 'focus_relay', 'expected': 'angle_encoder_angle', 'from': 'angle_encoder'}
      this.setOutputData(0, 'focus_relay_switch');
    },
    size: null
  },
  {
    id: 'laser_rangefinder',
    title: "Лазерный дальномер",
    orig_inputs: ['focus_relay_switch'],
    orig_outputs: ['laser_rangefinder_distance'],
    node: null,
    level: 2,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'focus_relay_switch') throw {'node': 'laser_rangefinder', 'expected': 'focus_relay_switch', 'from': 'focus_relay'}
      this.setOutputData(0, 'laser_rangefinder_distance');
    },
    size: null
  },
  {
    id: 'kinematic_calc',
    title: "Кинематический калькулятор",
    orig_inputs: ['laser_rangefinder_distance'],
    orig_outputs: ['kinematic_calc_angles'],
    node: null,
    level: 2,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'laser_rangefinder_distance') throw {'node': 'kinematic_calc', 'expected': 'laser_rangefinder_distance', 'from': 'laser_rangefinder'}
      this.setOutputData(0, 'kinematic_calc_angles');
    },
    size: null
  },
  {
    id: 'arm_driver',
    title: "Мотор руки",
    orig_inputs: ['kinematic_calc_angles'],
    orig_outputs: [],
    node: null,
    level: 2,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'kinematic_calc_angles') throw {'node': 'arm_driver', 'expected': 'kinematic_calc_angles', 'from': 'kinematic_calc'}
      throw "Arm driver success";
    },
    size: null
  },
  {
    id: 'cable_switch',
    title: "Резервный кабель",
    orig_inputs: [],
    orig_outputs: ['cable_switch_reserv_channel'],
    node: null,
    level: 3,
    onExecute: function () {
      this.setOutputData(0, 'cable_switch_reserv_channel');
    },
    size: [300, 25]
  },
  {
    id: 'turret_heat',
    title: "Сенсор нагрева бура",
    orig_inputs: ['cable_switch_reserv_channel'],
    orig_outputs: ['turret_heat_heat'],
    node: null,
    level: 3,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'cable_switch_reserv_channel') throw {'node': 'turret_heat', 'expected': 'cable_switch_reserv_channel', 'from': 'cable_switch'}
      this.setOutputData(0, 'turret_heat_heat');
    },
    size: null
  },
  {
    id: 'drill_vib',
    title: "Сенсор вибрации бура",
    orig_inputs: ['cable_switch_reserv_channel'],
    orig_outputs: ['drill_vib_vib'],
    node: null,
    level: 3,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'cable_switch_reserv_channel') throw {'node': 'drill_vib', 'expected': 'cable_switch_reserv_channel', 'from': 'cable_switch'}
      this.setOutputData(0, 'drill_vib_vib');
    },
    size: null
  },
  {
    id: 'power_pulse',
    title: "Сенсор пульсации мощности",
    orig_inputs: ['cable_switch_reserv_channel'],
    orig_outputs: ['power_pulse_pulse'],
    node: null,
    level: 3,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'cable_switch_reserv_channel') throw {'node': 'power_pulse', 'expected': 'cable_switch_reserv_channel', 'from': 'cable_switch'}
      this.setOutputData(0, 'power_pulse_pulse');
    },
    size: null
  },
  {
    id: 'drill_calib',
    title: "Калибратор бура",
    orig_inputs: ['turret_heat_heat', 'drill_vib_vib', 'power_pulse_pulse'],
    orig_outputs: ['drill_calib_calibration'],
    node: null,
    level: 3,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'turret_heat_heat') throw {'node': 'drill_calib', 'expected': 'turret_heat_heat', 'from': 'turret_heat'}
      var inp1 = this.getInputData(1);
      if (inp1 != 'drill_vib_vib') throw {'node': 'drill_calib', 'expected': 'drill_vib_vib', 'from': 'drill_vib'}
      var inp2 = this.getInputData(2);
      if (inp2 != 'power_pulse_pulse') throw {'node': 'drill_calib', 'expected': 'power_pulse_pulse', 'from': 'power_pulse'}
      this.setOutputData(0, 'drill_calib_calibration');
    },
    size: null
  },
  {
    id: 'drill_start',
    title: "Бур",
    orig_inputs: ['drill_calib_calibration'],
    orig_outputs: [],
    node: null,
    level: 3,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'drill_calib_calibration') throw {'node': 'drill_start', 'expected': 'drill_calib_calibration', 'from': 'drill_calib'}
      throw "Drill success";
    },
    size: null
  },
  {
    id: 'temp_sensor',
    title: "Датчик температуры",
    orig_inputs: [],
    orig_outputs: ['temp_sensor_temperature'],
    node: null,
    level: 4,
    onExecute: function () {
      this.setOutputData(0, 'temp_sensor_temperature');
    },
    size: [350, 25]
  },
  {
    id: 'day_night',
    title: "Датчик времени суток",
    orig_inputs: [],
    orig_outputs: ['day_night_sensor_state'],
    node: null,
    level: 4,
    onExecute: function () {
      this.setOutputData(0, 'day_night_sensor_state');
    },
    size: [350, 25]
  },
  {
    id: 'heater',
    title: "Нагреватель",
    orig_inputs: ['temp_sensor_temperature'],
    orig_outputs: ['heater_heat'],
    node: null,
    level: 4,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'temp_sensor_temperature') throw {'node': 'heater', 'expected': 'temp_sensor_temperature', 'from': 'temp_sensor'}
      this.setOutputData(0, 'heater_heat');
    },
    size: null
  },
  {
    id: 'cooler',
    title: "Охладитель",
    orig_inputs: ['temp_sensor_temperature'],
    orig_outputs: ['cooler_cool'],
    node: null,
    level: 4,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'temp_sensor_temperature') throw {'node': 'cooler', 'expected': 'temp_sensor_temperature', 'from': 'temp_sensor'}
      this.setOutputData(0, 'cooler_cool');
    },
    size: null
  },
  {
    id: 'temp_balance',
    title: "Балансировщик температуры",
    orig_inputs: ['temp_sensor_temperature', 'day_night_sensor_state', 'heater_heat', 'cooler_cool'],
    orig_outputs: ['temp_balancer_balanced'],
    node: null,
    level: 4,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'temp_sensor_temperature') throw {'node': 'temp_balance', 'expected': 'temp_sensor_temperature', 'from': 'temp_sensor'}
      var inp1 = this.getInputData(1);
      if (inp1 != 'day_night_sensor_state') throw {'node': 'temp_balance', 'expected': 'day_night_sensor_state', 'from': 'day_night'}
      var inp2 = this.getInputData(2);
      if (inp2 != 'heater_heat') throw {'node': 'temp_balance', 'expected': 'heater_heat', 'from': 'heater'}
      var inp3 = this.getInputData(3);
      if (inp3 != 'cooler_cool') throw {'node': 'temp_balance', 'expected': 'cooler_cool', 'from': 'cooler'}
      this.setOutputData(0, 'temp_balancer_balanced');
    },
    size: null
  },
  {
    id: 'batt_controller',
    title: "Контроллер батарей",
    orig_inputs: ['temp_balancer_balanced'],
    orig_outputs: [],
    node: null,
    level: 4,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'temp_balancer_balanced') throw {'node': 'batt_controller', 'expected': 'temp_balancer_balanced', 'from': 'temp_balance'}
      throw "Battery controller success"
    },
    size: null
  },
  {
    id: 'backup_bus',
    title: "Шина резервного питания",
    orig_inputs: [],
    orig_outputs: ['backup_bus_power'],
    node: null,
    level: 5,
    onExecute: function () {
      this.setOutputData(0, 'backup_bus_power');
    },
    size: [375, 25]
  },
  {
    id: 'antenna_heat',
    title: "Обогреватель антенны",
    orig_inputs: ['backup_bus_power'],
    orig_outputs: ['antenna_heater_heat'],
    node: null,
    level: 5,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'backup_bus_power') throw {'node': 'antenna_heat', 'expected': 'backup_bus_power', 'from': 'backup_bus'}
      this.setOutputData(0, 'antenna_heater_heat');
    },
    size: null
  },
  {
    id: 'wiggle',
    title: "Расшатыватель антенны",
    orig_inputs: ['backup_bus_power'],
    orig_outputs: ['antenna_wiggler_wiggle'],
    node: null,
    level: 5,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'backup_bus_power') throw {'node': 'wiggle', 'expected': 'backup_bus_power', 'from': 'backup_bus'}
      this.setOutputData(0, 'antenna_wiggler_wiggle');
    },
    size: null
  },
  {
    id: 'unlock_pulse',
    title: "Разблокировка антенны",
    orig_inputs: ['antenna_heater_heat', 'antenna_wiggler_wiggle', 'backup_bus_power'],
    orig_outputs: ['antenna_unlocker_unlocked'],
    node: null,
    level: 5,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'antenna_heater_heat') throw {'node': 'unlock_pulse', 'expected': 'antenna_heater_heat', 'from': 'antenna_heat'}
      var inp1 = this.getInputData(1);
      if (inp1 != 'antenna_wiggler_wiggle') throw {'node': 'unlock_pulse', 'expected': 'antenna_wiggler_wiggle', 'from': 'wiggle'}
      var inp2 = this.getInputData(2);
      if (inp2 != 'backup_bus_power') throw {'node': 'unlock_pulse', 'expected': 'backup_bus_power', 'from': 'backup_bus'}
      this.setOutputData(0, 'antenna_unlocker_unlocked');
    },
    size: null
  },
  {
    id: 'earth_point',
    title: "Наведение на Землю",
    orig_inputs: ['antenna_unlocker_unlocked'],
    orig_outputs: ['earth_pointer_pointed'],
    node: null,
    level: 5,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'antenna_unlocker_unlocked') throw {'node': 'earth_point', 'expected': 'antenna_unlocker_unlocked', 'from': 'unlock_pulse'}
      this.setOutputData(0, 'earth_pointer_pointed');
    },
    size: null
  },
  {
    id: 'test_signal',
    title: "Тестовый сигнал",
    orig_inputs: ['earth_pointer_pointed'],
    orig_outputs: [],
    node: null,
    level: 5,
    onExecute: function () {
      var inp0 = this.getInputData(0);
      if (inp0 != 'earth_pointer_pointed') throw {'node': 'test_signal', 'expected': 'earth_pointer_pointed', 'from': 'earth_point'}
      throw "Test signal success"
    },
    size: null
  },
]

export function getLevelNodes(level, lang) {
  console.log('Level nodes ', level, ' Lang: ', lang)
  let ret = []
  for (let i = 0; i < NODES.length; i++) {
    if (NODES[i].level == level) {
      NODES[i].title = translateText('node-'+NODES[i].id, lang)
      let n = [];
      for (let j = 0; j < NODES[i].orig_inputs.length; j++) {
        n.push(translateNodeIO(NODES[i].orig_inputs[j], lang))
      }
      NODES[i].inputs = n;
      n = []
      for (let j = 0; j < NODES[i].orig_outputs.length; j++) {
        n.push(translateNodeIO(NODES[i].orig_outputs[j], lang))
      }
      NODES[i].outputs = n;

      let fn ='';
      for (let j = 0; j < NODES[i].inputs.length; j++) {
        fn += `this.addInput("${NODES[i].inputs[j]}", 'text');\n`
      }
      for (let j = 0; j < NODES[i].outputs.length; j++) {
        fn += `this.addOutput("${NODES[i].outputs[j]}", 'text');\n`
      }
      fn += `this.title = "${translateText('node-'+NODES[i].id, lang)}";\n`
      fn += 'this.resizable = false;\n'
      if (NODES[i].size !== null) fn += `this.size = [${NODES[i].size[0]}, ${NODES[i].size[1]}];\n`
      fn += `this.onExecute = ${NODES[i].onExecute};\n`
      fn += `this.addWidget('button', "${translateText('node-remove', lang)}", 0, function(value, widget, node) {node.graph.remove(node)});\n`
      NODES[i].node = function() {eval(fn)}
      ret.push(NODES[i]);
    }
  }
  return ret;
}
