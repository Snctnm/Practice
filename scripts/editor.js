import { 
  NODES, getLevelNodes
 } from './nodes.js';
import { LEVELS } from './levels.js';

function drop(ev) {
    ev.preventDefault();
    var data = ev.dataTransfer.getData("text/html");
    ev.node_id = data;
    return ev;
}

export class NodeEditor {
  constructor(canvas, svg, palette) {
    this.canvas = canvas;
    this.svg = svg;
    this.palette = palette;

    this.graph = new LiteGraph.LGraph();
    this.graph_canvas = new LiteGraph.LGraphCanvas( canvas, this.graph );

    this.level = null;

    
    for (let i = 0; i < NODES.length; i++) { // Регистрируем кастомные ноды
      LiteGraph.registerNodeType(NODES[i].id, NODES[i].node)
    }

    canvas.addEventListener("drop", (event) => {
      let data = drop(event);
      var node_tmp = LiteGraph.createNode(event.node_id);
      node_tmp.pos = [event.layerX, event.layerY];
      this.graph.add(node_tmp);
    });
  }
  
  createNodes() {
    console.log('Create Nodes')
    console.log(this.level)
    if (!this.level) throw "No level specified";
    var palette = this.level['palette'];

    let palette_items = '';

    getLevelNodes(this.level.id).forEach(element => {
      palette_items += `<div class="palette-item" draggable="true" id="${element.id}" ondragstart="event.dataTransfer.setData('Text/html', event.target.id)"><div class="p-icon">${element.title}</div>`
      if (element.inputs.length > 0) {
        palette_items += '<div class="p-io">Входы:</div>'
      }
      for (var i = 0; i < element.inputs.length; i++) {
        palette_items += `<div class="p-io">• ${element.inputs[i]}</div>`
      }
      if (element.outputs.length > 0) {
        palette_items += `<div class="p-io">Выходы:</div>`
      }
      for (var i = 0; i < element.outputs.length; i++) {
        palette_items += `<div class="p-io">• ${element.outputs[i]}</div>`
      }
      palette_items += `</div>`
    });

    this.palette.innerHTML = palette_items
    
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
    this.graph.clear();
  }
}
