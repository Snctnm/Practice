import { getNodeDef, createNodeId } from './nodes.js';

export class NodeEditor {
  constructor(canvasEl, svgEl, paletteEl, onChange) {
    this.canvas = canvasEl;
    this.svg = svgEl;
    this.palette = paletteEl;
    this.onChange = onChange || (() => {});

    this.nodes = [];
    this.connections = [];
    this.dragState = null;
    this.connectState = null;
    this.tempLine = null;
    this.selectedNode = null;
    this.paletteTypes = [];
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
    this.canvas.addEventListener('dragover', (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
    this.canvas.addEventListener('drop', (e) => this.onCanvasDrop(e));

    this.canvas.addEventListener('mousedown', (e) => this.onCanvasMouseDown(e));
    document.addEventListener('mousemove', (e) => this.onMouseMove(e));
    document.addEventListener('mouseup', (e) => this.onMouseUp(e));

    this.svg.addEventListener('contextmenu', (e) => e.preventDefault());
    this.svg.addEventListener('mousedown', (e) => this.onConnectionClick(e));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (this.selectedNode) {
          this.removeNode(this.selectedNode);
          this.selectedNode = null;
        }
      }
    });
  }

  onCanvasDrop(e) {
    e.preventDefault();
    const type = e.dataTransfer.getData('text/plain');
    if (!type || !getNodeDef(type)) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - 65;
    const y = e.clientY - rect.top - 30;
    this.addNode(type, x, y);
  }

  addNode(type, x, y) {
    const id = createNodeId();
    const node = { id, type, x: Math.max(0, x), y: Math.max(0, y) };
    this.nodes.push(node);
    this.renderNode(node);
    this.onChange();
    return node;
  }

  renderNode(node) {
    const def = getNodeDef(node.type);
    if (!def) return;

    let el = this.canvas.querySelector(`[data-id="${node.id}"]`);
    if (!el) {
      el = document.createElement('div');
      el.className = 'canvas-node';
      el.dataset.id = node.id;
      this.canvas.appendChild(el);
    }

    el.style.left = node.x + 'px';
    el.style.top = node.y + 'px';
    if (node.error) el.classList.add('error');
    else el.classList.remove('error');
    if (node.ok) el.classList.add('ok');
    else el.classList.remove('ok');
    if (node.running) el.classList.add('running');
    else el.classList.remove('running');

    const inputPorts = def.inputs.map((p) =>
      `<div class="port input" data-port="${p}" data-dir="in" title="${p}">
        <span class="port-label">${p}</span>
      </div>`
    ).join('');

    const outputPorts = def.outputs.map((p) =>
      `<div class="port output" data-port="${p}" data-dir="out" title="${p}">
        <span class="port-label">${p}</span>
      </div>`
    ).join('');

    el.innerHTML = `
      <div class="node-header">
        <span class="n-icon">${def.icon}</span>
        <span class="n-title">${def.title}</span>
        <button class="node-delete" title="Удалить">×</button>
      </div>
      <div class="node-ports">
        <div class="port-group inputs">${inputPorts}</div>
        <div class="port-group outputs">${outputPorts}</div>
      </div>`;

    el.querySelector('.node-delete').addEventListener('click', (e) => {
      e.stopPropagation();
      this.removeNode(node.id);
    });

    el.querySelectorAll('.port').forEach((port) => {
      port.addEventListener('mousedown', (e) => this.onPortMouseDown(e, node));
    });
  }

  onCanvasMouseDown(e) {
    const nodeEl = e.target.closest('.canvas-node');
    if (!nodeEl || e.target.closest('.port') || e.target.closest('.node-delete')) return;

    const id = nodeEl.dataset.id;
    const node = this.nodes.find((n) => n.id === id);
    if (!node) return;

    this.selectedNode = id;
    this.canvas.querySelectorAll('.canvas-node').forEach((el) => el.classList.remove('selected'));
    nodeEl.classList.add('selected');

    const rect = this.canvas.getBoundingClientRect();
    this.dragState = {
      nodeId: id,
      offsetX: e.clientX - rect.left - node.x,
      offsetY: e.clientY - rect.top - node.y,
    };
    e.preventDefault();
  }

  onPortMouseDown(e, node) {
    e.stopPropagation();
    const portEl = e.target.closest('.port');
    const dir = portEl.dataset.dir;
    const port = portEl.dataset.port;

    if (dir === 'out') {
      const rect = this.canvas.getBoundingClientRect();
      const nodeEl = this.canvas.querySelector(`[data-id="${node.id}"]`);
      const portRect = portEl.getBoundingClientRect();
      this.connectState = {
        fromNode: node.id,
        fromPort: port,
        startX: portRect.left + portRect.width / 2 - rect.left,
        startY: portRect.top + portRect.height / 2 - rect.top,
      };
      this.tempLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      this.tempLine.classList.add('temp-connecting-line');
      this.svg.appendChild(this.tempLine);
    }
    e.preventDefault();
  }

  onMouseMove(e) {
    if (this.dragState) {
      const rect = this.canvas.getBoundingClientRect();
      const node = this.nodes.find((n) => n.id === this.dragState.nodeId);
      if (node) {
        node.x = Math.max(0, e.clientX - rect.left - this.dragState.offsetX);
        node.y = Math.max(0, e.clientY - rect.top - this.dragState.offsetY);
        const el = this.canvas.querySelector(`[data-id="${node.id}"]`);
        if (el) {
          el.style.left = node.x + 'px';
          el.style.top = node.y + 'px';
        }
        this.renderConnections();
      }
    }

    if (this.connectState && this.tempLine) {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const d = this.bezierPath(this.connectState.startX, this.connectState.startY, x, y);
      this.tempLine.setAttribute('d', d);

      this.canvas.querySelectorAll('.port.input').forEach((p) => p.classList.remove('highlight'));
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const inputPort = target?.closest?.('.port.input');
      if (inputPort) inputPort.classList.add('highlight');
    }
  }

  onMouseUp(e) {
    if (this.dragState) {
      this.dragState = null;
      this.onChange();
    }

    if (this.connectState) {
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const inputPort = target?.closest?.('.port.input');
      if (inputPort) {
        const toNodeEl = inputPort.closest('.canvas-node');
        const toNode = toNodeEl?.dataset?.id;
        const toPort = inputPort.dataset.port;
        if (toNode && toNode !== this.connectState.fromNode) {
          this.addConnection(this.connectState.fromNode, this.connectState.fromPort, toNode, toPort);
        }
      }
      if (this.tempLine) {
        this.tempLine.remove();
        this.tempLine = null;
      }
      this.canvas.querySelectorAll('.port').forEach((p) => p.classList.remove('highlight'));
      this.connectState = null;
    }
  }

  addConnection(fromNode, fromPort, toNode, toPort) {
    this.connections = this.connections.filter(
      (c) => !(c.toNode === toNode && c.toPort === toPort)
    );
    const exists = this.connections.some(
      (c) => c.fromNode === fromNode && c.fromPort === fromPort && c.toNode === toNode && c.toPort === toPort
    );
    if (!exists) {
      this.connections.push({ fromNode, fromPort, toNode, toPort });
      this.renderConnections();
      this.onChange();
    }
  }

  onConnectionClick(e) {
    if (e.button !== 2) return;
    const line = e.target.closest('.connection-line');
    if (!line) return;
    const idx = parseInt(line.dataset.idx, 10);
    if (!isNaN(idx)) {
      this.connections.splice(idx, 1);
      this.renderConnections();
      this.onChange();
    }
  }

  bezierPath(x1, y1, x2, y2) {
    const cx = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
  }

  getPortPosition(nodeId, port, dir) {
    const nodeEl = this.canvas.querySelector(`[data-id="${nodeId}"]`);
    if (!nodeEl) return null;
    const portEl = nodeEl.querySelector(`.port[data-port="${port}"][data-dir="${dir}"]`);
    if (!portEl) return null;
    const canvasRect = this.canvas.getBoundingClientRect();
    const portRect = portEl.getBoundingClientRect();
    return {
      x: portRect.left + portRect.width / 2 - canvasRect.left,
      y: portRect.top + portRect.height / 2 - canvasRect.top,
    };
  }

  renderConnections(markBroken = null, markActive = null) {
    const existing = this.svg.querySelectorAll('.connection-line, .temp-connecting-line');
    existing.forEach((el) => {
      if (el !== this.tempLine) el.remove();
    });

    this.connections.forEach((conn, idx) => {
      const from = this.getPortPosition(conn.fromNode, conn.fromPort, 'out');
      const to = this.getPortPosition(conn.toNode, conn.toPort, 'in');
      if (!from || !to) return;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.classList.add('connection-line');
      path.dataset.idx = idx;
      path.setAttribute('d', this.bezierPath(from.x, from.y, to.x, to.y));
      path.style.pointerEvents = 'stroke';

      if (markBroken && markBroken.has(idx)) path.classList.add('broken');
      if (markActive && markActive.has(idx)) path.classList.add('active');

      this.svg.appendChild(path);
    });
  }

  removeNode(id) {
    this.nodes = this.nodes.filter((n) => n.id !== id);
    this.connections = this.connections.filter((c) => c.fromNode !== id && c.toNode !== id);
    const el = this.canvas.querySelector(`[data-id="${id}"]`);
    if (el) el.remove();
    this.renderConnections();
    this.onChange();
  }

  clear() {
    this.nodes = [];
    this.connections = [];
    this.selectedNode = null;
    this.canvas.innerHTML = '';
    this.svg.innerHTML = '';
    this.onChange();
  }

  getState() {
    return { nodes: [...this.nodes], connections: [...this.connections] };
  }

  setNodeStates(states) {
    this.nodes.forEach((n) => {
      n.error = states.errors?.has(n.type);
      n.ok = states.ok?.has(n.type);
      n.running = states.running?.has(n.type);
      this.renderNode(n);
    });
  }

  placeInitialNodes(types, startX = 40, startY = 40, gapX = 160, gapY = 90) {
    types.forEach((type, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      this.addNode(type, startX + col * gapX, startY + row * gapY);
    });
  }
}
