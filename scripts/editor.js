import { getNodeDef } from './nodes.js';

const LiteGraph = window.LiteGraph;

export class NodeEditor {
  constructor(canvasEl, svgEl, paletteEl, onChange) {
    this.canvasEl = canvasEl;
    if (!(this.canvasEl instanceof HTMLCanvasElement)) {
      const fallbackCanvas = document.createElement('canvas');
      fallbackCanvas.id = canvasEl?.id || 'editor-canvas';
      fallbackCanvas.className = canvasEl?.className || 'editor-canvas';
      canvasEl?.replaceWith(fallbackCanvas);
      this.canvasEl = fallbackCanvas;
    }
    this.svg = svgEl;
    this.palette = paletteEl;
    this.onChange = onChange || (() => {});

    this.nodes = [];
    this.connections = [];
    this.selectedNode = null;
    this.paletteTypes = [];
    this.level = null;
    this.graph = null;
    this.canvas = null;
    this.initialized = false;
    this.validationErrors = [];
    this.nodeTypes = new Map();
  }

  setPalette(types) {
    this.paletteTypes = types;
    this.palette.innerHTML = '';
    types.forEach((type) => {
      const def = getNodeDef(type);
      if (!def) return;
      const item = document.createElement('div');
      item.className = 'palette-item';
      item.draggable = true;
      item.dataset.type = type;
      item.innerHTML = `<span class="p-icon">${def.icon}</span><span class="p-name">${def.title}</span>`;
      item.addEventListener('dragstart', (e) => this.onPaletteDragStart(e, type));
      this.palette.appendChild(item);
    });
  }

  onPaletteDragStart(e, type) {
    e.dataTransfer.setData('text/plain', type);
    e.dataTransfer.effectAllowed = 'copy';
  }

  initEvents() {
    if (this.initialized) return;
    this.initialized = true;

    if (!LiteGraph?.LGraph || !LiteGraph?.LGraphCanvas) return;

    this.graph = new LiteGraph.LGraph();
    this.graph._editor = this;
    this.canvas = new LiteGraph.LGraphCanvas(this.canvasEl, this.graph);
    this.canvas.allow_drag_canvas = true;
    this.canvas.allow_zoom = true;
    this.canvas.background_color = '#0b1018';
    this.canvas.resize();
    this.canvas.draw();

    this.canvas.canvas.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    });

    this.canvas.onDropItem = (e) => {
      this.onCanvasDrop(e);
      return true;
    };

    this.canvasEl.addEventListener('contextmenu', (e) => e.preventDefault());

    window.addEventListener('resize', () => this.canvas?.resize());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Delete' || e.key === 'Backspace' && this.selectedNode) {
        this.removeNode(this.selectedNode);
        this.selectedNode = null;
      }
    });
  }

  onCanvasDrop(e) {
    e.preventDefault();
    const type = e.dataTransfer.getData('text/plain');
    if (!type || !getNodeDef(type)) return;

    const rect = this.canvasEl.getBoundingClientRect();
    const x = Math.max(20, e.clientX - rect.left - 30);
    const y = Math.max(20, e.clientY - rect.top - 30);
    this.addNode(type, x, y);
  }

  addNode(type, x, y) {
    if (!this.graph) this.initEvents();
    const def = getNodeDef(type);
    if (!def) return null;

    const nodeClassName = this.ensureNodeClass(type, def);
    const node = LiteGraph.createNode(nodeClassName);
    node.title = `${def.icon} ${def.title}`;
    node.properties = { type };
    node.pos = [Math.max(20, x), Math.max(20, y)];
    this.graph.add(node);
    this.nodes.push({ id: node.id, type, node });
    this.canvas?.draw();
    this.onChange();
    this.validateGraph();
    return node;
  }

  ensureNodeClass(type, def) {
    if (this.nodeTypes.has(type)) return this.nodeTypes.get(type);

    const className = `mission/${type}`;

    class MissionNode extends LiteGraph.LGraphNode {
      constructor() {
        super();
        this.title = def.title;
        this.color = '#2f4c7c';
        this.bgcolor = '#1d2533';
        this.size = [180, 70 + Math.max(def.inputs.length, def.outputs.length) * 18];
        this.properties = { type };
        (def.inputs || []).forEach((name) => this.addInput(name, name));
        (def.outputs || []).forEach((name) => this.addOutput(name, name));
      }

      onConnectionsChange() {
        if (this.graph?._editor) {
          this.graph._editor.validateGraph();
        }
      }

      onConnectInput(slot, outputType, outputInfo, targetNode, targetSlot) {
        const inputType = this.inputs[slot]?.type || '*';
        if (outputType && inputType && outputType !== inputType && inputType !== '*') {
          this.graph?._editor?.showMessage(`Неверное соединение: ${outputType} → ${inputType}`);
          return false;
        }
        return true;
      }
    }

    MissionNode.title = def.title;
    MissionNode.type = className;
    LiteGraph.registerNodeType(className, MissionNode);
    this.nodeTypes.set(type, className);
    return className;
  }

  refresh() {
    if (!this.graph) this.initEvents();
    if (this.canvas) {
      this.canvas.resize();
      this.canvas.draw();
    }
  }

  setLevel(level) {
    this.level = level;
    this.clear();
    this.setPalette(level.palette || []);
    this.validateGraph();
  }

  clear() {
    if (this.graph) {
      this.graph.clear();
      this.nodes = [];
      this.connections = [];
      this.validationErrors = [];
      this.selectedNode = null;
      this.updateStatus();
      this.canvas?.draw();
    }
  }

  removeNode(nodeOrId) {
    const id = typeof nodeOrId === 'string' ? nodeOrId : nodeOrId.id;
    const entry = this.nodes.find((item) => item.id === id);
    if (!entry) return;

    this.graph.remove(entry.node);
    this.nodes = this.nodes.filter((item) => item.id !== id);
    this.connections = this.connections.filter((connection) => connection.fromNode !== id && connection.toNode !== id);
    this.onChange();
    this.validateGraph();
  }

  showMessage(message) {
    this.validationErrors = [message, ...this.validationErrors.filter((item) => item !== message)].slice(0, 8);
    this.updateStatus();
  }

  validateGraph() {
    if (!this.graph || !this.level) return [];

    const errors = [];
    const requiredChain = this.level.requiredChain || [];

    const requiredEntries = requiredChain
      .map((type) => this.nodes.find((entry) => entry.type === type))
      .filter(Boolean);

    if (requiredEntries.length !== requiredChain.length) {
      const missingTypes = requiredChain.filter((type) => !this.nodes.some((entry) => entry.type === type));
      errors.push(`Не хватает узлов: ${missingTypes.map((type) => getNodeDef(type)?.title || type).join(', ')}`);
    }

    requiredChain.forEach((type, index) => {
      const current = this.nodes.find((entry) => entry.type === type);
      if (!current) return;
      const nextType = requiredChain[index + 1];
      if (!nextType) return;

      const nextNode = this.nodes.find((entry) => entry.type === nextType);
      if (!nextNode) return;

      const currentDef = getNodeDef(current.type);
      const nextDef = getNodeDef(nextNode.type);
      const sharedPort = (currentDef.outputs || []).find((name) => (nextDef.inputs || []).includes(name));
      if (!sharedPort) {
        errors.push(`${currentDef.title} не может напрямую передать данные в ${nextDef.title}`);
        return;
      }

      const currentSlot = current.node.outputs.findIndex((slot) => slot.name === sharedPort);
      const nextSlot = nextNode.node.inputs.findIndex((slot) => slot.name === sharedPort);
      if (currentSlot < 0 || nextSlot < 0) {
        errors.push(`Связь ${currentDef.title} → ${nextDef.title} не может быть построена`);
        return;
      }

      const outputInfo = current.node.outputs?.[currentSlot];
      const linkIds = outputInfo?.links || [];
      const isLinked = linkIds.some((linkId) => {
        const link = this.graph?.links?.[linkId];
        return Boolean(link && link.target_id === nextNode.node.id && link.target_slot === nextSlot);
      });
      if (!isLinked) {
        errors.push(`Нужна связь: ${currentDef.title} → ${nextDef.title}`);
      }
    });

    const linkEntries = this.graph.links ? Object.values(this.graph.links) : [];
    linkEntries.forEach((link) => {
      const sourceNode = this.graph.getNodeById(link.origin_id);
      const targetNode = this.graph.getNodeById(link.target_id);
      if (!sourceNode || !targetNode) return;
      const sourceSlot = sourceNode.outputs?.[link.origin_slot];
      const targetSlot = targetNode.inputs?.[link.target_slot];
      if (!sourceSlot || !targetSlot) return;
      if (sourceSlot.type && targetSlot.type && sourceSlot.type !== targetSlot.type) {
        errors.push(`Неверное соединение: ${sourceNode.title} (${sourceSlot.name}) → ${targetNode.title} (${targetSlot.name})`);
      }
    });

    this.validationErrors = [...new Set(errors)].slice(0, 12);
    this.updateStatus();
    this.markNodes();
    this.onChange();
    return this.validationErrors;
  }

  markNodes() {
    this.nodes.forEach(({ node }) => {
      const hasError = this.validationErrors.some((message) => message.includes(node.title) || message.includes(node.properties?.type));
      node.color = hasError ? '#7f1d1d' : '#2f4c7c';
      node.bgcolor = hasError ? '#3a1010' : '#1d2533';
      node.setDirtyCanvas(true, true);
    });
  }

  updateStatus() {
    const logEl = document.getElementById('system-log');
    if (!logEl) return;

    const alarm = document.getElementById('alarm-light');
    if (this.validationErrors.length) {
      alarm?.classList.remove('ok');
      logEl.innerHTML = this.validationErrors
        .slice(0, 5)
        .map((message) => `<div class="editor-status-error">${message}</div>`)
        .join('');
    } else {
      alarm?.classList.add('ok');
      logEl.innerHTML = '<div class="editor-status-ok">Схема корректна. Соединения совпадают по типам.</div>';
    }
  }
}
