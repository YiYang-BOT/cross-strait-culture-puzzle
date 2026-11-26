/* ============================================================
   河山为卷 · 两岸同心  —  交互逻辑
   ============================================================ */

const LEVELS = [
  {
    id: 1,
    name: '黄河画卷',
    size: 3,
    image: 'assets/level1-yellowriver.png',
    badge: '简单',
    badgeClass: 'easy',
    desc: '从雪域河源到万里入海，九块碎片串起母亲河的征程，也藏着"塞上江南"的宁夏故事。',
    winIntro: '黄河自青藏高原奔涌而下，穿峡谷、越平原、润宁夏、归大海。她不仅是灌溉万顷良田的母亲河，更是串联起中华文明与各民族交往交融的脉动。九块碎片合拢，是一条河，也是一部流动华夏史。',
    winWish: '黄河之水天上来，两岸同心向未来。愿母亲河见证中华儿女血脉相连、团圆与共。',
    stories: [
      { title: '黄河源头 · 雪域河源', text: '黄河自青藏高原发源，涓涓细流慢慢汇聚，开启万里征程，是母亲河故事的起点。' },
      { title: '高山峡谷 · 黄土高原', text: '大河穿行黄土群山，流水刻出千沟万壑，厚重黄土孕育了古老华夏文明。' },
      { title: '塞上江南 · 宁夏平原', text: '黄河水流经宁夏，滋养万顷良田，荒漠之中生出绿洲，人称塞上江南。' },
      { title: '古佛塔 · 丝路驼队', text: '丝路沿黄河铺展，驼队穿行荒漠，各地文化在此相遇交融。' },
      { title: '黄河主河道', text: '九曲黄河缓缓流淌，河水滋养沿岸万物，是哺育我们的母亲河。' },
      { title: '丹霞地貌', text: '风和流水雕琢出彩霞般的红岩山峦，静静守望着奔流不息的黄河。' },
      { title: '宁夏枸杞 · 长红枣果树', text: '黄河水、充足日照，培育出饱满枸杞与修长宁夏长红枣，是土地馈赠的特产。' },
      { title: '河畔湿地良田', text: '岸边芦苇丛生、飞鸟栖息，水土和睦，庄稼生长，人与自然和谐相伴。' },
      { title: '黄河入海口', text: '跨越万里的黄河奔赴大海，河海相拥，大河生生不息。' }
    ]
  },
  {
    id: 2,
    name: '贺兰岩画',
    size: 3,
    image: 'assets/level2-helan.svg',
    badge: '中等',
    badgeClass: 'mid',
    desc: '太阳神、狩猎、岩羊与驼队——刻在贺兰山岩石上的史前画廊，记录着万年之前的生活与想象。',
    winIntro: '贺兰山岩画横跨万年，先民以石为纸、以石为笔，刻下太阳神、狩猎、放牧与舞蹈。这里曾是北方游牧与农耕文明交汇的走廊，一笔一画都是各民族共同记忆的刻痕。',
    winWish: '石刻无言，山河有证。愿两岸同胞如岩画中的先民一般，同源而生、同心而行，共写中华新篇。',
    stories: [
      { title: '太阳神', text: '岩画中的太阳神目光穿越千年，是先民对光明与生命最朴素的礼赞。' },
      { title: '狩猎图', text: '猎人持弓围猎，记录着先民与山林共生、向自然索取生存的古老日常。' },
      { title: '岩羊群', text: '峭壁上的岩羊灵动矫健，是先民眼中坚韧与自由的象征。' },
      { title: '丝路驼队', text: '驼铃响过贺兰山口，丝绸之路在此留下东西方文明交融的印记。' },
      { title: '手印', text: '先民以手印钤刻岩石，留下穿越万年的"我来过"的古老签名。' },
      { title: '舞者', text: '列队起舞的人形，再现祭祀与节庆中的欢腾，寄托着对丰收的祈愿。' },
      { title: '鹿与羊', text: '温驯的鹿与羊，承载着先民对丰饶牧场、安宁生活的深深向往。' },
      { title: '车马图', text: '车轮与马队勾勒出古代交通、征战与往来的珍贵记忆。' },
      { title: '贺兰山岩面', text: '贺兰山岩画是刻在石头上的史前画廊，见证中华大地多元文化的绵延不息。' }
    ]
  },
  {
    id: 3,
    name: '西夏 · 回族纹样',
    size: 4,
    image: 'assets/level3-patterns.svg',
    badge: '进阶',
    badgeClass: 'hard',
    desc: '西夏文的方正、八宝纹的吉祥、伊斯兰几何的秩序——交相辉映的纹样，是多元一体中华文明的生动注脚。',
    winIntro: '西夏纹样融汇中原与西域风韵，回族传统纹样则以几何与花卉见长。青蓝与鎏金之间，是不同民族审美彼此借鉴、相映成趣的见证——各美其美，美美与共。',
    winWish: '纹样相融，如两岸同心。愿中华多元文化在交流中生生不息，两岸同胞共赏文明之美、携手同行。',
    stories: [
      { title: '西夏文创制', text: '西夏文创制于李元昊时期，方整笔画间藏着党项民族智慧与中华文化的深厚渊源。' },
      { title: '八宝纹', text: '八宝纹寓意吉祥圆满，是丝绸之路多元文化交融的结晶。' },
      { title: '莲花纹', text: '莲花出淤泥而不染，在回族装饰艺术中象征纯洁与美好。' },
      { title: '八角星纹', text: '八角星纹源自伊斯兰几何美学，与中式纹样相映成趣。' },
      { title: '回纹', text: '回纹连绵不断，寓意生生不息、福寿绵长。' },
      { title: '几何拼花', text: '几何拼花讲究对称与秩序，体现回族人民独特的审美意趣。' },
      { title: '宝相花', text: '宝相花集百花之美，是唐代以来中华装饰艺术的经典母题。' },
      { title: '卷草纹', text: '卷草纹舒展流畅，如春风拂过，连接起不同文明的想象。' },
      { title: '大夏气象', text: '西夏装饰融合中原与西域风格，形成独具特色的"大夏气象"。' },
      { title: '青蓝主调', text: '青蓝主调常见于回族建筑与织物，宁静深邃，映照西北的辽阔天空。' },
      { title: '金色边饰', text: '金色边饰勾勒纹样轮廓，尽显工匠的精心与巧思。' },
      { title: '对称布局', text: '对称布局体现"中正和谐"之美，也呼应着两岸同心的主题。' },
      { title: '团花纹', text: '团花圆满团聚，寄托着家家户户对团圆的心愿。' },
      { title: '菱形格', text: '菱形格纹层层嵌套，象征天地交泰、四通八达。' },
      { title: '回漢交融', text: '各民族纹样彼此借鉴、相互融合，是民族团结的生动注脚。' },
      { title: '纹样新生', text: '古老纹样走进数字时代，在指尖拼合中焕发新的生命力。' }
    ]
  },
  {
    id: 4,
    name: '两岸同心',
    size: 4,
    image: 'assets/level4-unity.svg',
    badge: '挑战',
    badgeClass: 'final',
    desc: '青山相对，光桥相连，双环相扣。以图载道，在拼合中读懂"同根同源，同心同行"的深意。',
    winIntro: '海峡隔不断山水的呼应，岁月冲淡不了同源的记忆。"两岸同心"以青山、光桥、双环与祥云为语汇，诉说两岸同胞血脉相连、文化同源的深情。',
    winWish: '同根同源，同心同行。愿两岸同胞携手并进，共圆中华民族伟大复兴的梦想。',
    stories: [
      { title: '两岸青山', text: '海峡两岸青山相对，山海虽隔，根脉永远相连。' },
      { title: '同心光桥', text: '一道光桥连接两岸，象征沟通、理解与携手同行。' },
      { title: '两岸同心', text: '四个大字寄托着血脉相连、同心共圆的美好心愿。' },
      { title: '双环相扣', text: '双环相扣，你中有我、我中有你，寓意命运与共。' },
      { title: '仙鹤', text: '仙鹤展翅，衔来吉祥与祝福，飞越山海传递思念。' },
      { title: '浪花', text: '潮起潮落间，层层浪花诉说着两岸共同的海洋记忆。' },
      { title: '祥云', text: '祥云舒卷，是中华文明共有的吉祥符号，飘过山海，福泽两岸。' },
      { title: '朱红印章', text: '朱红印章落下，是对团圆与认同最庄重的承诺。' },
      { title: '连绵山峦', text: '连绵的山峦如脊梁，撑起两岸同胞共同的家园。' },
      { title: '一湾海峡水', text: '一湾海峡水，载不动的乡愁，隔不断的亲情。' },
      { title: '和', text: '一个"和"字，道尽两岸相处之道与美好愿景。' },
      { title: '融', text: '一个"融"字，寓意文化交融、心灵契合。' },
      { title: '同根同源', text: '同根同源，两岸同胞共承中华文化的基因。' },
      { title: '同心同行', text: '同心同行，携手面向未来，共创美好明天。' },
      { title: '金线装帧', text: '金丝勾勒的边框，将两岸故事装帧成一幅完整的画卷。' },
      { title: '团圆月光', text: '同一轮明月照两岸，团圆是心底最深的牵挂。' }
    ]
  }
];

/* ================= 状态 ================= */
const state = {
  level: null,
  tiles: [],
  solved: new Set(),
  selected: null,
  steps: 0,
  seconds: 0,
  timer: null,
  started: false,
  finished: false,
  queue: [],
  modalOpen: false,
  collected: []
};

const $ = (id) => document.getElementById(id);
const pages = () => document.querySelectorAll('.page');

/* ================= 页面导航 ================= */
function showPage(id){
  if(state.timer && id !== 'game'){ clearInterval(state.timer); state.timer = null; }
  if($('page-' + id).classList.contains('active')) return;
  pages().forEach(p => p.classList.remove('active'));
  $('page-' + id).classList.add('active');
  if(id === 'levels') renderLevels();
  window.scrollTo({top:0,behavior:'auto'});
  const hash = '#/' + id;
  if(location.hash !== hash) history.replaceState(null, '', hash);
}

function go(id){
  showPage(id);
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-go]');
  if(t) go(t.dataset.go);
});

$('gateBtn').addEventListener('click', () => go('levels'));
$('startBtn').addEventListener('click', () => go('levels'));
$('aboutBtn').addEventListener('click', () => go('about'));

/* ================= 选关页 ================= */
function renderLevels(){
  const grid = $('levelGrid');
  grid.innerHTML = '';
  LEVELS.forEach(lv => {
    const best = localStorage.getItem('huacan_best_' + lv.id);
    const card = document.createElement('article');
    card.className = 'level-card';
    card.innerHTML = `
      <div class="level-thumb">
        <img src="${lv.image}" alt="${lv.name}">
        <span class="level-badge ${lv.badgeClass}">第 ${lv.id} 关 · ${lv.badge}</span>
      </div>
      <div class="level-body">
        <h3 class="level-name">${lv.name}</h3>
        <div class="level-meta"><span>${lv.size} × ${lv.size} 拼图</span><span>${lv.stories.length} 张文化卡</span></div>
        <p class="level-desc">${lv.desc}</p>
        <div class="level-bottom">
          <span class="level-record">${best ? '最佳 ' + best + ' 步' : '尚未通关'}</span>
          <button class="level-go" data-level="${lv.id}">开始拼图 →</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
  grid.querySelectorAll('[data-level]').forEach(btn => {
    btn.addEventListener('click', () => startLevel(Number(btn.dataset.level)));
  });
}

/* ================= 游戏 ================= */
function startLevel(id){
  const lv = LEVELS.find(l => l.id === id);
  if(!lv) return;
  state.level = lv;
  resetGameState();
  setupBoard();
  $('gameLevelTitle').textContent = lv.name;
  $('gameLevelSub').textContent = lv.badge + ' · ' + lv.size + '×' + lv.size + ' 拼图';
  $('previewImg').src = lv.image;
  $('previewCaption').textContent = lv.name;
  go('game');
}

function resetGameState(){
  if(state.timer){ clearInterval(state.timer); state.timer = null; }
  state.solved.clear();
  state.selected = null;
  state.steps = 0;
  state.seconds = 0;
  state.started = false;
  state.finished = false;
  state.queue = [];
  state.collected = [];
  state.modalOpen = false;
  $('storyModal').classList.remove('show');
  $('winModal').classList.remove('show');
  updateStats();
  renderStoryList();
}

function shuffledTiles(n){
  const total = n * n;
  let arr;
  do {
    arr = Array.from({length:total}, (_, i) => i);
    for(let i = total - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while(arr.some((v, i) => v === i)); // 确保开局没有已归位的碎片
  return arr;
}

function setupBoard(){
  const lv = state.level, n = lv.size;
  state.tiles = shuffledTiles(n);
  const board = $('puzzleBoard');
  board.style.setProperty('--n', n);
  board.innerHTML = '';
  state.tiles.forEach((orig, pos) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile';
    tile.dataset.pos = pos;
    tile.setAttribute('aria-label', '碎片 ' + (pos + 1));
    paintTile(tile, orig, n);
    tile.addEventListener('click', () => onTileClick(pos));
    board.appendChild(tile);
  });
  updateStats();
}

function paintTile(tile, orig, n){
  const col = orig % n, row = Math.floor(orig / n);
  tile.style.backgroundImage = `url("${state.level.image}")`;
  tile.style.backgroundPosition = `${(col / (n - 1)) * 100}% ${(row / (n - 1)) * 100}%`;
}

function onTileClick(pos){
  if(state.modalOpen || state.finished) return;
  if(!state.started){ state.started = true; startTimer(); }

  if(state.selected === null){
    state.selected = pos;
    markSelected();
    return;
  }
  if(state.selected === pos){
    state.selected = null;
    markSelected();
    return;
  }

  const a = state.selected, b = pos;
  [state.tiles[a], state.tiles[b]] = [state.tiles[b], state.tiles[a]];
  state.selected = null;
  state.steps++;

  // 重新绘制两块碎片
  const board = $('puzzleBoard');
  const n = state.level.size;
  paintTile(board.children[a], state.tiles[a], n);
  paintTile(board.children[b], state.tiles[b], n);
  board.children[a].classList.add('tile-fall');
  board.children[b].classList.add('tile-fall');
  setTimeout(() => {
    board.children[a].classList.remove('tile-fall');
    board.children[b].classList.remove('tile-fall');
  }, 360);

  checkSolved(a, b);
  markSelected();
  updateStats();
}

function markSelected(){
  const board = $('puzzleBoard');
  Array.from(board.children).forEach((tile, i) => {
    tile.classList.toggle('selected', i === state.selected);
  });
}

function checkSolved(a, b){
  const n = state.level.size;
  // 先移除已不再归位的标记
  state.tiles.forEach((orig, pos) => {
    if(orig !== pos) state.solved.delete(pos);
  });
  // 新归位的碎片 -> 入队故事卡
  [a, b].forEach(pos => {
    if(state.tiles[pos] === pos && !state.solved.has(pos)){
      state.solved.add(pos);
      paintTile($('puzzleBoard').children[pos], pos, n);
      $('puzzleBoard').children[pos].classList.add('correct-flash');
      setTimeout(() => $('puzzleBoard').children[pos].classList.remove('correct-flash'), 620);
      const s = state.level.stories[pos];
      state.queue.push({type:'story', pos, story:s});
    }
  });
  if(state.solved.size === n * n && !state.finished){
    state.finished = true;
    if(state.timer){ clearInterval(state.timer); state.timer = null; }
    const key = 'huacan_best_' + state.level.id;
    const prev = Number(localStorage.getItem(key)) || Infinity;
    if(state.steps < prev) localStorage.setItem(key, String(state.steps));
    state.queue.push({type:'win'});
  }
  processQueue();
}

function startTimer(){
  state.timer = setInterval(() => {
    state.seconds++;
    $('timerVal').textContent = formatTime(state.seconds);
  }, 1000);
}

function formatTime(s){
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const sec = String(s % 60).padStart(2, '0');
  return m + ':' + sec;
}

function updateStats(){
  const n = state.level ? state.level.size * state.level.size : 9;
  $('timerVal').textContent = formatTime(state.seconds);
  $('stepsVal').textContent = state.steps;
  $('solvedVal').textContent = state.solved.size + '/' + n;
  $('storyCount').textContent = state.collected.length + ' 张';
}

function renderStoryList(){
  const list = $('storyList');
  if(state.collected.length === 0){
    list.innerHTML = '<p class="story-empty">拼好碎片后，故事会在这里点亮…</p>';
    return;
  }
  list.innerHTML = state.collected.map(c =>
    `<div class="story-item"><b>${c.title}</b>${c.text}</div>`
  ).reverse().join('');
}

/* ================= 弹窗队列 ================= */
function processQueue(){
  if(state.modalOpen || state.queue.length === 0) return;
  const item = state.queue.shift();
  state.modalOpen = true;
  if(item.type === 'story') showStoryModal(item);
  else showWinModal();
}

function showStoryModal(item){
  $('storyIndex').textContent = `第 ${item.pos + 1} 块 / 共 ${state.level.size * state.level.size} 块`;
  $('storyTitle').textContent = item.story.title;
  $('storyText').textContent = item.story.text;
  state.collected.push(item.story);
  renderStoryList();
  updateStats();
  $('storyModal').classList.add('show');
}

$('storyNextBtn').addEventListener('click', () => {
  $('storyModal').classList.remove('show');
  state.modalOpen = false;
  processQueue();
});

function showWinModal(){
  const lv = state.level;
  $('winSub').textContent = lv.name + ' · 拼合完成';
  $('winCulture').textContent = lv.winIntro;
  $('winWish').textContent = lv.winWish;
  $('winStat').textContent = `用时 ${formatTime(state.seconds)}  ·  步数 ${state.steps}  ·  收集 ${state.collected.length} 张文化卡`;
  $('winModal').classList.add('show');
}

$('winReplayBtn').addEventListener('click', () => {
  $('winModal').classList.remove('show');
  state.modalOpen = false;
  startLevel(state.level.id);
});

$('winBackBtn').addEventListener('click', () => {
  $('winModal').classList.remove('show');
  state.modalOpen = false;
  go('levels');
});

$('resetBtn').addEventListener('click', () => {
  if(!state.level) return;
  startLevel(state.level.id);
});
$('gameBackBtn').addEventListener('click', () => go('levels'));

/* ================= 启动 ================= */
renderLevels();
const initial = location.hash.replace('#/', '') || 'home';
showPage(['home','levels','game','about'].includes(initial) && initial !== 'game' ? initial : 'home');
