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
  constructor(canvas, svg, palette, log, successCallback) {
    this.canvas = canvas;
    this.svg = svg;
    this.palette = palette;
    this.log = log;
    this.successCallback = successCallback;

    this.graph = new LiteGraph.LGraph();
    this.graph_canvas = new LiteGraph.LGraphCanvas( canvas, this.graph );

    this.level = null;


    this.progressFill = document.getElementById('progress-fill')
    this.progressText = document.getElementById('progress-text')

    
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

    // генерируем палитру нод которые можно перетащить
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
    
    setTimeout( // Чтобы успело отрисоваться и рассчитать размеры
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
      this.progressFill.style.width = `33.3%`
      this.progressText.textContent = `33.3% `+ LEVELS[this.level.id-1].animationSteps[0]
      this.log.innerHTML = `Отсутствует выходная нода "${LEVELS[this.level.id-1].endNode}"!`
      setTimeout(() => {
        this.progressFill.style.width = `0%`
        this.progressText.textContent = `0%`
      }, 1500)
    } catch (error) {
      if (error.includes('success')) {
        if (error == LEVELS[this.level.id-1].editorSuccessMessage) {
          this.progressAnimate()
          console.log('Success!')
        } else {
          this.progressFill.style.width = `33.3%`
          this.progressText.textContent = `33.3% `+ LEVELS[this.level.id-1].animationSteps[0]
          this.log.innerHTML = `Отсутствует выходная нода "${LEVELS[this.level.id-1].endNode}"!`
          setTimeout(() => {
            this.progressFill.style.width = `0%`
            this.progressText.textContent = `0%`
          }, 1500)
        }
      } else {
        this.progressFill.style.width = `33.3%`
        this.progressText.textContent = `33.3% `+ LEVELS[this.level.id-1].animationSteps[0]
        this.log.innerHTML = error
        setTimeout(() => {
          this.progressFill.style.width = `0%`
          this.progressText.textContent = `0%`
        }, 1500)
      }
    }
    
  }

  restart() {
    this.graph.clear();
    this.progressFill.style.width = `0%`
    this.progressText.textContent = `0%`
    this.log.innerHTML = ''
  }

  refresh() {
    this.graph.clear();
    this.progressFill.style.width = `0%`
    this.progressText.textContent = `0%`
    this.log.innerHTML = ''
  }

  progressAnimate() {
    this.progressFill.style.width = `0%`
    this.progressText.textContent = `0%`
    this.log.innerHTML = ''
    this.progressFill.style.width = `33.3%`
    this.progressText.textContent = `33.3% `+ LEVELS[this.level.id-1].animationSteps[0]
    setTimeout(() => {
      this.progressFill.style.width = `66.7%`
      this.progressText.textContent = `66.7% `+ LEVELS[this.level.id-1].animationSteps[1]
    }, 1500)
    setTimeout(() => {
      this.progressFill.style.width = `100%`
      this.progressText.textContent = `100% `+ LEVELS[this.level.id-1].animationSteps[2]
    }, 3000)
    setTimeout(
      () => {
        this.successCallback[0](this.successCallback[1])
      }, 4500
    )
    
  }
}
