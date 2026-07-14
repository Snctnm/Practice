import { 
  NODES, getLevelNodes
 } from './nodes.js';
import { LEVELS } from './levels.js';


export class NodeEditor {
  constructor(canvas, svg, palette) {
    this.canvas = canvas;
    this.svg = svg;
    this.palette = palette;

    this.graph = new LiteGraph.LGraph();
    this.graph_canvas = new LiteGraph.LGraphCanvas( canvas, this.graph );

    this.level = null;
    
    for (let i = 0; i < NODES.length; i++) {
      LiteGraph.registerNodeType(NODES[i].id, NODES[i].node)
    }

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
    this.graph.clear();
  }

  refresh() {
    //this.graph.clear();
  }
}
