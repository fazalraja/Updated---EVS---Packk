/* ==========================================================================
   EVS QUIZ ACTIVITY - GAME SOUNDS & physics CONFETTI ENGINE
   ========================================================================== */

// 1. Web Audio Synthesizer for Games
let gameAudioCtx = null;

function initGameAudio() {
  if (!gameAudioCtx) {
    gameAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

// Play high chime tap
function playSelect() {
  try {
    initGameAudio();
    if (!gameAudioCtx) return;
    
    const osc = gameAudioCtx.createOscillator();
    const gain = gameAudioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(gameAudioCtx.destination);
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(600, gameAudioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1000, gameAudioCtx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.12, gameAudioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, gameAudioCtx.currentTime + 0.05);
    
    osc.start();
    osc.stop(gameAudioCtx.currentTime + 0.06);
  } catch(e) {}
}

// Play ascending double chime (Correct Answer)
function playCorrectSound() {
  try {
    initGameAudio();
    if (!gameAudioCtx) return;
    
    // Play two rapid notes: G5 -> C6
    const notes = [783.99, 1046.50];
    notes.forEach((freq, index) => {
      const time = gameAudioCtx.currentTime + index * 0.07;
      
      const osc = gameAudioCtx.createOscillator();
      const gain = gameAudioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(gameAudioCtx.destination);
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);
      
      gain.gain.setValueAtTime(0.0, time);
      gain.gain.linearRampToValueAtTime(0.15, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, time + 0.18);
      
      osc.start(time);
      osc.stop(time + 0.2);
    });
  } catch(e) {}
}

// Play detuned comic buzzer (Incorrect Answer)
function playWrongSound() {
  try {
    initGameAudio();
    if (!gameAudioCtx) return;
    
    const osc = gameAudioCtx.createOscillator();
    const gain = gameAudioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(gameAudioCtx.destination);
    
    osc.type = "sawtooth";
    // Pitch sweeps downward into a detuned buzz
    osc.frequency.setValueAtTime(220, gameAudioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(140, gameAudioCtx.currentTime + 0.25);
    
    gain.gain.setValueAtTime(0.15, gameAudioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, gameAudioCtx.currentTime + 0.25);
    
    osc.start();
    osc.stop(gameAudioCtx.currentTime + 0.28);
  } catch(e) {}
}

// Play complete win fanfare (Major Chord Arpeggio)
function playWinFanfare() {
  try {
    initGameAudio();
    if (!gameAudioCtx) return;
    
    // Notes: C5 -> E5 -> G5 -> C6 -> E6 -> G6
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
    notes.forEach((freq, index) => {
      const time = gameAudioCtx.currentTime + index * 0.06;
      
      const osc = gameAudioCtx.createOscillator();
      const gain = gameAudioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(gameAudioCtx.destination);
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);
      
      gain.gain.setValueAtTime(0.0, time);
      gain.gain.linearRampToValueAtTime(0.12, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, time + 0.45);
      
      osc.start(time);
      osc.stop(time + 0.5);
    });
  } catch(e) {}
}


// ==========================================================================
// 2. HTML5 CANVAS PHYSICS CONFETTI CELEBRATION SYSTEM
// ==========================================================================
class ConfettiEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.colors = [
      "#ec4899", // pink
      "#fb8500", // orange
      "#ffb703", // yellow
      "#52b788", // green
      "#00b4d8", // teal
      "#a78bfa", // purple
      "#f43f5e"  // rose
    ];
    this.isActive = false;
    
    // Bind resize
    window.addEventListener("resize", () => this.resizeCanvas());
    this.resizeCanvas();
  }
  
  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  start() {
    this.isActive = true;
    this.particles = [];
    this.resizeCanvas();
    
    // Spawn 140 particles
    for (let i = 0; i < 140; i++) {
      this.particles.push(this.createParticle());
    }
    
    this.loop();
  }
  
  createParticle() {
    return {
      x: Math.random() * this.canvas.width,
      y: Math.random() * -this.canvas.height - 20,
      size: Math.random() * 8 + 6,
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      speedY: Math.random() * 4 + 3,
      speedX: Math.random() * 4 - 2,
      rotation: Math.random() * 360,
      spin: Math.random() * 6 - 3,
      shape: Math.random() > 0.5 ? "circle" : "rect"
    };
  }
  
  loop() {
    if (!this.isActive) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    let activeParticles = 0;
    
    this.particles.forEach(p => {
      // Physics apply
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.spin;
      
      // Wind oscillation
      p.speedX += Math.sin(p.y / 30) * 0.05;
      
      if (p.y < this.canvas.height) {
        activeParticles++;
        
        // Draw Particle
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.fillStyle = p.color;
        
        if (p.shape === "circle") {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          this.ctx.fill();
        } else {
          this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        }
        
        this.ctx.restore();
      } else {
        // Recycle to top if we still want continuous blast, or keep dead
        // For standard one-shot, let them die
      }
    });
    
    if (activeParticles > 0) {
      requestAnimationFrame(() => this.loop());
    } else {
      this.isActive = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
  
  stop() {
    this.isActive = false;
  }
}
