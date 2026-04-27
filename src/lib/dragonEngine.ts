import { prepareWithSegments, layoutWithLines } from '@chenglou/pretext'

// ─── Config (mutated by UI panel) ───────────────────────────

export const cfg = {
  dragonSegments: 30,
  dragonScale: 1.0,
  dragonSpeed: 0.12,
  pushForce: 0.2,
  iceDragon: true,
  springStrength: 0.03,
  damping: 0.95,
  burnGravity: 0.05,
  frostDensity: 0.15,
  globalGlow: 0,
  fireTimer: 0,
  isBreathingFire: false,
  fireRadius: 120,
  fireForce: 25,
  screenShake: true,
  showEmbers: true,
  showParticles: true,
  showRunes: true,
  showCursor: true,
  textOpacity: 1.0,
  showEnemies: true,
  enemyCount: 8,
  enemySpeed: 0.6,
  // Ice dragon fields
  freezeRadius: 100,
  freezeForce: 20,
  freezeDuration: 5.5,
  auroraIntensity: 0.04,
}

const PRESETS: Record<string, Partial<typeof cfg>> = {
  Default: {},
  Gentle: { dragonSpeed: 0.10, pushForce: 5, fireForce: 10, fireRadius: 60, screenShake: false, burnGravity: 0.2, springStrength: 0.03 },
  Chaos: { pushForce: 25, fireForce: 50, fireRadius: 200, burnGravity: 2.5, springStrength: 0.005, damping: 0.96, screenShake: true },
  Zen: { showParticles: false, showEmbers: false, screenShake: false, showRunes: false, pushForce: 4, fireForce: 8, springStrength: 0.04, burnGravity: 0 },
  Tiny: { dragonSegments: 20, dragonScale: 0.6, fireRadius: 50, pushForce: 6 },
  Leviathan: { dragonSegments: 80, dragonScale: 2.0, dragonSpeed: 0.08, pushForce: 20, fireRadius: 180 },
  Ice: {
    dragonSpeed: 0.12, dragonScale: 1.3, dragonSegments: 70,
    pushForce: 3, springStrength: 0.02, damping: 0.95,
    burnGravity: -0.3, fireRadius: 90, fireForce: 15,
    screenShake: true, showEmbers: true, showParticles: true,
    showRunes: true, showCursor: true, textOpacity: 1.0,
    showEnemies: true, enemyCount: 8, enemySpeed: 0.5,
    iceDragon: true, freezeRadius: 100, freezeForce: 20,
    freezeDuration: 5.5, auroraIntensity: 0.04, frostDensity: 0.6,
  },
}
const DEFAULT_CFG = { ...cfg }

function applyPreset(name: string) {
  const wasIce = cfg.iceDragon
  Object.assign(cfg, DEFAULT_CFG, PRESETS[name] || {})
  if (cfg.iceDragon && !wasIce) {
    for (let i = 0; i < letterCount; i++) lBurnTimer[i] = 0
    emberCount = 0; particleCount = 0
  } else if (!cfg.iceDragon && wasIce) {
    for (let i = 0; i < letterCount; i++) lIceTimer[i] = 0
    frostCount = 0; shardCount = 0
  }
  rebuildDragon()
  syncUI()
}

// ─── Canvas (cap DPR to limit memory) ───────────────────────

let canvas: HTMLCanvasElement;let ctx: CanvasRenderingContext2D;
const dpr = Math.min(window.devicePixelRatio || 1, 2)
const NAV_H = 44
let W = innerWidth, H = innerHeight - NAV_H

let initialized = false
function resize() {
  W = innerWidth; H = innerHeight - NAV_H
  canvas.width = W * dpr; canvas.height = H * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  rebuildIceBg()
  if (initialized) { layoutAllText(); buildTunnel() }
}

let iceBg: string | CanvasGradient = '#060a14'

function rebuildIceBg() {
  const grd = ctx.createLinearGradient(0, 0, 0, H)
  grd.addColorStop(0, '#0a1a2a'); grd.addColorStop(1, '#060a14')
  iceBg = grd
}

const mouse = { x: W / 2, y: H / 2 }

let shakeIntensity = 0, shakeX = 0, shakeY = 0
function triggerShake(intensity: number) {
  if (!cfg.screenShake) return
  shakeIntensity = Math.max(shakeIntensity, Math.min(intensity, 8))
}
function updateShake() {
  if (shakeIntensity > 0.1) {
    shakeX = (Math.random() - 0.5) * shakeIntensity
    shakeY = (Math.random() - 0.5) * shakeIntensity
    shakeIntensity *= 0.85
  } else { shakeX = 0; shakeY = 0; shakeIntensity = 0 }
}

const MAX_LETTERS = 300
let letterCount = 0

const lHomeX = new Float32Array(MAX_LETTERS)
const lHomeY = new Float32Array(MAX_LETTERS)
const lX = new Float32Array(MAX_LETTERS)
const lY = new Float32Array(MAX_LETTERS)
const lVx = new Float32Array(MAX_LETTERS)
const lVy = new Float32Array(MAX_LETTERS)
const lAngle = new Float32Array(MAX_LETTERS)
const lAngVel = new Float32Array(MAX_LETTERS)
const lCharW = new Float32Array(MAX_LETTERS)
const lBaseAlpha = new Float32Array(MAX_LETTERS)
const lFontSize = new Float32Array(MAX_LETTERS)
const lBurnTimer = new Float32Array(MAX_LETTERS)
const lScaleMul = new Float32Array(MAX_LETTERS)
const lGravity = new Float32Array(MAX_LETTERS)
const lIceTimer = new Float32Array(MAX_LETTERS)
const lCrackCount = new Float32Array(MAX_LETTERS)
const lHighlightTimer = new Float32Array(MAX_LETTERS)

const lChar: string[] = []
const lFont: string[] = []
const lColor: string[] = []

const MAX_EMBERS = 60
let emberCount = 0
const emX = new Float32Array(MAX_EMBERS)
const emY = new Float32Array(MAX_EMBERS)
const emVx = new Float32Array(MAX_EMBERS)
const emVy = new Float32Array(MAX_EMBERS)
const emLife = new Float32Array(MAX_EMBERS)
const emSize = new Float32Array(MAX_EMBERS)
const emChar: string[] = new Array(MAX_EMBERS)
const emColor: string[] = new Array(MAX_EMBERS)
const emberChars = ['·', '•', '∘', '˚']
const emberColors = ['#ff6600', '#ffaa00', '#ff4400']

function spawnEmber(x: number, y: number, angle?: number, speedMul: number = 1) {
  if (!cfg.showEmbers || emberCount >= MAX_EMBERS) return
  const i = emberCount++
  const a = angle ?? Math.random() * Math.PI * 2
  emX[i] = x; emY[i] = y
  emVx[i] = Math.cos(a) * (1 + Math.random() * 3) * speedMul
  emVy[i] = Math.sin(a) * (1 + Math.random() * 3) * speedMul - (speedMul > 1 ? 0 : 2)
  emLife[i] = (0.3 + Math.random() * 0.6) * (speedMul > 1 ? 1.5 : 1)
  emSize[i] = (4 + Math.random() * 7) * (speedMul > 1 ? 1.2 : 1)
  emChar[i] = emberChars[Math.random() * 4 | 0]
  emColor[i] = emberColors[Math.random() * 3 | 0]
}

const MAX_FROST = 40
let frostCount = 0
const fX = new Float32Array(MAX_FROST), fY = new Float32Array(MAX_FROST)
const fVx = new Float32Array(MAX_FROST), fVy = new Float32Array(MAX_FROST)
const fLife = new Float32Array(MAX_FROST), fSize = new Float32Array(MAX_FROST)
const fChar: string[] = new Array(MAX_FROST), fColor: string[] = new Array(MAX_FROST)
const frostChars = ['❄', '✧', '◇', '⁕', '·', '∘', '˚']
const frostColors = ['#aed6f1', '#d4e6f1', '#ebf5fb', '#00d4aa']

function spawnFrost(x: number, y: number) {
  if (!cfg.showEmbers || frostCount >= MAX_FROST) return
  const i = frostCount++
  fX[i] = x + (Math.random() - 0.5) * 12; fY[i] = y + (Math.random() - 0.5) * 8
  fVx[i] = (Math.random() - 0.5) * 0.5; fVy[i] = -0.3 - Math.random() * 1.2
  fLife[i] = 0.4 + Math.random() * 0.8
  fSize[i] = 3 + Math.random() * 6
  fChar[i] = frostChars[Math.random() * frostChars.length | 0]
  fColor[i] = frostColors[Math.random() * frostColors.length | 0]
}

const MAX_PARTICLES = 150
let particleCount = 0
const pX = new Float32Array(MAX_PARTICLES)
const pY = new Float32Array(MAX_PARTICLES)
const pVx = new Float32Array(MAX_PARTICLES)
const pVy = new Float32Array(MAX_PARTICLES)
const pLife = new Float32Array(MAX_PARTICLES)
const pMaxLife = new Float32Array(MAX_PARTICLES)
const pSize = new Float32Array(MAX_PARTICLES)
const pChar: string[] = new Array(MAX_PARTICLES)
const fireChars = '*✦✧⁕❋✺◌•∘˚⋆·'.split('')

const MAX_SHARDS = 80
let shardCount = 0
const shX = new Float32Array(MAX_SHARDS), shY = new Float32Array(MAX_SHARDS)
const shVx = new Float32Array(MAX_SHARDS), shVy = new Float32Array(MAX_SHARDS)
const shLife = new Float32Array(MAX_SHARDS), shMaxLife = new Float32Array(MAX_SHARDS)
const shSize = new Float32Array(MAX_SHARDS)
const shChar: string[] = new Array(MAX_SHARDS)
const shardChars = '◆◇▸▹❯❥'.split('')

function spawnIceShard(x: number, y: number) {
  if (shardCount >= MAX_SHARDS) return
  const i = shardCount++
  const a = Math.random() * Math.PI * 2, spd = 3 + Math.random() * 5
  shX[i] = x; shY[i] = y
  shVx[i] = Math.cos(a) * spd; shVy[i] = Math.sin(a) * spd - 2
  shLife[i] = 1; shMaxLife[i] = 0.4 + Math.random() * 0.5
  shSize[i] = 5 + Math.random() * 10
  shChar[i] = shardChars[Math.random() * shardChars.length | 0]
}

type TextEntry = {
  text: string; font: string; fontSize: number; color: string; alpha: number
  yOffset: number; maxWidth: number; lineHeight: number
  style: 'heading' | 'body' | 'quote' | 'cjk' | 'code' | 'huge'
  column: 'left' | 'right' | 'center'
}

const textEntries: TextEntry[] = [
  { text: 'ANIKET BHATTI', font: '"Courier New", monospace', fontSize: 100, color: '#00ccff', alpha: 0.12, yOffset: -20, maxWidth: 1200, lineHeight: 110, style: 'huge', column: 'center' },
  { text: 'ENCRYPTION ACTIVE · SYSTEM AUDIT IN PROGRESS · VULNERABILITY SCANNING', font: '"Courier New", monospace', fontSize: 14, color: '#00ccff', alpha: 0.08, yOffset: 680, maxWidth: 800, lineHeight: 22, style: 'quote', column: 'center' },
]

let glitchOffset = 1000; // Start off-screen
let isGlitching = false;

// Attackers System
const MAX_ATTACKERS = 3;
let attackerCount = 0;
const atX = new Float32Array(MAX_ATTACKERS), atY = new Float32Array(MAX_ATTACKERS);
const atVx = new Float32Array(MAX_ATTACKERS), atVy = new Float32Array(MAX_ATTACKERS);
const atLife = new Float32Array(MAX_ATTACKERS);
const atWebbed = new Uint8Array(MAX_ATTACKERS);
const atNearestSeg = new Int32Array(MAX_ATTACKERS);
const atChar: string[] = new Array(MAX_ATTACKERS);
const attackerChars = ['XSS', 'CSRF', 'CORS', 'SQLi', 'IDOR', 'RCE', 'LFI', 'SSRF', 'Bypass'];

// Company Defense System (Removed)
const AT_LURE_X = () => W / 2;
const AT_LURE_Y = () => H / 2;

function spawnAttacker() {
  if (attackerCount >= MAX_ATTACKERS) return;
  const i = attackerCount++;
  const side = Math.random() * 4 | 0;
  if (side === 0) { atX[i] = -20; atY[i] = Math.random() * H; }
  else if (side === 1) { atX[i] = W + 20; atY[i] = Math.random() * H; }
  else if (side === 2) { atX[i] = Math.random() * W; atY[i] = -20; }
  else { atX[i] = Math.random() * W; atY[i] = H + 20; }
  
  // Aim towards the center
  const dx = AT_LURE_X() - atX[i], dy = AT_LURE_Y() - atY[i];
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const spd = 0.8 + Math.random() * 0.7;
  atVx[i] = (dx / len) * spd;
  atVy[i] = (dy / len) * spd;

  atLife[i] = 1;
  atWebbed[i] = 0;
  atNearestSeg[i] = 0;
  atChar[i] = attackerChars[Math.random() * attackerChars.length | 0];
}

function updateAttackers(dt: number) {
  if (Math.random() < 0.006) spawnAttacker();

  for (let i = attackerCount - 1; i >= 0; i--) {
    // Add "flapping" oscillation
    atX[i] += atVx[i]; 
    atY[i] += atVy[i] + Math.sin(Date.now() * 0.01 + i) * 2;
    
    // Omni-Directional Defense: Every segment can web nearby threats
    let minDist = 1000000;
    let nearest = -1;
    for (let s = 0; s < chainN; s++) {
      const dx = atX[i] - chX[s], dy = atY[i] - chY[s];
      const d2 = dx * dx + dy * dy;
      if (d2 < minDist) { minDist = d2; nearest = s; }
    }
    const dist = Math.sqrt(minDist);
    if (dist < 350) { // Web threats nearby
      atWebbed[i] = 1;
      atNearestSeg[i] = nearest;
      
      // Pull towards the NEAREST segment (to wrap around it) or the head
      const targetSeg = (dist < 150) ? nearest : 0; 
      const hdx = chX[targetSeg] - atX[i], hdy = chY[targetSeg] - atY[i];
      const hlen = Math.sqrt(hdx * hdx + hdy * hdy) || 1;
      
      // Aggressive Pull
      atVx[i] += (hdx / hlen) * 4.5;
      atVy[i] += (hdy / hlen) * 4.5;
      
      // Snapping speed
      const vlen = Math.sqrt(atVx[i] * atVx[i] + atVy[i] * atVy[i]);
      if (vlen > 20) { atVx[i] *= 20 / vlen; atVy[i] *= 20 / vlen; }
    } else {
      atWebbed[i] = 0;
    }

    // Check if eaten by dragon body (Turn entire dragon into a firewall)
    let isEaten = false;
    for (let s = 0; s < chainN; s++) {
      const sdx = atX[i] - chX[s], sdy = atY[i] - chY[s];
      const sdist = Math.sqrt(sdx * sdx + sdy * sdy);
      // Head has larger range, body segments have smaller but lethal range
      const eatRadius = (s === 0) ? (atWebbed[i] ? 90 : 50) : 35;
      if (sdist < eatRadius) {
        isEaten = true;
        // Explode at the segment that hit it
        for (let j = 0; j < 15; j++) spawnEmber(chX[s], chY[s], Math.random() * PI2, 3);
        break;
      }
    }

    if (isEaten) {
      // EATEN!
      attackerCount--;
      atX[i] = atX[attackerCount]; atY[i] = atY[attackerCount];
      atVx[i] = atVx[attackerCount]; atVy[i] = atVy[attackerCount];
      atChar[i] = atChar[attackerCount];
      atWebbed[i] = atWebbed[attackerCount];
      atNearestSeg[i] = atNearestSeg[attackerCount];
      
      // Trigger Glitch Pulse
      glitchOffset = 0;
      triggerShake(4);
      continue;
    }



    // Bounds check
    if (atX[i] < -50 || atX[i] > W + 50 || atY[i] < -50 || atY[i] > H + 50) {
      attackerCount--;
      atX[i] = atX[attackerCount]; atY[i] = atY[attackerCount];
      atVx[i] = atVx[attackerCount]; atVy[i] = atVy[attackerCount];
      atChar[i] = atChar[attackerCount];
    }
  }
}

function drawAttackers() {


  ctx.textAlign = 'center';
  for (let i = 0; i < attackerCount; i++) {
    // Draw Web/Tether
    if (atWebbed[i]) {
      const seg = atNearestSeg[i];
      ctx.beginPath();
      ctx.moveTo(atX[i], atY[i]);
      ctx.lineTo(chX[seg], chY[seg]);
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 5]);
      ctx.lineDashOffset = -Date.now() * 0.05;
      ctx.stroke();
      ctx.setLineDash([]);
      // Small pulse at the attachment point
      ctx.fillStyle = '#00ffff';
      ctx.fillRect(chX[seg] - 2, chY[seg] - 2, 4, 4);
    }

    ctx.font = 'bold 18px "Courier New", monospace';
    ctx.fillStyle = '#ff4400';
    ctx.globalAlpha = 1.0;
    // Glow for bird
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff4400';
    ctx.fillText(atChar[i], atX[i], atY[i]);
    ctx.shadowBlur = 0;
  }
}

function layoutAllText() {
  letterCount = 0
  lChar.length = 0; lFont.length = 0; lColor.length = 0

  const mx = Math.max(50, W * 0.06), my = Math.max(60, H * 0.06)
  const cw = W - mx * 2
  const twoCol = cw > 700
  const col2X = twoCol ? mx + cw * 0.56 : mx

  for (const entry of textEntries) {
    const fontStr = `${entry.fontSize}px ${entry.font}`
    let baseX: number, maxW: number
    if (entry.column === 'right') { baseX = twoCol ? col2X : mx; maxW = Math.min(entry.maxWidth, twoCol ? cw * 0.4 : cw) }
    else if (entry.column === 'center') { maxW = Math.min(entry.maxWidth, cw); baseX = mx + (cw - maxW) / 2 }
    else { baseX = mx; maxW = Math.min(entry.maxWidth, twoCol ? cw * 0.5 : cw) }
    const baseY = my + entry.yOffset

    try {
      const prepared = prepareWithSegments(entry.text, fontStr, entry.style === 'code' ? { whiteSpace: 'pre-wrap' } : undefined)
      const { lines } = layoutWithLines(prepared, maxW, entry.lineHeight)
      for (let li = 0; li < lines.length; li++) {
        let xc = baseX
        const y = baseY + li * entry.lineHeight
        ctx.font = fontStr
        for (const char of lines[li].text) {
          if (char === '\n' || letterCount >= MAX_LETTERS) continue
          const cw2 = ctx.measureText(char).width
          const i = letterCount++
          lHomeX[i] = xc + cw2 / 2; lHomeY[i] = y + entry.lineHeight / 2
          lX[i] = lHomeX[i]; lY[i] = lHomeY[i]
          lVx[i] = 0; lVy[i] = 0; lAngle[i] = 0; lAngVel[i] = 0
          lCharW[i] = cw2; lBaseAlpha[i] = entry.alpha
          lFontSize[i] = entry.fontSize; lBurnTimer[i] = 0
          lScaleMul[i] = 1; lGravity[i] = 0; lIceTimer[i] = 0; lCrackCount[i] = 0
          lChar[i] = char; lFont[i] = fontStr; lColor[i] = entry.color
          xc += cw2
        }
      }
    } catch { /* skip */ }
  }
}

const SEG_SPACING = 10
let chainN = 0
let chX = new Float32Array(80), chY = new Float32Array(80)
let chPx = new Float32Array(80), chPy = new Float32Array(80)

function rebuildDragon() {
  chainN = cfg.dragonSegments
  if (chX.length < chainN) {
    chX = new Float32Array(chainN); chY = new Float32Array(chainN)
    chPx = new Float32Array(chainN); chPy = new Float32Array(chainN)
  }
  for (let i = 0; i < chainN; i++) {
    chX[i] = W / 2; chY[i] = H / 2 + i * SEG_SPACING
    chPx[i] = chX[i]; chPy[i] = chY[i]
  }
}
rebuildDragon()

const PI2 = Math.PI * 2
const dragonChars = '01011001011001011010011011001101101010101011010101'.split('')
const iceDragonChars = '0xAF 0xBD 0xCE 0x12 0x34 0x56 0x78 0x90 0xAB 0xCD 0xEF'.split('')

function segScale(i: number): number {
  if (i < 3) return (2.5 - i * 0.15) * cfg.dragonScale
  const t = (i - 3) / (chainN - 3)
  return (2.0 * (1 - t * t) + 0.2) * cfg.dragonScale
}

function updateChain(dt: number) {
  for (let i = 0; i < chainN; i++) { chPx[i] = chX[i]; chPy[i] = chY[i] }
  chX[0] += (mouse.x - chX[0]) * cfg.dragonSpeed
  chY[0] += (mouse.y - chY[0]) * cfg.dragonSpeed
  for (let i = 1; i < chainN; i++) {
    const dx = chX[i] - chX[i - 1], dy = chY[i] - chY[i - 1]
    const d = Math.sqrt(dx * dx + dy * dy)
    if (d > SEG_SPACING) { const r = SEG_SPACING / d; chX[i] = chX[i - 1] + dx * r; chY[i] = chY[i - 1] + dy * r }
  }

  cfg.fireTimer += dt
  if (cfg.fireTimer > 5) {
    cfg.isBreathingFire = true
    if (cfg.fireTimer > 6.5) {
      cfg.fireTimer = 0
      cfg.isBreathingFire = false
    }
  }

  if (cfg.isBreathingFire) {
    const angle = Math.atan2(chY[0] - chY[1], chX[0] - chX[1])
    // Intensify fire - more particles with high velocity
    for (let i = 0; i < 12; i++) {
      spawnEmber(chX[0], chY[0], angle + (Math.random() - 0.5) * 0.6, 2.5)
    }
  }

  if (cfg.globalGlow > 0) cfg.globalGlow -= dt * 1.5

  // Advance Glitch Pulse (Only if triggered)
  if (glitchOffset < chainN + 20) {
    glitchOffset += dt * 50
  }
}

function interactLetters(dt: number) {
  const checkSegs = Math.min(Math.round(chainN * 0.4), chainN)
  const ice = cfg.iceDragon
  const damp = ice ? 0.98 : cfg.damping
  const spring = ice ? cfg.springStrength * 0.4 : cfg.springStrength
  const push = cfg.pushForce
  const bGrav = cfg.burnGravity

  for (let li = 0; li < letterCount; li++) {
    let vx = lVx[li], vy = lVy[li], av = lAngVel[li]
    const x = lX[li], y = lY[li], cw = lCharW[li]

    const iceMul = ice ? 0.25 : 1
    for (let si = 0; si < checkSegs; si++) {
      const sc = segScale(si)
      const rad = 14 * sc * 0.45
      const dx = x - chX[si], dy = y - chY[si]
      const dSq = dx * dx + dy * dy
      const minD = rad + cw * 0.4 + 4
      if (dSq < minD * minD && dSq > 0.01) {
        const d = Math.sqrt(dSq)
        const f = push * ((minD - d) / minD) * sc
        const nx = dx / d, ny = dy / d
        vx += nx * f * iceMul + (chX[si] - chPx[si]) * 0.4 * iceMul
        vy += ny * f * iceMul + (chY[si] - chPy[si]) * 0.4 * iceMul
        av += (nx * 0.3 - ny * 0.2) * f * 0.12 * iceMul
        lHighlightTimer[li] = 1.0 
      }
    }

    for (let si = 5; si < chainN; si += 5) {
      const dx = x - chX[si], dy = y - chY[si]
      const dSq = dx * dx + dy * dy
      if (dSq < 1600 && dSq > 100) {
        const w = (1 - Math.sqrt(dSq) / 40) * 0.12 * (ice ? 0.15 : 1)
        vx += (chX[si] - chPx[si]) * w
        vy += (chY[si] - chPy[si]) * w
      }
    }

    if (lBurnTimer[li] > 0) {
      lBurnTimer[li] -= dt
      lScaleMul[li] = 1 + lBurnTimer[li] * 0.4
      lGravity[li] = bGrav
      if (Math.random() < dt * 2) spawnEmber(x, y)
      if (lBurnTimer[li] <= 0) { lBurnTimer[li] = 0; lScaleMul[li] = 1; lGravity[li] = 0 }
    }

    if (lIceTimer[li] > 0) {
      lIceTimer[li] -= dt
      lScaleMul[li] = 1.08 + lIceTimer[li] * 0.02
      if (Math.random() < dt * cfg.frostDensity) spawnFrost(x, y)
      if (lIceTimer[li] <= 0) {
        lIceTimer[li] = 0; lScaleMul[li] = 1; lGravity[li] = 0; lCrackCount[li] = 0
      } else {
        const checkSegs2 = Math.min(Math.round(chainN * 0.4), chainN)
        for (let si = 0; si < checkSegs2; si++) {
          const sc = segScale(si)
          const rad = 14 * sc * 0.45
          const dx2 = x - chX[si], dy2 = y - chY[si]
          const dSq2 = dx2 * dx2 + dy2 * dy2
          const minD2 = rad + cw * 0.4 + 4
          if (dSq2 < minD2 * minD2 && dSq2 > 0.01) {
            lCrackCount[li]++
            if (lCrackCount[li] >= 3) {
              for (let j = 0; j < 5; j++) spawnIceShard(x, y)
              lIceTimer[li] = 0; lScaleMul[li] = 1; lGravity[li] = 0; lCrackCount[li] = 0
              break
            }
          }
        }
        lVx[li] = 0; lVy[li] = 0; lAngVel[li] = 0
        lAngle[li] *= 0.95
        continue
      }
    }

    if (lHighlightTimer[li] > 0) lHighlightTimer[li] -= dt * 2

    const hdx = lHomeX[li] - x, hdy = lHomeY[li] - y
    const hd = Math.sqrt(hdx * hdx + hdy * hdy)
    if (hd > 0.5) {
      const sf = spring * (1 + hd * 0.001)
      vx += hdx * sf; vy += hdy * sf
      av -= lAngle[li] * 0.05
    } else { lAngle[li] *= 0.9 }

    vy += lGravity[li]
    lVx[li] = vx * damp; lVy[li] = vy * damp
    lAngVel[li] = av * 0.91
    lX[li] = x + lVx[li]; lY[li] = y + lVy[li]
    lAngle[li] += lAngVel[li]
  }
}

function fireBlastAt(bx: number, by: number, dx: number, dy: number) {
  let hits = 0
  const rSq = cfg.fireRadius * cfg.fireRadius, ff = cfg.fireForce, fr = cfg.fireRadius
  for (let li = 0; li < letterCount; li++) {
    const ldx = lX[li] - bx, ldy = lY[li] - by
    const dSq = ldx * ldx + ldy * ldy
    if (dSq < rSq && dSq > 0.01) {
      const d = Math.sqrt(dSq), f = ff * ((1 - d / fr) ** 2)
      lVx[li] += (ldx / d * 0.4 + dx * 0.6) * f
      lVy[li] += (ldy / d * 0.4 + dy * 0.6) * f - f * 0.2
      lAngVel[li] += (Math.random() - 0.5) * f * 0.3
      lBurnTimer[li] = Math.max(lBurnTimer[li], 0.5 + Math.random() * 1.2)
      hits++
    }
  }
  if (hits > 3) { triggerShake(Math.min(hits * 0.4, 6)); for (let i = 0; i < Math.min(hits, 4); i++) spawnEmber(bx, by) }
}

function freezeBlastAt(bx: number, by: number, dx: number, dy: number) {
  let hits = 0
  const fr = cfg.freezeRadius, ff = cfg.freezeForce, fd = cfg.freezeDuration, frSq = fr * fr
  for (let li = 0; li < letterCount; li++) {
    const ldx = lX[li] - bx, ldy = lY[li] - by
    const dSq = ldx * ldx + ldy * ldy
    if (dSq < frSq && dSq > 0.01) {
      const d = Math.sqrt(dSq), f = ff * ((1 - d / fr) ** 2)
      lVx[li] *= 0.1; lVy[li] *= 0.1; lAngVel[li] *= 0.05
      lIceTimer[li] = Math.max(lIceTimer[li], fd * (1 - d / fr))
      lVx[li] += (ldx / d * 0.3 + dx * 0.7) * f * 0.15
      lVy[li] += (ldy / d * 0.3 + dy * 0.7) * f * 0.15 - f * 0.05
      hits++
    }
  }
  if (hits > 2) { triggerShake(Math.min(hits * 0.15, 3)); }
}

function drawLetters() {
  const opMul = cfg.textOpacity
  let prevFont = ''

  for (let i = 0; i < letterCount; i++) {
    const burning = lBurnTimer[i] > 0
    const frozen = lIceTimer[i] > 0
    let alpha = lBaseAlpha[i] * opMul
    let color = lColor[i]

    if (frozen) {
      const ft = Math.min(1, lIceTimer[i] / cfg.freezeDuration)
      const r2 = (180 + ft * 60) | 0, g2 = (220 + ft * 35) | 0, b2 = (240 + ft * 15) | 0
      color = `rgb(${r2},${g2},${b2})`
      alpha = Math.min(1, alpha + 0.4)
    } else if (burning) {
      const h = Math.min(1, lBurnTimer[i])
      color = `rgb(255,${80 + h * 175 | 0},${h * 60 | 0})`
      alpha = Math.min(1, alpha + 0.5)
    }

    if (lHighlightTimer[i] > 0) {
      const h = lHighlightTimer[i]
      color = `rgb(${(0 * (1 - h) + 0 * h) | 0}, ${(204 * (1 - h) + 255 * h) | 0}, ${(255 * (1 - h) + 255 * h) | 0})`
      alpha = Math.min(1, alpha + h * 0.8)
    }

    const font = lFont[i]
    if (font !== prevFont) { ctx.font = font; prevFont = font }

    ctx.save()
    ctx.translate(lX[i], lY[i])
    if (lAngle[i] !== 0) ctx.rotate(lAngle[i])
    const sm = lScaleMul[i]
    if (sm !== 1) ctx.scale(sm, sm)
    ctx.globalAlpha = alpha
    ctx.fillStyle = color
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(lChar[i], 0, 0)
    if (burning && lBurnTimer[i] > 0.3) {
      ctx.globalAlpha = lBurnTimer[i] * 0.2
      ctx.fillStyle = '#ffaa00'
      ctx.fillText(lChar[i], 0, 0)
    }
    if (frozen && lIceTimer[i] > 0.5) {
      ctx.globalAlpha = lIceTimer[i] * 0.15
      ctx.fillStyle = '#00d4aa'
      ctx.fillText(lChar[i], 0, 0)
      const cracks = lCrackCount[i] | 0
      if (cracks > 0) {
        const crackAlpha = cracks * 0.15
        ctx.globalAlpha = crackAlpha
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 1.5
        const cs = lFontSize[i] * 0.4
        ctx.beginPath()
        ctx.moveTo(-cs, -cs); ctx.lineTo(cs, cs)
        ctx.moveTo(cs, -cs); ctx.lineTo(-cs, cs)
        if (cracks >= 2) {
          ctx.moveTo(-cs, 0); ctx.lineTo(cs, 0)
          ctx.moveTo(0, -cs); ctx.lineTo(0, cs)
        }
        ctx.stroke()
      }
      ctx.globalAlpha = 0.08
      ctx.font = `${lFontSize[i] * 0.6}px "Courier New",monospace`
      ctx.fillStyle = '#ebf5fb'
      ctx.fillText('❄', 4, -4)
    }
    ctx.restore()
  }
}

let fireAccum = 0, totalFireTime = 0

function emitFire(dt: number) {
  if (!cfg.isBreathingFire) { totalFireTime = 0; return }
  fireAccum += dt; totalFireTime += dt
  const hx = chX[0], hy = chY[0]
  const ni = Math.min(3, chainN - 1)
  const fdx = hx - chX[ni], fdy = hy - chY[ni]
  const len = Math.sqrt(fdx * fdx + fdy * fdy) || 1
  const dx = fdx / len, dy = fdy / len, angle = Math.atan2(fdy, fdx)

  if (cfg.showParticles) {
    while (fireAccum > 0.025) {
      fireAccum -= 0.025
      if (particleCount >= MAX_PARTICLES) break
      for (let j = 0; j < 2; j++) {
        if (particleCount >= MAX_PARTICLES) break
        const i = particleCount++
        const sp = (Math.random() - 0.5), spd = 5 + Math.random() * 7
        pX[i] = hx + dx * 15; pY[i] = hy + dy * 15
        pVx[i] = Math.cos(angle + sp) * spd; pVy[i] = Math.sin(angle + sp) * spd - Math.random()
        pLife[i] = 1; pMaxLife[i] = 0.3 + Math.random() * 0.4
        pSize[i] = 6 + Math.random() * 12
        pChar[i] = fireChars[Math.random() * fireChars.length | 0]
      }
    }
  } else { fireAccum = 0 }

  const bx = hx + dx * 50, by = hy + dy * 50
  fireBlastAt(bx, by, dx, dy)
  triggerShake(Math.min(1 + totalFireTime * 0.2, 3))
}

function updateParticlesAndEmbers(dt: number) {
  for (let i = particleCount - 1; i >= 0; i--) {
    pX[i] += pVx[i]; pY[i] += pVy[i]; pVy[i] -= 0.25; pVx[i] *= 0.97
    pLife[i] -= dt / pMaxLife[i]
    if (pLife[i] <= 0) {
      particleCount--
      pX[i] = pX[particleCount]; pY[i] = pY[particleCount]
      pVx[i] = pVx[particleCount]; pVy[i] = pVy[particleCount]
      pLife[i] = pLife[particleCount]; pMaxLife[i] = pMaxLife[particleCount]
      pSize[i] = pSize[particleCount]; pChar[i] = pChar[particleCount]
    }
  }
  for (let i = emberCount - 1; i >= 0; i--) {
    emX[i] += emVx[i]; emY[i] += emVy[i]; emVy[i] += 0.15; emVx[i] *= 0.97
    emLife[i] -= dt
    if (emLife[i] <= 0) {
      emberCount--
      emX[i] = emX[emberCount]; emY[i] = emY[emberCount]
      emVx[i] = emVx[emberCount]; emVy[i] = emVy[emberCount]
      emLife[i] = emLife[emberCount]; emSize[i] = emSize[emberCount]
      emChar[i] = emChar[emberCount]; emColor[i] = emColor[emberCount]
    }
  }
  for (let i = frostCount - 1; i >= 0; i--) {
    fX[i] += fVx[i]; fY[i] += fVy[i]; fVy[i] += 0.02; fVx[i] *= 0.99
    fLife[i] -= dt
    if (fLife[i] <= 0) {
      frostCount--
      fX[i] = fX[frostCount]; fY[i] = fY[frostCount]
      fVx[i] = fVx[frostCount]; fVy[i] = fVy[frostCount]
      fLife[i] = fLife[frostCount]; fSize[i] = fSize[frostCount]
      fChar[i] = fChar[frostCount]; fColor[i] = fColor[frostCount]
    }
  }
  for (let i = shardCount - 1; i >= 0; i--) {
    shX[i] += shVx[i]; shY[i] += shVy[i]; shVy[i] -= 0.15; shVx[i] *= 0.98
    shLife[i] -= dt / shMaxLife[i]
    if (shLife[i] <= 0) {
      shardCount--
      shX[i] = shX[shardCount]; shY[i] = shY[shardCount]
      shVx[i] = shVx[shardCount]; shVy[i] = shVy[shardCount]
      shLife[i] = shLife[shardCount]; shMaxLife[i] = shMaxLife[shardCount]
      shSize[i] = shSize[shardCount]; shChar[i] = shChar[shardCount]
    }
  }
}

function drawParticles(time: number) {
  const prevGCO = ctx.globalCompositeOperation
  ctx.globalCompositeOperation = 'lighter'
  
  if (cfg.showEmbers) {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    for (let i = 0; i < emberCount; i++) {
      ctx.globalAlpha = Math.min(1, emLife[i] * 2)
      ctx.font = `${emSize[i]}px "Courier New",monospace`
      ctx.fillStyle = emColor[i]
      ctx.fillText(emChar[i], emX[i], emY[i])
    }
  }
  if (cfg.showParticles) {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    for (let i = 0; i < particleCount; i++) {
      const t = 1 - pLife[i]
      let r: number, g: number, b: number
      if (t < 0.15) { r = 255; g = 255; b = 255 * (1 - t * 6.67) | 0 }
      else if (t < 0.4) { r = 255; g = 255 * (1 - (t - 0.15) * 3.2) | 0; b = 0 }
      else { const f = (t - 0.4) * 1.67; r = 255 * (1 - f * 0.6) | 0; g = 80 * (1 - f) | 0; b = 0 }
      const sz = pSize[i] * (0.4 + pLife[i] * 0.6)
      ctx.globalAlpha = pLife[i] * 0.85
      ctx.font = `${sz}px "Courier New",monospace`
      ctx.fillStyle = `rgb(${r},${g},${b})`
      ctx.fillText(pChar[i], pX[i], pY[i])
    }
  }
  ctx.globalCompositeOperation = prevGCO
  ctx.globalAlpha = 1
}

const tunnelTexts = [
  'PRETEXT — pure text measurement',
  '春天到了 — テキストレイアウト革命',
  'prepare() → layout() → render',
  'بدأت الرحلة · Начало пути · 시작',
  'No DOM. No reflow. Pure math.',
  'CJK · Bidi · Emoji · Graphemes',
]
const tunnelFont = '13px "Courier New",monospace'
const TUNNEL_RINGS = 12
const TUNNEL_DEPTH = 1200

const tunnelZ = new Float32Array(TUNNEL_RINGS)
const tunnelSide = new Uint8Array(TUNNEL_RINGS)
const tunnelTextIdx = new Uint8Array(TUNNEL_RINGS)

function buildTunnel() {
  for (let i = 0; i < TUNNEL_RINGS; i++) {
    tunnelZ[i] = (i / TUNNEL_RINGS) * TUNNEL_DEPTH
    tunnelSide[i] = i % 4
    tunnelTextIdx[i] = i % tunnelTexts.length
  }
}
buildTunnel()

function drawTunnel() {
  const cx = W * 0.5, cy = H * 0.5
  ctx.font = tunnelFont; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillStyle = cfg.iceDragon ? '#00ccff' : '#ff8844'

  for (let i = 0; i < TUNNEL_RINGS; i++) {
    tunnelZ[i] -= 0.67
    if (tunnelZ[i] < 10) {
      tunnelZ[i] += TUNNEL_DEPTH
      tunnelSide[i] = (tunnelSide[i] + 1) % 4
      tunnelTextIdx[i] = Math.random() * tunnelTexts.length | 0
    }
    const scale = 400 / (400 + tunnelZ[i])
    const alpha = Math.max(0, Math.min(0.06, 0.08 * scale - 0.01))
    if (alpha < 0.003) continue
    const spread = 350 * scale
    let x: number, y: number
    const s = tunnelSide[i]
    if (s === 0) { x = cx; y = cy - spread }
    else if (s === 1) { x = cx + spread; y = cy }
    else if (s === 2) { x = cx; y = cy + spread }
    else { x = cx - spread; y = cy }
    ctx.globalAlpha = alpha
    ctx.fillText(tunnelTexts[tunnelTextIdx[i]], x, y)
  }
  ctx.globalAlpha = 1
}

const RUNE_N = 8
const runeChars = '龍火竜鱗焔ᚱᚦᛏ'.split('')
const iceRuneChars = '❄☃❅❆ᛁᛊᛗᚨ'.split('')
const runeX = new Float32Array(RUNE_N), runeY = new Float32Array(RUNE_N)
const runeSpd = new Float32Array(RUNE_N), runePhase = new Float32Array(RUNE_N)
const runeSz = new Float32Array(RUNE_N), runeOp = new Float32Array(RUNE_N)
const runeC: string[] = []
for (let i = 0; i < RUNE_N; i++) {
  runeX[i] = Math.random() * W; runeY[i] = Math.random() * H
  runeSpd[i] = 0.1 + Math.random() * 0.4; runePhase[i] = Math.random() * Math.PI * 2
  runeSz[i] = 14 + Math.random() * 14; runeOp[i] = 0.02 + Math.random() * 0.04
  runeC[i] = (cfg.iceDragon ? iceRuneChars : runeChars)[Math.random() * (cfg.iceDragon ? iceRuneChars : runeChars).length | 0]
}

function drawRunes(time: number) {
  if (!cfg.showRunes) return
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  for (let i = 0; i < RUNE_N; i++) {
    runeY[i] -= runeSpd[i]
    if (runeY[i] < -30) {
      runeY[i] = H + 30; runeX[i] = Math.random() * W
      runeC[i] = (cfg.iceDragon ? iceRuneChars : runeChars)[Math.random() * (cfg.iceDragon ? iceRuneChars : runeChars).length | 0]
    }
    ctx.globalAlpha = runeOp[i] * (0.5 + Math.sin(time * 0.4 + runePhase[i]) * 0.5)
    ctx.font = `${runeSz[i]}px "Courier New",monospace`
    ctx.fillStyle = cfg.iceDragon ? '#00ccff' : '#ff6600'
    ctx.fillText(runeC[i], runeX[i] + Math.sin(time * 0.7 + runePhase[i]) * 12, runeY[i])
  }
  ctx.globalAlpha = 1
}

function drawDragon(time: number) {
  const ice = cfg.iceDragon
  const chars = ice ? iceDragonChars : dragonChars
  for (let i = chainN - 1; i >= 0; i--) {
    const sc = segScale(i), ci = Math.min(i, chars.length - 1), size = 14 * sc
    const t = i / chainN, p = Math.sin(time * 3 + i * 0.3) * 0.12
    let color: string
    let char = chars[ci]
    let isGlitch = false

    const distToPulse = Math.abs(i - glitchOffset)
    if (distToPulse < 8) {
      isGlitch = true
      const glitchStrength = 1 - distToPulse / 8
      char = "!@#$%^&*()_+-=[]{}|;:,.<>?"[Math.floor(Math.random() * 26)]
      color = `rgba(255, 255, 255, ${0.4 + glitchStrength * 0.6})`
      if (Math.random() < 0.1) spawnEmber(chX[i], chY[i], Math.random() * PI2, 2)
    } else {
      if (ice) {
        if (i < 3) color = `rgba(0,${212 + p * 40 | 0},${170 + p * 30 | 0}, 0.5)`
        else {
          const w = Math.sin(time * 2 - i * 0.15) * 0.15
          color = `rgba(${(100 * (1 - t * 0.7) + w * 40) | 0},${(255 - t * 100 + w * 50) | 0},${(255 - t * 50 + w * 30) | 0},${(1 - t * 0.6) * 0.4})`
        }
      } else {
        if (i < 3) color = `rgba(255,${180 + p * 60 | 0},${40 + p * 30 | 0}, 0.5)`
        else {
          const w = Math.sin(time * 2 - i * 0.15) * 0.15
          color = `rgba(${(255 * (1 - t * 0.5) + p * 20) | 0},${(140 * (1 - t * 0.8) + w * 60) | 0},${(30 * (1 - t) + w * 20) | 0},${(1 - t * 0.45) * 0.4})`
        }
      }
    }

    let angle = i === 0
      ? Math.atan2(mouse.y - chY[0], mouse.x - chX[0])
      : Math.atan2(chY[i - 1] - chY[i], chX[i - 1] - chX[i])

    if (i === 0) {
      ctx.globalAlpha = 1.0
      ctx.shadowBlur = (15 + cfg.globalGlow * 100) * (cfg.isBreathingFire ? 2 : 1)
      ctx.shadowColor = cfg.isBreathingFire ? '#ff4400' : '#00ccff'
      ctx.fillStyle = cfg.isBreathingFire ? '#ffaa00' : '#00ccff'
      ctx.beginPath()
      ctx.arc(chX[0], chY[0], 6 * cfg.dragonScale, 0, PI2)
      ctx.fill()
      ctx.shadowBlur = 0
    }

    if (cfg.showSpines && i >= 4 && i <= 30 && i % 3 === 0) {
      const sa = angle + Math.PI / 2
      ctx.globalAlpha = 0.35
      ctx.font = `${size * (0.6 + Math.sin(time * 3 + i) * 0.15)}px "Courier New",monospace`
      ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText(ice ? '❄' : '▴', chX[i] + Math.cos(sa) * size * 0.35, chY[i] + Math.sin(sa) * size * 0.35)
    }

    if (cfg.showWings && i >= 7 && i <= 16 && i % 2 === 0) {
      const wp = Math.sin(time * 3.5 + i * 0.4) * 0.5
      const ws = size * (1.8 - Math.abs(i - 11.5) * 0.12), wd = size * 1.4
      const w1 = angle + Math.PI / 2 + wp, w2 = angle - Math.PI / 2 - wp
      ctx.globalAlpha = 0.4; ctx.font = `${ws}px "Courier New",monospace`
      ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText(ice ? '❅' : '≺', chX[i] + Math.cos(w1) * wd, chY[i] + Math.sin(w1) * wd)
      ctx.fillText(ice ? '❆' : '≻', chX[i] + Math.cos(w2) * wd, chY[i] + Math.sin(w2) * wd)
    }

    ctx.save(); ctx.translate(chX[i], chY[i]); ctx.rotate(angle)
    ctx.globalAlpha = 1; 
    const finalSize = isGlitch ? size * 1.5 : size;
    ctx.font = `${isGlitch ? 'bold ' : 'bold '}${finalSize}px "Courier New",monospace`; 
    ctx.fillStyle = color
    
    if (isGlitch) {
      ctx.shadowBlur = 20;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
    }

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(char, 0, Math.sin(time * 5 + i * 0.35) * 1.5)
    ctx.restore()
  }
}

function drawCursor(time: number) {
  if (!cfg.showCursor) return
  const mx = mouse.x, my = mouse.y
  ctx.save()
  ctx.translate(mx, my); ctx.rotate(time * 0.4)
  const ice = cfg.iceDragon
  ctx.globalAlpha = 0.25; ctx.strokeStyle = ice ? '#00d4aa' : '#ff8844'; ctx.lineWidth = 1
  if (ice) {
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(14, 0); ctx.lineTo(0, 14); ctx.lineTo(-14, 0); ctx.closePath(); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(8, 0); ctx.lineTo(0, 8); ctx.lineTo(-8, 0); ctx.closePath(); ctx.stroke()
  } else {
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 0.5); ctx.stroke()
    ctx.beginPath(); ctx.arc(0, 0, 16, Math.PI, Math.PI * 1.5); ctx.stroke()
  }
  ctx.restore()
  ctx.globalAlpha = cfg.isBreathingFire ? 0.8 : 0.5
  ctx.fillStyle = ice ? (cfg.isBreathingFire ? '#00ffcc' : '#00d4aa') : (cfg.isBreathingFire ? '#ffaa33' : '#ff8844')
  ctx.beginPath(); ctx.arc(mx, my, cfg.isBreathingFire ? 3 : 2, 0, Math.PI * 2); ctx.fill()
  ctx.globalAlpha = 0.15; ctx.strokeStyle = ice ? '#00d4aa' : '#ff8844'; ctx.lineWidth = 0.5
  ctx.beginPath()
  ctx.moveTo(mx - 24, my); ctx.lineTo(mx - 8, my); ctx.moveTo(mx + 8, my); ctx.lineTo(mx + 24, my)
  ctx.moveTo(mx, my - 24); ctx.lineTo(mx, my - 8); ctx.moveTo(mx, my + 8); ctx.lineTo(mx, my + 24)
  ctx.stroke(); ctx.globalAlpha = 1
}

let iceAccum = 0

function emitIceBreath(dt: number) {
  if (!cfg.isBreathingFire) { iceAccum = 0; return }
  iceAccum += dt
  const hx = chX[0], hy = chY[0]
  const ni = Math.min(3, chainN - 1)
  const fdx = hx - chX[ni], fdy = hy - chY[ni]
  const len = Math.sqrt(fdx * fdx + fdy * fdy) || 1
  const dx = fdx / len, dy = fdy / len, angle = Math.atan2(fdy, fdx)

  if (cfg.showParticles) {
    while (iceAccum > 0.025) {
      iceAccum -= 0.025
      if (shardCount >= MAX_SHARDS) break
      for (let j = 0; j < 2; j++) {
        if (shardCount >= MAX_SHARDS) break
        const i = shardCount++
        const sp = (Math.random() - 0.5) * 0.8, spd = 10 + Math.random() * 12
        shX[i] = hx + dx * 15; shY[i] = hy + dy * 15
        shVx[i] = Math.cos(angle + sp) * spd; shVy[i] = Math.sin(angle + sp) * spd
        shLife[i] = 1; shMaxLife[i] = 0.4 + Math.random() * 0.4
        shSize[i] = 8 + Math.random() * 12
        shChar[i] = shardChars[Math.random() * shardChars.length | 0]
      }
    }
  } else { iceAccum = 0 }

  const bx = hx + dx * 40, by = hy + dy * 40
  freezeBlastAt(bx, by, dx, dy)
  triggerShake(Math.min(1 + iceAccum * 0.1, 2))
}

function drawFrostAndShards() {
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  // Enable additive blending for fire
  const prevGCO = ctx.globalCompositeOperation
  ctx.globalCompositeOperation = 'lighter'
  if (cfg.showEmbers) {
    for (let i = 0; i < frostCount; i++) {
      ctx.globalAlpha = Math.min(0.6, fLife[i] * 1.5)
      ctx.font = `${fSize[i] | 0}px "Courier New",monospace`
      ctx.fillStyle = fColor[i]
      ctx.fillText(fChar[i], fX[i], fY[i])
    }
  }
  if (cfg.showParticles) {
    for (let i = 0; i < shardCount; i++) {
      const t = 1 - shLife[i]
      let r: number, g: number, b: number
      if (t < 0.1) { r = 255; g = 255; b = 255 }
      else if (t < 0.35) { r = 200; g = 240; b = 255 }
      else { const f2 = (t - 0.35) * 1.54; r = (100 * (1 - f2)) | 0; g = (204 * (1 - f2 * 0.5)) | 0; b = 255 }
      const sz = shSize[i] * (0.4 + shLife[i] * 0.6) | 0
      ctx.globalAlpha = shLife[i] * 0.9
      ctx.font = `${sz}px "Courier New",monospace`
      ctx.fillStyle = `rgb(${r},${g},${b})`
      ctx.fillText(shChar[i], shX[i], shY[i])
    }
  }
  ctx.globalCompositeOperation = prevGCO
  ctx.globalAlpha = 1
}

const AURORA_N = 8
const auX = new Float32Array(AURORA_N), auY = new Float32Array(AURORA_N)
const auPhase = new Float32Array(AURORA_N), auFreq = new Float32Array(AURORA_N)
const auColor: string[] = ['#00ff88', '#00ccff', '#aa66ff', '#00d4aa', '#5dade2', '#88ccff', '#66ddaa', '#99aaff']
const auAmp = new Float32Array(AURORA_N)
for (let i = 0; i < AURORA_N; i++) {
  auX[i] = Math.random() * W; auY[i] = H * 0.2 + Math.random() * H * 0.5
  auPhase[i] = Math.random() * Math.PI * 2; auFreq[i] = 0.15 + Math.random() * 0.25
  auAmp[i] = 60 + Math.random() * 120
}

function drawAurora(time: number) {
  if (!cfg.auroraIntensity) return
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  for (let i = 0; i < AURORA_N; i++) {
    const x = auX[i] + Math.sin(time * auFreq[i] + auPhase[i]) * auAmp[i]
    const y = auY[i] + Math.cos(time * auFreq[i] * 0.7 + auPhase[i] * 1.3) * auAmp[i] * 0.4
    const alpha = cfg.auroraIntensity * (0.4 + Math.sin(time * auFreq[i] * 2 + auPhase[i]) * 0.3)
    if (alpha < 0.005) continue
    ctx.globalAlpha = alpha
    ctx.font = '40px "Courier New",monospace'
    ctx.fillStyle = auColor[i]
    ctx.fillText('✦', x, y)
    ctx.globalAlpha = alpha * 0.4
    ctx.font = '70px "Courier New",monospace'
    ctx.fillText('✦', x, y)
  }
  ctx.globalAlpha = 1
}

let lastTime = performance.now(), time = 0

function frame(now: number) {
  const dt = Math.min((now - lastTime) / 1000, 0.05)
  lastTime = now; time += dt

  updateShake()
  ctx.save(); ctx.translate(shakeX, shakeY)

  if (cfg.iceDragon) {
    ctx.fillStyle = iceBg; ctx.fillRect(-10, -10, W + 20, H + 20)
  } else {
    ctx.fillStyle = '#0a0a0a'; ctx.fillRect(-10, -10, W + 20, H + 20)
  }

  drawTunnel()
  drawRunes(time)
  updateChain(dt); interactLetters(dt)
  updateAttackers(dt)

  if (cfg.iceDragon) emitIceBreath(dt); else emitFire(dt)

  updateParticlesAndEmbers(dt)
  drawLetters(); drawAttackers(); drawDragon(time)

  if (cfg.iceDragon) {
    drawFrostAndShards()
    drawAurora(time)
  } else {
    drawParticles(time)
  }

  drawCursor(time)
  ctx.restore()
}

export function initDragon(canvasEl: HTMLCanvasElement) {
  canvas = canvasEl;
  ctx = canvas.getContext('2d')!;
  initialized = true; layoutAllText()
  
  function resizeLocal() {
    const parent = canvas.parentElement;
    W = parent ? parent.offsetWidth : window.innerWidth;
    H = parent ? parent.offsetHeight : window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuildIceBg();
    if (initialized) { layoutAllText(); buildTunnel(); }
  }
  
  window.addEventListener('resize', resizeLocal);
  resizeLocal();
  
  window.addEventListener('mousedown', () => {
    cfg.globalGlow = 1.0
    for (let i = 0; i < 20; i++) {
      spawnEmber(mouse.x, mouse.y, Math.random() * PI2)
    }
  })

  window.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
  });
  
  const onDown = () => { cfg.isBreathingFire = true; };
  const onUp = () => { cfg.isBreathingFire = false; };
  window.addEventListener('mousedown', onDown);
  window.addEventListener('mouseup', onUp);
  let rafId: number;
  let running = true;
  
  function frameLoop(now: number) {
    if (!running) return;
    frame(now);
    rafId = requestAnimationFrame(frameLoop);
  }
  
  rafId = requestAnimationFrame(frameLoop);
  
  return () => {
    running = false;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeLocal);
    window.removeEventListener('mousedown', onDown);
    window.removeEventListener('mouseup', onUp);
  };
}
