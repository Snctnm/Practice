export class RoverView {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.systems = [];
    this.animFrame = null;
    this.animProgress = 0;
    this.levelId = 1;
    this.tempGauge = null;
    this.tempValue = 25;
    this.wheelSpin = [0, 0, 0, 0, 0, 0];
    this.armAngle = 0;
    this.antennaAngle = 73;
    this.drillSpin = 0;
    this.isMoving = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
    this.draw();
  }

  setLevel(level) {
    this.levelId = level.id;
    this.systems = level.systems || [];
    if (level.hasTemperature) {
      this.tempValue = level.initialTemp || 25;
      this.showTempGauge();
    } else {
      this.hideTempGauge();
    }
    this.draw();
  }

  showTempGauge() {
    const viewport = this.canvas.parentElement;
    if (!viewport) return;
    let gauge = viewport.querySelector('.temp-gauge');
    if (!gauge) {
      gauge = document.createElement('div');
      gauge.className = 'temp-gauge';
      gauge.innerHTML = `
        <label>ТЕМПЕРАТУРА АККУМУЛЯТОРОВ</label>
        <div class="temp-track"><div class="temp-needle" id="temp-needle"></div></div>
        <div class="temp-zones"><span>-20°</span><span>0°</span><span>+40°</span><span>+60°</span></div>`;
      viewport.appendChild(gauge);
    }
    this.tempGauge = gauge;
    this.updateTempNeedle();
  }

  hideTempGauge() {
    const gauge = this.canvas.parentElement?.querySelector('.temp-gauge');
    if (gauge) gauge.remove();
    this.tempGauge = null;
  }

  updateTempNeedle() {
    const needle = document.getElementById('temp-needle');
    if (!needle) return;
    const pct = Math.max(0, Math.min(100, ((this.tempValue + 20) / 80) * 100));
    needle.style.left = pct + '%';
  }

  setTemp(value) {
    this.tempValue = value;
    this.updateTempNeedle();
    this.draw();
  }

  setSystems(systems) {
    this.systems = systems;
    this.renderSystemGrid();
    this.draw();
  }

  renderSystemGrid() {
    const grid = document.getElementById('system-grid');
    if (!grid) return;
    grid.innerHTML = this.systems.map((s) =>
      `<div class="system-cell ${s.state}" data-id="${s.id}">
        <span class="sys-icon">${s.icon}</span>
        <span class="sys-label">${s.label}</span>
      </div>`
    ).join('');
  }

  updateSystem(id, state) {
    const sys = this.systems.find((s) => s.id === id);
    if (sys) sys.state = state;
    const cell = document.querySelector(`.system-cell[data-id="${id}"]`);
    if (cell) {
      cell.className = `system-cell ${state}`;
    }
    this.draw();
  }

  draw() {
    const { ctx, canvas } = this;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    this.drawMarsSurface(w, h);
    this.drawRover(w / 2, h / 2, Math.min(w, h) * 0.35);
    this.drawLevelEffects(w, h);
  }

  drawMarsSurface(w, h) {
    const { ctx } = this;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#a84828');
    grad.addColorStop(1, '#7a3018');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(90,40,20,0.3)';
    for (let i = 0; i < 20; i++) {
      const x = (i * 137 + 50) % w;
      const y = (i * 89 + 30) % h;
      ctx.beginPath();
      ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(60,25,10,0.4)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.1 + i * 30, h * 0.7);
      ctx.bezierCurveTo(w * 0.3 + i * 20, h * 0.65, w * 0.6, h * 0.75, w * 0.9, h * 0.68);
      ctx.stroke();
    }
  }

  drawRover(cx, cy, size) {
    const { ctx } = this;
    const s = size / 100;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);

    // Wheels
    const wheelPositions = [
      [-38, -28], [-38, 0], [-38, 28],
      [38, -28], [38, 0], [38, 28],
    ];
    wheelPositions.forEach(([wx, wy], i) => {
      const broken = this.levelId === 1 && i === 3;
      this.drawWheel(wx, wy, this.wheelSpin[i], broken);
    });

    // Body
    ctx.fillStyle = '#c8b8a0';
    ctx.fillRect(-30, -22, 60, 44);
    ctx.strokeStyle = '#8a7a68';
    ctx.lineWidth = 2;
    ctx.strokeRect(-30, -22, 60, 44);

    // System grid on body
    const gridColors = this.systems.length >= 9
      ? this.systems.slice(0, 9).map((sys) => {
          if (sys.state === 'error') return '#e04040';
          if (sys.state === 'warn') return '#f0c040';
          if (sys.state === 'active') return '#4080e0';
          return '#3dba6e';
        })
      : Array(9).fill('#3dba6e');

    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const idx = row * 3 + col;
        ctx.fillStyle = gridColors[idx] || '#3dba6e';
        ctx.fillRect(-24 + col * 16, -16 + row * 12, 13, 10);
        ctx.strokeStyle = '#4a3828';
        ctx.lineWidth = 1;
        ctx.strokeRect(-24 + col * 16, -16 + row * 12, 13, 10);
      }
    }

    // Mast
    ctx.fillStyle = '#a09080';
    ctx.fillRect(-4, -32, 8, 12);

    // Camera head
    ctx.fillStyle = '#b0a090';
    ctx.fillRect(-8, -38, 16, 8);

    // Arm
    this.drawArm(30, -5);

    // Antenna (level 5)
    if (this.levelId === 5) {
      this.drawAntenna(-5, -42);
    }

    // RTG
    ctx.fillStyle = '#d4a050';
    ctx.fillRect(-28, 18, 12, 8);
    ctx.fillStyle = '#e06030';
    ctx.fillRect(-26, 16, 8, 4);

    ctx.restore();
  }

  drawWheel(x, y, angle, broken) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(x, y);
    if (!broken) {
      ctx.rotate(angle);
    }
    ctx.fillStyle = broken ? '#4a2828' : '#3a3a3a';
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = broken ? '#e04040' : '#2a2a2a';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (broken) {
      ctx.strokeStyle = '#e04040';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6, -6); ctx.lineTo(6, 6);
      ctx.moveTo(6, -6); ctx.lineTo(-6, 6);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#5a5a5a';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 8, Math.sin(a) * 8);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  drawArm(baseX, baseY) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(baseX, baseY);
    ctx.rotate(this.armAngle * Math.PI / 180);

    ctx.fillStyle = '#a0a090';
    ctx.fillRect(0, -3, 25, 6);
    ctx.fillRect(22, -2, 15, 4);

    if (this.levelId === 2) {
      const coverOpen = this.armAngle > 90;
      ctx.fillStyle = coverOpen ? '#80c080' : '#e04040';
      ctx.fillRect(35, -6, 8, 10);
    }

    if (this.levelId === 3) {
      ctx.fillStyle = '#8a8a80';
      ctx.beginPath();
      ctx.arc(40, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      if (this.drillSpin > 0) {
        ctx.save();
        ctx.translate(40, 0);
        ctx.rotate(this.drillSpin);
        ctx.strokeStyle = '#f0c040';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-4, 0); ctx.lineTo(4, 0);
        ctx.moveTo(0, -4); ctx.lineTo(0, 4);
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.restore();
  }

  drawAntenna(x, y) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((this.antennaAngle - 90) * Math.PI / 180);

    ctx.fillStyle = '#c0c0c0';
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const px = Math.cos(a) * 10;
      const py = Math.sin(a) * 10;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = this.antennaAngle < 10 ? '#3dba6e' : '#e04040';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (this.antennaAngle > 45) {
      ctx.strokeStyle = '#e04040';
      ctx.font = '6px monospace';
      ctx.fillStyle = '#e04040';
      ctx.fillText('!', -2, -14);
    }

    ctx.restore();
  }

  drawLevelEffects(w, h) {
    const { ctx } = this;
    if (this.levelId === 5 && this.antennaAngle > 45) {
      ctx.fillStyle = '#e04040';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('ANTENNA STALL', w - 120, 20);
      ctx.font = '9px monospace';
      ctx.fillText('NO SIGNAL', w - 100, 34);

      ctx.strokeStyle = 'rgba(224,64,64,0.5)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(w - 60, 50);
      ctx.lineTo(w - 20, 15);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (this.isMoving) {
      ctx.fillStyle = 'rgba(61,186,110,0.3)';
      ctx.fillRect(0, h - 30, w * this.animProgress, 6);
    }
  }

  async playAnimation(levelId, step) {
    switch (levelId) {
      case 1:
        if (step >= 2) {
          this.wheelSpin = this.wheelSpin.map((_, i) => i !== 3 ? 0.1 : 0);
          this.isMoving = true;
          this.startAnimLoop();
        }
        if (step >= 3) {
          this.systems = this.systems.map((s) =>
            s.id === 'wheels' ? { ...s, state: 'ok' } : s
          );
          this.renderSystemGrid();
        }
        break;
      case 2:
        if (step >= 1) { this.armAngle = 5; this.startAnimLoop(); }
        if (step >= 2) this.armAngle = 180;
        if (step >= 3) {
          this.systems = this.systems.map((s) =>
            s.id === 'cam' ? { ...s, state: 'ok' } : s.id === 'arm' ? { ...s, state: 'active' } : s
          );
          this.renderSystemGrid();
        }
        if (step >= 4) this.armAngle = 160;
        break;
      case 3:
        if (step >= 1) this.armAngle = 30;
        if (step >= 4) this.drillSpin = 0.3;
        if (step >= 5) {
          this.systems = this.systems.map((s) =>
            s.id === 'drill' || s.id === 'arm' ? { ...s, state: 'ok' } : s
          );
          this.renderSystemGrid();
        }
        if (step >= 5) this.drillSpin = 0.5;
        this.startAnimLoop();
        break;
      case 4:
        if (step >= 2) this.setTemp(45);
        if (step >= 3) this.setTemp(30);
        if (step >= 4) this.setTemp(25);
        if (step >= 4) {
          this.systems = this.systems.map((s) =>
            s.id === 'batt' || s.id === 'power' ? { ...s, state: 'ok' } : s
          );
          this.renderSystemGrid();
        }
        break;
      case 5:
        if (step >= 2) this.antennaAngle = 60;
        if (step >= 3) this.antennaAngle = 40;
        if (step >= 4) this.antennaAngle = 15;
        if (step >= 5) {
          this.antennaAngle = 5;
          this.systems = this.systems.map((s) =>
            s.id === 'comm' || s.id === 'hga' ? { ...s, state: 'ok' } : s
          );
          this.renderSystemGrid();
        }
        this.startAnimLoop();
        break;
    }
    this.draw();
  }

  startAnimLoop() {
    if (this.animFrame) return;
    const loop = () => {
      this.wheelSpin = this.wheelSpin.map((a, i) => (i !== 3 ? a + 0.08 : 0));
      this.drillSpin += 0.1;
      this.animProgress = Math.min(1, this.animProgress + 0.005);
      this.draw();
      this.animFrame = requestAnimationFrame(loop);
    };
    this.animFrame = requestAnimationFrame(loop);
  }

  stopAnimLoop() {
    if (this.animFrame) {
      cancelAnimationFrame(this.animFrame);
      this.animFrame = null;
    }
  }

  reset() {
    this.stopAnimLoop();
    this.animProgress = 0;
    this.isMoving = false;
    this.wheelSpin = [0, 0, 0, 0, 0, 0];
    this.armAngle = 0;
    this.antennaAngle = this.levelId === 5 ? 73 : 0;
    this.drillSpin = 0;
    this.draw();
  }
}
