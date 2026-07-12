import { getNodeDef, 
  NodeEncoder, NodeCurrentSensor, NodeGyro, NodeAccel, NodeThrustCalc, NodePwmDriver
 } from './nodes.js';
import { LEVELS } from './levels.js';

export const EDITOR_CONFIG = {
  allowCanvasNavigation: false,
  nodeMinWidth: 280,
  nodeSlotHeight: 999,
  nodeTitleHeight: 46,
  nodeTextSize: 17,
  slotHitWidth: 48,
  slotHitHeight: 36,
  slotVisualRadius: 9,
};


export class NodeEditor {
  constructor(canvas, svg, palette) {
    this.canvas = canvas;
    this.svg = svg;
    this.palette = palette;

    this.graph = new LiteGraph.LGraph();
    this.graph_canvas = new LiteGraph.LGraphCanvas( canvas, this.graph );

    this.level = null;
    LiteGraph.registerNodeType('encoder', NodeEncoder)
    LiteGraph.registerNodeType('current_sensor', NodeCurrentSensor)
    LiteGraph.registerNodeType('gyro', NodeGyro)
    LiteGraph.registerNodeType('accel', NodeAccel)
    LiteGraph.registerNodeType('thrust_calc', NodeThrustCalc)
    LiteGraph.registerNodeType('pwm_driver', NodePwmDriver)

  }
  
  createNodes() {
    console.log('Create Nodes')
    if (!this.level) throw "No level specified";
    var palette = this.level['palette'];
    
    for (var i = 0; i < palette.length; i++) {
      this.graph.add(LiteGraph.createNode(palette[i]));
    }
  }

  initEvents() {
    
  }

  setLevel(level) {
    this.level = level;
    this.createNodes();
    
    setTimeout(
      () =>  {this.resize()},
      1
    )
  }

  resize() {
    this.graph_canvas.resize(this.canvas.offsetWidth, this.canvas.offsetHeight)
  }

  runCheck() {
    try {
      this.graph.runStep();
      console.log('Success!')
    } catch (error) {
      console.log(error)
    }
    
  }

  restart() {
    //this.graph.clear();
  }

  refresh() {
    //this.graph.clear();
  }
}
