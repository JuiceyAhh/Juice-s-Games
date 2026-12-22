const LEAGUES = [
  { id: 'nhl', name: 'NHL', cost: 0, unlocked: true, reward: 200, ai: 0.17, teams: [
    { name: 'Minnesota Wild', abbr: 'MIN', c1: '#154734', c2: '#A6192E', ovr: 90 },
    { name: 'Edmonton Oilers', abbr: 'EDM', c1: '#FF4C00', c2: '#041E42', ovr: 93 },
    { name: 'Colorado Avalanche', abbr: 'COL', c1: '#6F263D', c2: '#236192', ovr: 92 },
    { name: 'Florida Panthers', abbr: 'FLA', c1: '#C8102E', c2: '#041E42', ovr: 92 },
    { name: 'Toronto Maple Leafs', abbr: 'TOR', c1: '#00205B', c2: '#FFFFFF', ovr: 91 },
    { name: 'New York Rangers', abbr: 'NYR', c1: '#0038A8', c2: '#CE1126', ovr: 91 },
    { name: 'Vegas Golden Knights', abbr: 'VGK', c1: '#B4975A', c2: '#333F42', ovr: 90 },
    { name: 'Boston Bruins', abbr: 'BOS', c1: '#FFB81C', c2: '#000000', ovr: 89 }
  ]},
  { id: 'pwhl', name: 'PWHL', cost: 250, unlocked: false, reward: 250, ai: 0.175, teams: [
    { name: 'Minnesota Frost', abbr: 'MIN', c1: '#2E1A47', c2: '#FFFFFF', ovr: 91 },
    { name: 'Montreal Victoire', abbr: 'MTL', c1: '#862633', c2: '#041E42', ovr: 90 },
    { name: 'Toronto Sceptres', abbr: 'TOR', c1: '#003DA5', c2: '#FFB81C', ovr: 90 },
    { name: 'Boston Fleet', abbr: 'BOS', c1: '#005A43', c2: '#A2AAAD', ovr: 89 },
    { name: 'New York Sirens', abbr: 'NY', c1: '#009CA6', c2: '#FF4C00', ovr: 88 },
    { name: 'Ottawa Charge', abbr: 'OTT', c1: '#C8102E', c2: '#2D2926', ovr: 88 }
  ]},
  { id: 'ahl', name: 'AHL', cost: 400, unlocked: false, reward: 300, ai: 0.18, teams: [
    { name: 'Hershey Bears', abbr: 'HER', c1: '#5C3A21', c2: '#D4AF37', ovr: 86 },
    { name: 'Iowa Wild', abbr: 'IA', c1: '#154734', c2: '#EAAA00', ovr: 83 },
    { name: 'Coachella Valley Firebirds', abbr: 'CV', c1: '#C8102E', c2: '#FF6A13', ovr: 86 },
    { name: 'Milwaukee Admirals', abbr: 'MIL', c1: '#002F6C', c2: '#8BB8E8', ovr: 85 }
  ]},
  { id: 'echl', name: 'ECHL', cost: 550, unlocked: false, reward: 350, ai: 0.185, teams: [
    { name: 'Florida Everblades', abbr: 'FLA', c1: '#006747', c2: '#0033A0', ovr: 82 },
    { name: 'Toledo Walleye', abbr: 'TOL', c1: '#00263A', c2: '#FFC72C', ovr: 81 },
    { name: 'Idaho Steelheads', abbr: 'IDH', c1: '#0033A0', c2: '#A2AAAD', ovr: 81 },
    { name: 'Kansas City Mavericks', abbr: 'KC', c1: '#FF5100', c2: '#111827', ovr: 80 }
  ]},
  { id: 'fphl', name: 'FPHL', cost: 700, unlocked: false, reward: 400, ai: 0.19, teams: [
    { name: 'Binghamton Black Bears', abbr: 'BNG', c1: '#C8102E', c2: '#111827', ovr: 78 },
    { name: 'Carolina Thunderbirds', abbr: 'CAR', c1: '#003087', c2: '#FFB81C', ovr: 77 },
    { name: 'Danbury Hat Tricks', abbr: 'DAN', c1: '#FF671F', c2: '#111827', ovr: 76 },
    { name: 'Port Huron Prowlers', abbr: 'PH', c1: '#007A33', c2: '#FFFFFF', ovr: 75 }
  ]},
  { id: 'sphl', name: 'SPHL', cost: 850, unlocked: false, reward: 450, ai: 0.195, teams: [
    { name: 'Peoria Rivermen', abbr: 'PEO', c1: '#002F6C', c2: '#C8102E', ovr: 79 },
    { name: 'Huntsville Havoc', abbr: 'HSV', c1: '#C8102E', c2: '#FFB81C', ovr: 79 },
    { name: 'Roanoke Rail Yard Dawgs', abbr: 'ROA', c1: '#041E42', c2: '#FF8200', ovr: 78 },
    { name: 'Pensacola Ice Flyers', abbr: 'PEN', c1: '#005EB8', c2: '#FFFFFF', ovr: 77 }
  ]},
  { id: 'ncaa', name: 'NCAA D1', cost: 1000, unlocked: false, reward: 550, ai: 0.20, teams: [
    { name: 'Minnesota Golden Gophers', abbr: 'MINN', c1: '#7A0019', c2: '#FFCC33', ovr: 87 },
    { name: 'North Dakota Fighting Hawks', abbr: 'UND', c1: '#009A44', c2: '#FFFFFF', ovr: 87 },
    { name: 'Boston College Eagles', abbr: 'BC', c1: '#8A100B', c2: '#B29D6C', ovr: 88 },
    { name: 'Denver Pioneers', abbr: 'DEN', c1: '#8B2332', c2: '#8B6F4E', ovr: 88 },
    { name: 'Michigan Wolverines', abbr: 'MICH', c1: '#00274C', c2: '#FFCB05', ovr: 86 }
  ]},
  { id: 'khl', name: 'KHL', cost: 1200, unlocked: false, reward: 700, ai: 0.21, teams: [
    { name: 'CSKA Moscow', abbr: 'CSK', c1: '#C8102E', c2: '#0033A0', ovr: 89 },
    { name: 'SKA Saint Petersburg', abbr: 'SKA', c1: '#0038A8', c2: '#C8102E', ovr: 89 },
    { name: 'Metallurg Magnitogorsk', abbr: 'MMG', c1: '#041E42', c2: '#FF4C00', ovr: 88 },
    { name: 'Ak Bars Kazan', abbr: 'AKB', c1: '#006747', c2: '#C8102E', ovr: 88 }
  ]}
];

let coins = 1000, activeLg = LEAGUES[0], homeTeam = activeLg.teams[0], awayTeam = activeLg.teams[1];
let inMatch = false, pause = false, hScore = 0, aScore = 0, period = 1, timer = 90;
const $ = id => document.getElementById(id);

function banner(txt, ms = 1600) {
  $('banner').textContent = txt; $('banner').style.opacity = 1;
  setTimeout(() => $('banner').style.opacity = 0, ms);
}

function renderHub() {
  $('coins').textContent = coins;
  $('leagues').innerHTML = '';
  LEAGUES.forEach(lg => {
    const d = document.createElement('div');
    d.className = 'lg-card' + (lg.id === activeLg.id ? ' active' : '') + (!lg.unlocked ? ' locked' : '');
    d.innerHTML = `<div class="lg-name">${lg.name}</div><div class="lg-sub">${lg.unlocked ? 'UNLOCKED (+' + lg.reward + ' 🪙)' : 'LOCKED • ' + lg.cost + ' 🪙'}</div>`;
    d.onclick = () => {
      if (lg.unlocked) { activeLg = lg; populateTeams(); renderHub(); }
      else if (coins >= lg.cost) { coins -= lg.cost; lg.unlocked = true; activeLg = lg; populateTeams(); renderHub(); banner(lg.name + ' UNLOCKED!'); }
      else banner('NEED MORE COINS!');
    };
    $('leagues').appendChild(d);
  });
}

function populateTeams() {
  $('home-sel').innerHTML = ''; $('away-sel').innerHTML = '';
  activeLg.teams.forEach((t, i) => {
    $('home-sel').add(new Option(`${t.name} (${t.abbr})`, i));
    $('away-sel').add(new Option(`${t.name} (${t.abbr})`, i));
  });
  $('home-sel').value = 0; $('away-sel').value = 1;
  syncTeams();
}

function syncTeams() {
  homeTeam = activeLg.teams[$('home-sel').value];
  awayTeam = activeLg.teams[$('away-sel').value];
  $('h-dot').style.background = homeTeam.c1; $('h-info').textContent = `${activeLg.name} • OVR ${homeTeam.ovr}`;
  $('a-dot').style.background = awayTeam.c1; $('a-info').textContent = `${activeLg.name} • OVR ${awayTeam.ovr}`;
}

$('home-sel').onchange = syncTeams;
$('away-sel').onchange = syncTeams;
renderHub();
populateTeams();

// --- THREE.JS 3D ENGINE ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090d16);
const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 200);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.insertBefore(renderer.domElement, document.body.firstChild);

scene.add(new THREE.AmbientLight(0xffffff, 0.65));
const sun = new THREE.DirectionalLight(0xffffff, 0.85);
sun.position.set(15, 35, 20); sun.castShadow = true; scene.add(sun);

const ice = new THREE.Mesh(new THREE.BoxGeometry(48, 0.4, 26), new THREE.MeshStandardMaterial({ color: 0xe6f2ff, roughness: 0.15 }));
ice.position.y = -0.2; ice.receiveShadow = true; scene.add(ice);
[[0, 0.35, 0xdc2626], [-8, 0.3, 0x2563eb], [8, 0.3, 0x2563eb], [-20, 0.2, 0xdc2626], [20, 0.2, 0xdc2626]].forEach(l => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(l[1], 25.6), new THREE.MeshBasicMaterial({ color: l[2] }));
  m.rotation.x = -Math.PI / 2; m.position.set(l[0], 0.01, 0); scene.add(m);
});
const ring = new THREE.Mesh(new THREE.RingGeometry(3.4, 3.65, 36), new THREE.MeshBasicMaterial({ color: 0x2563eb, side: THREE.DoubleSide }));
ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; scene.add(ring);

const bMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc });
const gMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.22 });
[[48.8, 1.3, 0.4, 0, -13.2], [48.8, 1.3, 0.4, 0, 13.2], [0.4, 1.3, 26, -24.2, 0], [0.4, 1.3, 26, 24.2, 0]].forEach(b => {
  const wall = new THREE.Mesh(new THREE.BoxGeometry(b[0], b[1], b[2]), bMat); wall.position.set(b[3], 0.65, b[4]); scene.add(wall);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(b[0], 1.6, b[2] * 0.3), gMat); glass.position.set(b[3], 2.1, b[4]); scene.add(glass);
});

[-20, 20].forEach((gx, i) => {
  const g = new THREE.Group(), pMat = new THREE.MeshStandardMaterial({ color: 0xdc2626 });
  const l = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.6), pMat); l.position.set(0, 0.8, -2.4);
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.6), pMat); r.position.set(0, 0.8, 2.4);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 4.9), pMat); c.rotation.x = Math.PI / 2; c.position.set(0, 1.6, 0);
  const net = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.55, 4.7), new THREE.MeshBasicMaterial({ color: 0x94a3b8, wireframe: true }));
  net.position.set(i === 0 ? -0.75 : 0.75, 0.78, 0);
  g.add(l, r, c, net); g.position.set(gx, 0, 0); scene.add(g);
});

const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.22, 20), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
puck.position.set(0, 0.12, 0); scene.add(puck);
const puckVel = new THREE.Vector3();
let owner = null, players = [], ctrl = 0;

function makeSkater(team, isHome, goalie, x, z) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 1.5, 16), new THREE.MeshStandardMaterial({ color: team.c1 })); body.position.y = 0.85;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 16), new THREE.MeshStandardMaterial({ color: team.c2 })); head.position.y = 1.85;
  const stick = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.15, 1.7), new THREE.MeshStandardMaterial({ color: 0x334155 })); stick.position.set(0.45, 0.2, 0.5);
  const sel = new THREE.Mesh(new THREE.RingGeometry(0.65, 0.85, 24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
  sel.rotation.x = -Math.PI / 2; sel.position.y = 0.03; sel.visible = false;
  g.add(body, head, stick, sel); g.position.set(x, 0, z); scene.add(g);
  return { g, sel, isHome, goalie, home: new THREE.Vector3(x, 0, z) };
}

function buildRoster() {
  players.forEach(p => scene.remove(p.g));
  players = [

makeSkater(homeTeam, true, false, -3, 0), makeSkater(homeTeam, true, false, -6, -6),
makeSkater(homeTeam, true, false, -6, 6), makeSkater(homeTeam, true, true, -19.2, 0),
makeSkater(awayTeam, false, false, 3, 0), makeSkater(awayTeam, false, false, 6, -6),
makeSkater(awayTeam, false, false, 6, 6), makeSkater(awayTeam, false, true, 19.2, 0)
];
ctrl = 0; updateRing();
}
function updateRing() { players.forEach((p, i) => p.sel.visible = (i === ctrl)); }
function resetIce() { puck.position.set(0, 0.12, 0); puckVel.set(0, 0, 0); owner = null; players.forEach(p => p.g.position.copy(p.home)); }
const keys = {};
onkeydown = e => {
keys[e.code] = true;
if (!inMatch || pause) return;
if (e.code === 'Space' && owner === players[ctrl]) {
const s = players[ctrl], dir = new THREE.Vector3(20 - s.g.position.x, 0, -s.g.position.z * 0.4).normalize();
owner = null; puckVel.copy(dir.multiplyScalar(0.85));
}
if (e.code === 'KeyE') {
if (owner === players[ctrl]) {
const nxt = (ctrl + 1) % 3, dir = new THREE.Vector3().subVectors(players[nxt].g.position, puck.position).normalize();
owner = null; puckVel.copy(dir.multiplyScalar(0.6)); ctrl = nxt; updateRing();
} else { ctrl = (ctrl + 1) % 3; updateRing(); }
}
};
onkeyup = e => keys[e.code] = false;
$('play-btn').onclick = () => {
inMatch = true; hScore = aScore = 0; period = 1; timer = 90; pause = false;
$('hub').style.display = 'none'; $('hud').style.display = 'flex'; $('quit').style.display = 'block'; $('hint').style.display = 'block';
$('hud-h-name').textContent = homeTeam.abbr; $('hud-a-name').textContent = awayTeam.abbr;
$('hud-h-dot').style.background = homeTeam.c1; $('hud-a-dot').style.background = awayTeam.c1;
syncHUD(); buildRoster(); resetIce(); banner(${activeLg.name} PUCK DROP!);
};
$('quit').onclick = () => {
inMatch = false; $('hud').style.display = 'none'; $('quit').style.display = 'none'; $('hint').style.display = 'none';
$('hub').style.display = 'flex'; renderHub();
};
function syncHUD() {
$('hud-h-score').textContent = hScore; $('hud-a-score').textContent = aScore;
$('period').textContent = ['1ST PERIOD', '2ND PERIOD', '3RD PERIOD'][period - 1];
$('timer').textContent = 0${Math.floor(timer / 60)}:${String(timer % 60).padStart(2, '0')};
}
setInterval(() => {
if (!inMatch || pause) return;
if (--timer <= 0) {
if (period < 3) { period++; timer = 90; resetIce(); banner('PERIOD ' + period); }
else {
const win = hScore > aScore, pay = win ? activeLg.reward : 50; coins += pay;
banner(win ? VICTORY! +${pay} COINS : FINAL • +${pay} COINS, 2400);
setTimeout(() => $('quit').click(), 2500);
}
}
syncHUD();
}, 1000);
function goal(isHome) {
if (pause) return; pause = true;
if (isHome) hScore++; else aScore++; syncHUD();
banner((isHome ? homeTeam.abbr : awayTeam.abbr) + ' GOAL!');
setTimeout(() => { resetIce(); pause = false; }, 1700);
}
function animate() {
requestAnimationFrame(animate);
if (inMatch && !pause) {
const me = players[ctrl], mv = new THREE.Vector3();
if (keys['KeyW'] || keys['ArrowUp']) mv.z -= 1;
if (keys['KeyS'] || keys['ArrowDown']) mv.z += 1;
if (keys['KeyA'] || keys['ArrowLeft']) mv.x -= 1;
if (keys['KeyD'] || keys['ArrowRight']) mv.x += 1;
if (mv.lengthSq() > 0) {
mv.normalize().multiplyScalar((keys['ShiftLeft'] || keys['ShiftRight']) ? 0.25 : 0.18);
me.g.position.add(mv); me.g.rotation.y = Math.atan2(mv.x, mv.z);
}
players.forEach((p, i) => {
if (i === ctrl) return;
if (p.goalie) { p.g.position.z += (THREE.MathUtils.clamp(puck.position.z, -2.1, 2.1) - p.g.position.z) * 0.12; return; }
const tgt = new THREE.Vector3();
if (p.isHome) tgt.set(THREE.MathUtils.clamp(puck.position.x - 4, -18, 17), 0, THREE.MathUtils.clamp(p.home.z + puck.position.z * 0.35, -11, 11));
else if (owner === p) {
tgt.set(-18.5, 0, Math.sin(Date.now() * 0.003 + i) * 2.5);
if (p.g.position.x < -10 && Math.random() < 0.03) {
owner = null; puckVel.set(-20 - p.g.position.x, 0, (Math.random() - 0.5) * 3 - p.g.position.z).normalize().multiplyScalar(0.58);
}
} else { tgt.copy(puck.position); if (i === 5) tgt.z -= 3; if (i === 6) tgt.z += 3; }
const d = new THREE.Vector3().subVectors(tgt, p.g.position); d.y = 0;
if (d.length() > 0.4) { d.normalize().multiplyScalar(activeLg.ai); p.g.position.add(d); p.g.rotation.y = Math.atan2(d.x, d.z); }
});
players.forEach(p => { p.g.position.x = THREE.MathUtils.clamp(p.g.position.x, -23, 23); p.g.position.z = THREE.MathUtils.clamp(p.g.position.z, -12, 12); });
if (owner) {
puck.position.set(owner.g.position.x + Math.sin(owner.g.rotation.y) * 0.9, 0.12, owner.g.position.z + Math.cos(owner.g.rotation.y) * 0.9);
players.forEach(o => { if (o !== owner && o.isHome !== owner.isHome && o.g.position.distanceTo(puck.position) < 0.95 && Math.random() < 0.08) owner = o; });
} else {
puck.position.add(puckVel); puckVel.multiplyScalar(0.985);
if (puckVel.length() < 0.45) {
for (const p of players) {
if (p.g.position.distanceTo(puck.position) < 1.05) {
if (p.goalie) { puckVel.set(p.isHome ? 0.35 : -0.35, 0, (Math.random() - 0.5) * 0.3); }
else { owner = p; if (p.isHome) { ctrl = players.indexOf(p); updateRing(); } }
break;
}
}
}
}
if (Math.abs(puck.position.z) < 2.35) {
if (puck.position.x >= 20 && puck.position.x <= 21.5) goal(true);
else if (puck.position.x <= -20 && puck.position.x >= -21.5) goal(false);
}
if (puck.position.z < -12.4 || puck.position.z > 12.4) { puck.position.z = THREE.MathUtils.clamp(puck.position.z, -12.4, 12.4); puckVel.z *= -0.8; }
if (puck.position.x < -23.4 || puck.position.x > 23.4) { puck.position.x = THREE.MathUtils.clamp(puck.position.x, -23.4, 23.4); puckVel.x *= -0.8; }
camera.position.x += (puck.position.x * 0.42 - camera.position.x) * 0.06;
camera.position.set(camera.position.x, 22, 28);
camera.lookAt(puck.position.x * 0.25, 0, puck.position.z * 0.2);
} else {
const t = Date.now() * 0.0003;
camera.position.set(Math.sin(t) * 28, 22, Math.cos(t) * 28);
camera.lookAt(0, 0, 0);
}
renderer.render(scene, camera);
}
onresize = () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); };
animate();

*(Note: After committing both files on GitHub, wait ~30 seconds and do a hard refresh with **`Ctrl + Shift + R`** or **`Cmd + Shift + R`** on your GitHub Pages site so your browser doesn't load the old cached version.)*

