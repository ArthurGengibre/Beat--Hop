// ==========================================
// BANCO DE MÚSICAS DO BTS (CADA UMA COM SEU TEMA DE FUNDO)
// ==========================================
const btsSongs = [
  {
    id: 'spring-day',
    title: 'Spring Day',
    era: 'You Never Walk Alone (2017)',
    bpm: 108,
    duration: 45,
    color: '#c084fc',
    bgTheme: 'cherryBlossom', // Fundo com pétalas de cerejeira caindo e tons rosados
    notes: [329.63, 392.00, 440.00, 493.88, 440.00, 392.00, 329.63, 293.66]
  },
  {
    id: 'butter',
    title: 'Butter',
    era: 'Single (2021)',
    bpm: 110,
    duration: 45,
    color: '#facc15',
    bgTheme: 'yellowDisco', // Fundo dourado festivo com luzes de palco
    notes: [261.63, 329.63, 392.00, 329.63, 293.66, 349.23, 392.00, 493.88]
  },
  {
    id: 'life-goes-on',
    title: 'Life Goes On',
    era: 'BE (2020)',
    bpm: 88,
    duration: 45,
    color: '#93c5fd',
    bgTheme: 'cozyRoom', // Fundo acolhedor com janela e estrelas suaves
    notes: [293.66, 369.99, 440.00, 369.99, 329.63, 293.66, 246.94, 293.66]
  },
  {
    id: 'dynamite',
    title: 'Dynamite',
    era: 'Single (2020)',
    bpm: 114,
    duration: 50,
    color: '#f472b6',
    bgTheme: 'retroNeon', // Fundo retrô anos 70 com letreiros neon e vinil
    notes: [329.63, 392.00, 440.00, 392.00, 329.63, 293.66, 329.63, 440.00]
  },
  {
    id: 'permission-to-dance',
    title: 'Permission to Dance',
    era: 'Single (2021)',
    bpm: 125,
    duration: 50,
    color: '#fb923c',
    bgTheme: 'purpleDesert', // Fundo deserto roxo alegre com balões roxos
    notes: [392.00, 440.00, 493.88, 523.25, 493.88, 440.00, 392.00, 329.63]
  },
  {
    id: 'boy-with-luv',
    title: 'Boy With Luv',
    era: 'Persona (2019)',
    bpm: 120,
    duration: 50,
    color: '#fb7185',
    bgTheme: 'pinkTheater', // Fundo teatro neon rosa romântico
    notes: [349.23, 440.00, 523.25, 440.00, 392.00, 440.00, 349.23, 329.63]
  },
  {
    id: 'fake-love',
    title: 'FAKE LOVE',
    era: 'Love Yourself: Tear (2018)',
    bpm: 116,
    duration: 52,
    color: '#a855f7',
    bgTheme: 'gothicNight', // Fundo gótico completo com lua, portão, gato e abóboras
    notes: [220.00, 261.63, 329.63, 349.23, 329.63, 261.63, 246.94, 220.00]
  },
  {
    id: 'idol',
    title: 'IDOL',
    era: 'Love Yourself: Answer (2018)',
    bpm: 126,
    duration: 55,
    color: '#38bdf8',
    bgTheme: 'traditionalPalace', // Fundo palácio tradicional coreano estilizado
    notes: [293.66, 293.66, 440.00, 392.00, 349.23, 329.63, 293.66, 440.00]
  },
  {
    id: 'blood-sweat-tears',
    title: 'Blood Sweat & Tears',
    era: 'Wings (2016)',
    bpm: 118,
    duration: 55,
    color: '#818cf8',
    bgTheme: 'artGallery', // Fundo museu clássico com estátuas em silhueta e velas
    notes: [220.00, 261.63, 329.63, 311.13, 261.63, 246.94, 220.00, 196.00]
  },
  {
    id: 'mic-drop',
    title: 'MIC Drop',
    era: 'Love Yourself: Her (2017)',
    bpm: 130,
    duration: 55,
    color: '#f87171',
    bgTheme: 'concertArena', // Fundo arena de show com multidão e holofotes
    notes: [164.81, 196.00, 220.00, 196.00, 164.81, 146.83, 164.81, 220.00]
  },
  {
    id: 'fire',
    title: 'FIRE (불타오르네)',
    era: 'Young Forever (2016)',
    bpm: 128,
    duration: 55,
    color: '#fbbf24',
    bgTheme: 'fire Sparks', // Fundo com faíscas de fogo e fumaça neon
    notes: [164.81, 164.81, 329.63, 293.66, 164.81, 196.00, 220.00, 246.94]
  },
  {
    id: 'dope',
    title: 'DOPE (쩔어)',
    era: 'HYYH Pt.1 (2015)',
    bpm: 132,
    duration: 55,
    color: '#34d399',
    bgTheme: 'elevatorCity', // Fundo elevadores estilo escritório neon
    notes: [146.83, 293.66, 261.63, 220.00, 196.00, 220.00, 261.63, 293.66]
  }
];

const skins = [
  { name: 'ARMY Bomb Neon', color: '#ffffff', glow: '#e879f9' },
  { name: 'Dynamite Pink', color: '#ff85c0', glow: '#f43f5e' },
  { name: 'Butter Gold', color: '#fef08a', glow: '#eab308' },
  { name: 'Borahae Violet', color: '#d8b4fe', glow: '#9333ea' }
];
let currentSkinIndex = 0;

let playerData = JSON.parse(localStorage.getItem('beathop_bts_save')) || {
  gems: 40,
  totalScore: 0,
  bestScore: 0,
  gamesPlayed: 0,
  songStars: {}
};

function savePlayerData() {
  localStorage.setItem('beathop_bts_save', JSON.stringify(playerData));
  updateProfileAndHeader();
}

const screens = {
  splash: document.getElementById('splash-screen'),
  hub: document.getElementById('hub-screen'),
  play: document.getElementById('play-screen'),
  result: document.getElementById('result-screen'),
  profile: document.getElementById('profile-screen')
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.add('hidden'));
  screens[name].classList.remove('hidden');
}

document.getElementById('btn-start-app').addEventListener('click', () => {
  renderSongList();
  updateProfileAndHeader();
  showScreen('hub');
});

document.getElementById('btn-open-profile').addEventListener('click', () => {
  updateProfileAndHeader();
  showScreen('profile');
});

document.getElementById('btn-close-profile').addEventListener('click', () => {
  showScreen('hub');
});

document.getElementById('btn-add-gems').addEventListener('click', () => {
  playerData.gems += 15;
  savePlayerData();
});

document.getElementById('btn-toggle-skin').addEventListener('click', () => {
  currentSkinIndex = (currentSkinIndex + 1) % skins.length;
  document.getElementById('active-skin-label').textContent = `Skin: ${skins[currentSkinIndex].name}`;
});

function updateProfileAndHeader() {
  document.getElementById('gem-count').textContent = playerData.gems;
  document.getElementById('stat-total-score').textContent = playerData.totalScore;
  document.getElementById('stat-best-score').textContent = playerData.bestScore;
  document.getElementById('stat-games-played').textContent = playerData.gamesPlayed;
  document.getElementById('stat-gems').textContent = playerData.gems;
}

let selectedSong = btsSongs[0];

function renderSongList() {
  const listEl = document.getElementById('song-list');
  listEl.innerHTML = '';

  btsSongs.forEach(song => {
    const starsEarned = playerData.songStars[song.id] || 0;
    const starsText = '★'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);

    const item = document.createElement('div');
    item.className = 'song-item';
    item.innerHTML = `
      <div class="song-thumb" style="background: radial-gradient(circle, ${song.color}, #1e1b4b);">BTS</div>
      <div class="song-meta">
        <strong>BTS - ${song.title}</strong>
        <div class="song-sub">
          <span>${song.era}</span>
          <span class="song-stars">${starsText}</span>
        </div>
      </div>
      <div class="hex-play-btn">▶</div>
    `;

    item.addEventListener('click', () => {
      selectedSong = song;
      isCustomTrack = false;
      document.getElementById('featured-song-label').textContent = `${song.title} - BTS`;
      startGame(song);
    });

    listEl.appendChild(item);
  });
}

let customAudio = null;
let isCustomTrack = false;
let audioCtx = null;
let analyser = null;
let dataArray = null;

document.getElementById('audio-upload').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  if (customAudio) customAudio.pause();
  customAudio = new Audio(url);
  isCustomTrack = true;

  const cleanName = file.name.replace(/\.[^/.]+$/, '');
  selectedSong = {
    id: 'custom-mp3',
    title: cleanName,
    era: 'Minha Música',
    bpm: 120,
    duration: 60,
    color: '#e879f9',
    bgTheme: 'retroNeon',
    notes: [329.63, 392.00, 440.00]
  };

  customAudio.addEventListener('loadedmetadata', () => {
    selectedSong.duration = Math.floor(customAudio.duration) || 60;
    startGame(selectedSong);
  });
});

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

let gameState = 'IDLE';
let score = 0;
let combo = 1;
let endlessMode = false;
let songStartTime = 0;
let lastFrameTime = 0;
let synthTimer = null;

const ball = {
  x: 0,
  targetX: 0,
  z: 0,
  yOffset: 0,
  radius: 16,
  trail: []
};

let tiles = [];
let particles = [];
let nextTileZ = 0;
let lastTileX = 0;

let isDragging = false;
let dragStartX = 0;
let ballStartX = 0;

canvas.addEventListener('mousedown', e => startDrag(e.clientX));
window.addEventListener('mousemove', e => moveDrag(e.clientX));
window.addEventListener('mouseup', () => isDragging = false);

canvas.addEventListener('touchstart', e => startDrag(e.touches[0].clientX), { passive: true });
window.addEventListener('touchmove', e => moveDrag(e.touches[0].clientX), { passive: true });
window.addEventListener('touchend', () => isDragging = false);

function startDrag(clientX) {
  if (gameState !== 'PLAYING') return;
  isDragging = true;
  dragStartX = clientX;
  ballStartX = ball.targetX;
}

function moveDrag(clientX) {
  if (!isDragging || gameState !== 'PLAYING') return;
  const delta = (clientX - dragStartX) / (canvas.width * 0.36);
  ball.targetX = Math.max(-0.82, Math.min(0.82, ballStartX + delta));
}

function startAudio(song) {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (synthTimer) clearInterval(synthTimer);

  if (isCustomTrack && customAudio) {
    const src = audioCtx.createMediaElementSource(customAudio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
    customAudio.currentTime = 0;
    customAudio.play();
  } else {
    let step = 0;
    const ms = (60 / song.bpm) * 1000;
    synthTimer = setInterval(() => {
      if (gameState !== 'PLAYING') return;
      const freq = song.notes[step % song.notes.length];
      playTone(freq, step % 2 === 0);
      step++;
    }, ms);
  }
}

function playTone(freq, bass) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = bass ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.16, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.28);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.3);
}

function startGame(song) {
  showScreen('play');
  resizeCanvas();

  score = 0;
  combo = 1;
  endlessMode = false;
  tiles = [];
  particles = [];
  nextTileZ = 0;
  lastTileX = 0;

  ball.x = 0;
  ball.targetX = 0;
  ball.z = 0;
  ball.trail = [];

  document.getElementById('hud-score').textContent = '0';
  document.getElementById('song-theme-badge').textContent = `${song.title} (${song.era})`;
  document.getElementById('endless-tag').classList.add('hidden');
  document.querySelectorAll('.diamond-star').forEach(s => s.classList.remove('active'));

  for (let i = 0; i < 18; i++) {
    spawnTile(i === 0);
  }

  songStartTime = performance.now();
  lastFrameTime = songStartTime;
  gameState = 'PLAYING';
  startAudio(song);
}

function spawnTile(isFirst = false) {
  let xPos = 0;
  if (!isFirst) {
    const range = endlessMode ? 0.62 : 0.46;
    const shift = (Math.random() * 2 - 1) * range;
    xPos = Math.max(-0.68, Math.min(0.68, lastTileX + shift));
  }
  tiles.push({
    x: xPos,
    z: nextTileZ,
    width: endlessMode ? 0.25 : 0.31,
    hit: false
  });
  lastTileX = xPos;
  nextTileZ += 1;
}

function project(xNorm, zRel) {
  const horizonY = canvas.height * 0.28;
  const bottomY = canvas.height * 0.88;
  const depth = Math.max(0.04, 1 - zRel / 10);
  const scale = Math.pow(depth, 1.45);
  const y = horizonY + (bottomY - horizonY) * scale;
  const roadHalf = (canvas.width * 0.44) * scale;
  const x = canvas.width / 2 + xNorm * roadHalf;
  return { x, y, scale, roadHalf };
}

function update(now) {
  const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
  lastFrameTime = now;
  if (gameState !== 'PLAYING') return;

  let speedMult = endlessMode ? 1.22 : 1.0;
  if (isCustomTrack && analyser) {
    analyser.getByteFrequencyData(dataArray);
    if (dataArray[2] > 190) speedMult += 0.15;
  }

  const beatsPerSec = (selectedSong.bpm / 60) * speedMult;
  ball.z += beatsPerSec * dt;
  ball.x += (ball.targetX - ball.x) * 14 * dt;

  const jumpPhase = ball.z % 1;
  ball.yOffset = Math.sin(jumpPhase * Math.PI) * 92;

  const elapsed = (now - songStartTime) / 1000;
  const pct = Math.min(100, (elapsed / selectedSong.duration) * 100);
  document.getElementById('progress-fill').style.width = `${pct}%`;

  if (elapsed >= selectedSong.duration && !endlessMode) {
    endlessMode = true;
    document.getElementById('endless-tag').classList.remove('hidden');
  }

  tiles.forEach(tile => {
    const distZ = Math.abs(ball.z - tile.z);
    if (!tile.hit && distZ < 0.15 && jumpPhase < 0.26) {
      if (Math.abs(ball.x - tile.x) <= tile.width * 0.78) {
        tile.hit = true;
        const isCenter = Math.abs(ball.x - tile.x) < 0.08;
        combo = isCenter ? Math.min(8, combo + 1) : 1;
        score += isCenter ? 15 * combo : 10;

        document.getElementById('hud-score').textContent = score;
        if (score >= 120) document.getElementById('hud-star-1').classList.add('active');
        if (score >= 300) document.getElementById('hud-star-2').classList.add('active');
        if (score >= 600) document.getElementById('hud-star-3').classList.add('active');

        const p = project(tile.x, 0);
        for (let i = 0; i < 12; i++) {
          particles.push({
            x: p.x,
            y: p.y,
            vx: (Math.random() - 0.5) * 7,
            vy: (Math.random() - 1.2) * 6,
            alpha: 1
          });
        }
      }
    }
  });

  if (tiles.some(t => !t.hit && ball.z - t.z > 0.23)) {
    finishGame();
    return;
  }

  if (tiles.length > 0 && ball.z - tiles[0].z > 2) {
    tiles.shift();
    spawnTile();
  }

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.3;
    p.alpha -= dt * 2.2;
  });
  particles = particles.filter(p => p.alpha > 0);
}

// ==========================================
// RENDERIZAÇÃO DE FUNDOS EXCLUSIVOS POR MÚSICA
// ==========================================
function drawUniqueBackground(theme, horizonY) {
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;

  if (theme === 'gothicNight' || !theme) {
    // Fundo Gótico (Lua brilhante, árvores retorcidas, portão, gato, abóboras)
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#241047');
    sky.addColorStop(0.4, '#4a1b7a');
    sky.addColorStop(1, '#100524');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Lua cheia com halo
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, horizonY - 30, 48, 0, Math.PI * 2);
    ctx.fillStyle = '#f5ebff';
    ctx.shadowColor = '#d8b4fe';
    ctx.shadowBlur = 40;
    ctx.fill();
    ctx.restore();

    // Silhuetas de árvores e portão gótico ao fundo
    ctx.fillStyle = '#100524';
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(w, horizonY);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();

    // Portão e pilastras do cemitério
    ctx.fillRect(cx - 35, horizonY - 45, 70, 50);
    ctx.fillStyle = '#241047';
    ctx.fillRect(cx - 28, horizonY - 55, 56, 12);
    // Gato na pilastra esquerda
    ctx.beginPath();
    ctx.arc(cx - 25, horizonY - 60, 6, 0, Math.PI * 2);
    ctx.fill();

  } else if (theme === 'cherryBlossom') {
    // Spring Day: Fundo Rosa com Pétalas e Árvore de Cerejeira
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#581c87');
    sky.addColorStop(0.4, '#a21caf');
    sky.addColorStop(1, '#3b0764');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Sol suave / Brilho romântico
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, horizonY - 20, 60, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(244, 114, 182, 0.35)';
    ctx.shadowColor = '#f472b6';
    ctx.shadowBlur = 50;
    ctx.fill();
    ctx.restore();

  } else if (theme === 'yellowDisco') {
    // Butter: Fundo Dourado Festivo
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#713f12');
    sky.addColorStop(0.4, '#a16207');
    sky.addColorStop(1, '#292524');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Holofotes dourados cruzados
    ctx.save();
    ctx.fillStyle = 'rgba(253, 224, 71, 0.15)';
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(0, h);
    ctx.lineTo(w * 0.3, h);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(w * 0.7, h);
    ctx.fill();
    ctx.restore();

  } else if (theme === 'retroNeon') {
    // Dynamite: Fundo Cidades Neon Anos 70
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#831843');
    sky.addColorStop(0.4, '#be185d');
    sky.addColorStop(1, '#310413');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Prédios geométricos ao fundo
    ctx.fillStyle = '#1f020a';
    ctx.fillRect(20, horizonY - 60, 45, 70);
    ctx.fillRect(75, horizonY - 90, 55, 100);
    ctx.fillRect(w - 70, horizonY - 75, 50, 85);
  } else {
    // Padrão Ciberespacial Roxo Geral
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#1e1654');
    sky.addColorStop(0.45, '#3b2185');
    sky.addColorStop(1, '#241259');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
  }
}

function draw() {
  if (gameState !== 'PLAYING') return;

  const horizonY = canvas.height * 0.28;
  drawUniqueBackground(selectedSong.bgTheme, horizonY);

  // Pista de Jogo em Perspectiva
  ctx.beginPath();
  ctx.moveTo(canvas.width * 0.44, horizonY);
  ctx.lineTo(canvas.width * 0.56, horizonY);
  ctx.lineTo(canvas.width * 0.96, canvas.height);
  ctx.lineTo(canvas.width * 0.04, canvas.height);
  ctx.closePath();
  ctx.fillStyle = 'rgba(22, 12, 58, 0.65)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 180, 254, 0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Blocos / Tiles Neon
  for (let i = tiles.length - 1; i >= 0; i--) {
    const tile = tiles[i];
    const zRel = tile.z - ball.z;
    if (zRel < -1 || zRel > 10) continue;

    const p = project(tile.x, zRel);
    const w = tile.width * p.roadHalf * 2.1;
    const h = 26 * p.scale;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.shadowColor = selectedSong.color || '#e879f9';
    ctx.shadowBlur = tile.hit ? 25 : 12;
    ctx.fillStyle = tile.hit ? 'rgba(233, 213, 255, 0.85)' : selectedSong.color || 'rgba(139, 92, 246, 0.55)';
    ctx.strokeStyle = '#f3e8ff';
    ctx.lineWidth = Math.max(1.2, 2.5 * p.scale);

    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 8 * p.scale);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = `${Math.max(8, Math.floor(14 * p.scale))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('♪', 0, 0);
    ctx.restore();
  }

  // Partículas
  particles.forEach(p => {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = '#f3e8ff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Bola e Rastro
  const skin = skins[currentSkinIndex];
  const ballProj = project(ball.x, 0);
  const drawY = ballProj.y - ball.yOffset - 14;

  ball.trail.push({ x: ballProj.x, y: drawY });
  if (ball.trail.length > 9) ball.trail.shift();

  ball.trail.forEach((pt, idx) => {
    const ratio = idx / ball.trail.length;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, ball.radius * ratio * 0.85, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(233, 213, 255, ${ratio * 0.35})`;
    ctx.fill();
  });

  ctx.save();
  ctx.beginPath();
  ctx.arc(ballProj.x, drawY, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = skin.color;
  ctx.shadowColor = skin.glow;
  ctx.shadowBlur = 22;
  ctx.fill();
  ctx.restore();
}

function finishGame() {
  gameState = 'RESULT';
  if (synthTimer) clearInterval(synthTimer);
  if (customAudio) customAudio.pause();

  const stars = score >= 600 ? 3 : score >= 300 ? 2 : score >= 120 ? 1 : 0;
  const gemsWon = 5 + stars * 5;

  playerData.gems += gemsWon;
  playerData.totalScore += score;
  playerData.gamesPlayed += 1;
  if (score > playerData.bestScore) playerData.bestScore = score;

  const prevStars = playerData.songStars[selectedSong.id] || 0;
  if (stars > prevStars) {
    playerData.songStars[selectedSong.id] = stars;
  }
  savePlayerData();

  document.getElementById('result-song-title').textContent = selectedSong.title;
  document.getElementById('replay-song-name').textContent = selectedSong.title;
  document.getElementById('result-score').textContent = score;
  document.getElementById('gems-earned-val').textContent = gemsWon;

  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`res-star-${i}`);
    el.classList.toggle('earned', i <= stars);
  }

  showScreen('result');
}

document.getElementById('btn-quit-game').addEventListener('click', () => {
  gameState = 'IDLE';
  if (synthTimer) clearInterval(synthTimer);
  if (customAudio) customAudio.pause();
  renderSongList();
  showScreen('hub');
});

document.getElementById('btn-to-hub').addEventListener('click', () => {
  renderSongList();
  showScreen('hub');
});

document.getElementById('btn-restart').addEventListener('click', () => {
  startGame(selectedSong);
});

document.getElementById('btn-replay-gem').addEventListener('click', () => {
  if (playerData.gems >= 5) {
    playerData.gems -= 5;
    savePlayerData();
    startGame(selectedSong);
  } else {
    startGame(selectedSong);
  }
});

document.getElementById('btn-share').addEventListener('click', () => {
  navigator.clipboard?.writeText(`Fiz ${score} pontos jogando ${selectedSong.title} (BTS) no Beat Hop! ✦`);
  alert('Pontuação copiada para compartilhar!');
});

function loop(now) {
  update(now);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);