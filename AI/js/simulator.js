import { getNodeDef } from './nodes.js';

export class Simulator {
  constructor(level) {
    this.level = level;
  }

  validate(nodes, connections) {
    const errors = [];
    const warnings = [];

    if (nodes.length === 0) {
      return { valid: false, errors: ['Добавьте ноды на рабочее поле'], warnings, chain: [], brokenAt: -1 };
    }

    const nodeByType = {};
    nodes.forEach((n) => {
      if (!nodeByType[n.type]) nodeByType[n.type] = [];
      nodeByType[n.type].push(n);
    });

    const required = this.level.requiredChain;
    for (const type of required) {
      if (!nodeByType[type] || nodeByType[type].length === 0) {
        const def = getNodeDef(type);
        errors.push(`Отсутствует обязательный нод: «${def?.title || type}»`);
      }
    }

    const chain = this.findChain(nodes, connections, required);
    if (chain.length < required.length) {
      const missing = required.filter((t) => !chain.includes(t));
      missing.forEach((type) => {
        const def = getNodeDef(type);
        if (!errors.some((e) => e.includes(def?.title))) {
          errors.push(`Нод «${def?.title || type}» не подключён к цепочке`);
        }
      });
    }

    if (this.level.parallelGroups) {
      for (const group of this.level.parallelGroups) {
        const present = group.filter((t) => nodeByType[t]);
        if (present.length > 0 && present.length < group.length) {
          const missing = group.filter((t) => !nodeByType[t]);
          missing.forEach((type) => {
            const def = getNodeDef(type);
            warnings.push(`Рекомендуется добавить параллельный нод: «${def?.title || type}»`);
          });
        }
      }
    }

    const brokenIdx = chain.indexOf(this.level.brokenNode);
    const valid = errors.length === 0 && chain.length === required.length;

    return { valid, errors, warnings, chain, brokenAt: brokenIdx };
  }

  findChain(nodes, connections, required) {
    const typeToNode = {};
    nodes.forEach((n) => { if (!typeToNode[n.type]) typeToNode[n.type] = n; });

    const connMap = {};
    connections.forEach((c) => {
      const from = nodes.find((n) => n.id === c.fromNode);
      const to = nodes.find((n) => n.id === c.toNode);
      if (from && to) {
        if (!connMap[from.type]) connMap[from.type] = [];
        connMap[from.type].push(to.type);
      }
    });

    const chain = [];
    const visited = new Set();

    function dfs(type) {
      if (visited.has(type)) return;
      visited.add(type);
      if (required.includes(type)) chain.push(type);
      const next = connMap[type] || [];
      for (const n of next) dfs(n);
    }

    const startType = required[0];
    if (typeToNode[startType]) dfs(startType);

    return required.filter((t) => chain.includes(t));
  }

  getBrokenConnectionIndices(nodes, connections, chain) {
    const broken = new Set();
    if (chain.length === 0) return broken;

    const brokenType = this.level.brokenNode;
    const brokenIdx = chain.indexOf(brokenType);
    if (brokenIdx < 0) return broken;

    const typeToId = {};
    nodes.forEach((n) => { if (!typeToId[n.type]) typeToId[n.type] = n.id; });

    connections.forEach((c, idx) => {
      const from = nodes.find((n) => n.id === c.fromNode);
      const to = nodes.find((n) => n.id === c.toNode);
      if (!from || !to) return;

      const fromIdx = chain.indexOf(from.type);
      const toIdx = chain.indexOf(to.type);
      if (fromIdx >= brokenIdx && toIdx > fromIdx) {
        broken.add(idx);
      }
    });

    return broken;
  }

  async runSimulation(nodes, connections, callbacks) {
    const { onStep, onNodeActive, onComplete, onError } = callbacks;
    const result = this.validate(nodes, connections);

    if (!result.valid) {
      onError?.(result.errors, result.warnings);
      return result;
    }

    const steps = this.level.animationSteps || [];
    const chain = result.chain;

    for (let i = 0; i < chain.length; i++) {
      const type = chain[i];
      onNodeActive?.(type, i);
      const stepText = steps[i] || `Обработка: ${getNodeDef(type)?.title || type}...`;
      await onStep?.(stepText, i / chain.length);
      await delay(800);
    }

    for (let i = chain.length; i < steps.length; i++) {
      await onStep?.(steps[i], i / steps.length);
      await delay(600);
    }

    onComplete?.();
    return { ...result, success: true };
  }
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
