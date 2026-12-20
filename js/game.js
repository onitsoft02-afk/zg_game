/* ============================================================
   BIO TOWER: 2D Pixel-Art Top-Down Survival RPG Engine
   ============================================================ */

(() => {
  const T = window.TILE_SIZE; // 40px
  const CANVAS_W = 960;
  const CANVAS_H = 600;

  // DOM References
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const hudTopLeft = document.getElementById('hud-top-left');
  const hudTopRight = document.getElementById('hud-top-right');
  const minimapPanel = document.getElementById('minimap-panel');
  const objectivePanel = document.getElementById('objective-panel');
  const miniCanvas = document.getElementById('minimap-canvas');
  const miniCtx = miniCanvas.getContext('2d');
  miniCtx.imageSmoothingEnabled = false;
  const bossHud = document.getElementById('boss-hud');
  const interactPrompt = document.getElementById('interact-prompt');
  const interactText = document.getElementById('interact-text');
  const toastContainer = document.getElementById('toast-container');

  const dialogueBox = document.getElementById('dialogue-box');
  const dialoguePortrait = document.getElementById('dialogue-portrait');
  const dialogueSpeaker = document.getElementById('dialogue-speaker');
  const dialogueText = document.getElementById('dialogue-text');

  const inventoryModal = document.getElementById('inventory-modal');
  const titleScreen = document.getElementById('title-screen');
  const introScreen = document.getElementById('intro-screen');
  const floorTransition = document.getElementById('floor-transition');
  const gameoverScreen = document.getElementById('gameover-screen');
  const endingScreen = document.getElementById('ending-screen');

  // Weapon & Item Metadata (7 Weapons: Knife, Baseball Bat, Spear, Pistol, Shotgun, Rifle, Debris)
  const WEAPON_ORDER = ['knife', 'bat', 'spear', 'pistol', 'shotgun', 'rifle', 'debris'];
  const WEAPON_DEFS = {
    knife:   { id: 'knife',   key: '1', name: '칼',       sprite: 'item_knife',   dmg: 24, cd: 0.23, range: 54,  sp: 4,  desc: '빠른 근접 베기 공격' },
    bat:     { id: 'bat',     key: '2', name: '야구 빠따', sprite: 'item_bat',     dmg: 38, cd: 0.44, range: 68,  sp: 9,  stun: 0.55, desc: '강력한 광역 스윙 + 큰 넉백 & 기절!' },
    spear:   { id: 'spear',   key: '3', name: '창',       sprite: 'item_spear',   dmg: 34, cd: 0.38, range: 94,  sp: 8,  desc: '긴 사거리 관통 찌르기 + 넉백' },
    pistol:  { id: 'pistol',  key: '4', name: '권총',     sprite: 'item_pistol',  dmg: 44, cd: 0.25, range: 470, sp: 2,  ammoCost: 1, desc: '4층 획득! 정확하고 탄약 효율 좋은 권총' },
    shotgun: { id: 'shotgun', key: '5', name: '샷건',     sprite: 'item_shotgun', dmg: 28, cd: 0.60, range: 290, sp: 5,  ammoCost: 2, pellets: 5, desc: '4~5층 획득! 5발 산탄 광역 폭딜 (탄약 2발)' },
    rifle:   { id: 'rifle',   key: '6', name: '돌격소총', sprite: 'item_rifle',   dmg: 34, cd: 0.12, range: 500, sp: 2,  ammoCost: 1, desc: '4~5층 획득! 초고속 연사 화력' },
    debris:  { id: 'debris',  key: '7', name: '건물조각', sprite: 'item_debris',  dmg: 28, cd: 0.38, range: 260, sp: 4,  desc: '부서진 건물 조각 투척 (좀비 기절!)' }
  };

  const FOOD_DEFS = {
    lunchbox: { id: 'lunchbox', name: '도시락',   sprite: 'item_lunchbox', hp: 60, sp: 35, desc: 'HP +60, SP +35 회복' },
    can:      { id: 'can',      name: '통조림',   sprite: 'item_can',      hp: 40, sp: 20, desc: 'HP +40, SP +20 회복' },
    water:    { id: 'water',    name: '생수',     sprite: 'item_water',    hp: 28, sp: 100, desc: 'HP +28, SP 완전 회복' },
    medkit:   { id: 'medkit',   name: '구급상자', sprite: 'item_medkit',   hp: 95, sp: 50, desc: 'HP +95 대량 회복' }
  };

  // Balanced Zombie Stats (fair & responsive human vs zombie combat!)
  const ENEMY_DEFS = {
    zombie:   { name: '좀비',      sprite: 'zombie',   sheet: 'zombie',          scale: 1.48, hp: 70,  speed: 72,  dmg: 10, xp: 24, aggro: 220, size: 34, color: '#8ac96b' },
    shambler: { name: '비틀 좀비', sprite: 'zombie',   sheet: 'zombie_shambler', scale: 1.36, hp: 75,  speed: 74,  dmg: 11, xp: 26, aggro: 225, size: 34, color: '#999473' },
    crawler:  { name: '크롤러',    sprite: 'zombie',   sheet: 'zombie_crawler',  scale: 1.18, hp: 55,  speed: 64,  dmg: 8,  xp: 22, aggro: 215, size: 32, color: '#7ea872' },
    charger:  { name: '돌진 좀비', sprite: 'infected', sheet: 'zombie_charger',  scale: 1.44, hp: 100, speed: 112, dmg: 14, xp: 36, aggro: 260, size: 34, color: '#73b868' },
    infected: { name: '감염자',    sprite: 'infected', sheet: 'zombie',          scale: 1.48, hp: 85,  speed: 104, dmg: 12, xp: 32, aggro: 255, size: 34, color: '#5eff63', filter: 'hue-rotate(28deg) saturate(1.9) brightness(1.14)' },
    zsoldier: { name: '군인 좀비', sprite: 'zsoldier', sheet: 'zombie',          scale: 1.52, hp: 135, speed: 84,  dmg: 15, xp: 48, aggro: 255, size: 36, color: '#6b9459', filter: 'saturate(0.75) brightness(0.84) contrast(1.18)' },
    brute:    { name: '거대 브루트', sprite: 'brute',  sheet: 'zombie_brute',    scale: 1.55, hp: 240, speed: 64,  dmg: 20, xp: 90, aggro: 280, size: 46, color: '#82bf7a' }
  };

  const SOLID_TILES = new Set(['#', 'T', 'K', 'B', 'D', 'R', '_']);
  const BULLET_BLOCK_TILES = new Set(['#', 'K', 'R', '_']); // Bullets fly over tables, beds, low concrete slabs
  const WALL_BLOCK_TILES = new Set(['#', '_']);            // Strict solid walls (blocks ALL contact & melee!)
  const MELEE_BLOCK_TILES = new Set(['#', 'K', 'R', '_']); // Solid walls, tall shop shelves, thick rubble block melee swings!

  // Pre-rendered UI icon data URLs
  const ICON_URLS = {};
  ['item_knife', 'item_bat', 'item_spear', 'item_pistol', 'item_shotgun', 'item_rifle', 'item_gun', 'item_debris', 'item_lunchbox', 'item_can', 'item_water', 'item_medkit', 'item_ammo']
    .forEach(k => { ICON_URLS[k] = SPRITES.toDataURL(k, 32); });

  // Intro Story Slides
  const INTRO_SLIDES = [
    {
      tag: 'PROLOGUE 1 / 3 — 광기의 실험',
      text: '어느 날 밤, 어떤 한 과학자가 금지된 생체 변이 실험을 해보려고 5층 빌딩의 환기구에 정체불명의 약물 테러를 감행했다.',
      scene: 0
    },
    {
      tag: 'PROLOGUE 2 / 3 — 빌딩 봉쇄',
      text: '실험은 끔찍할 정도로 성공해버렸다. 순식간에 빌딩 안의 사람들이 좀비와 감염자로 변이했고, 5층 빌딩은 빠져나올 수 없는 위험지대가 되었다.',
      scene: 1
    },
    {
      tag: 'PROLOGUE 3 / 3 — 탈출을 향한 생존',
      text: '1층의 식당과 상점가에서 간신히 정신을 차린 당신. 5층을 돌파해 옥상의 구조 헬기를 타야만 살 수 있다. 과연 이 빌딩을 탈출할 수 있을까?',
      scene: 2
    }
  ];

  // Global Game State
  let state = 'TITLE'; // TITLE, INTRO, PLAYING, DIALOGUE, INVENTORY, HELP, TRANSITION, GAMEOVER, ENDING
  let prevPlayState = 'PLAYING';
  let floorIdx = 0;
  let floorData = null;
  let mapRows = [];
  let mapW = 0;
  let mapH = 0;

  let player = null;
  let enemies = [];
  let npcs = [];
  let worldItems = [];
  let crates = [];
  let notes = [];
  let boss = null;
  let bossTriggered = false;
  let bossDefeated = false;

  let projectiles = [];
  let slashEffects = [];
  let particles = [];
  let acidPools = [];
  let floatingTexts = [];
  let afterimages = [];
  let corpses = [];

  let camera = { x: 0, y: 0, shake: 0 };
  let keys = {};
  let mouse = { x: CANVAS_W / 2, y: CANVAS_H / 2, down: false };
  let gameTime = 0;
  let playSeconds = 0;
  let introSlideIdx = 0;
  let cutsceneTick = 0;

  let dialogueQueue = [];
  let dialogueMeta = { speaker: '', portrait: 'civilian_a', onDone: null };
  let activeInteractTarget = null;
  let transitionTimer = 0;
  let storyLog = [];
  let showMinimap = false;
  let showObjective = false;

  // ---------- UTILITY HELPERS ----------

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function dist(ax, ay, bx, by) { return Math.hypot(bx - ax, by - ay); }

  function tileAt(tx, ty) {
    if (ty < 0 || ty >= mapH || tx < 0 || tx >= mapW) return '#';
    return mapRows[ty][tx];
  }

  function isTileWalkable(tx, ty) {
    return !SOLID_TILES.has(tileAt(tx, ty));
  }

  function findNearestWalkable(tx, ty) {
    if (isTileWalkable(tx, ty)) return { x: tx * T + T / 2, y: ty * T + T / 2 };
    for (let r = 1; r <= 4; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (isTileWalkable(tx + dx, ty + dy)) {
            return { x: (tx + dx) * T + T / 2, y: (ty + dy) * T + T / 2 };
          }
        }
      }
    }
    return { x: tx * T + T / 2, y: ty * T + T / 2 };
  }

  function rectCollidesMap(cx, cy, halfW, halfH) {
    const left = Math.floor((cx - halfW) / T);
    const right = Math.floor((cx + halfW) / T);
    const top = Math.floor((cy - halfH) / T);
    const bottom = Math.floor((cy + halfH) / T);
    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        if (SOLID_TILES.has(tileAt(tx, ty))) return true;
      }
    }
    return false;
  }

  function moveWithSlide(entity, dx, dy, halfW, halfH) {
    let moved = false;
    if (dx !== 0) {
      if (!rectCollidesMap(entity.x + dx, entity.y, halfW, halfH)) {
        entity.x += dx;
        moved = true;
      }
    }
    if (dy !== 0) {
      if (!rectCollidesMap(entity.x, entity.y + dy, halfW, halfH)) {
        entity.y += dy;
        moved = true;
      }
    }
    return moved;
  }

  function hasLineOfSight(ax, ay, bx, by, blockSet = BULLET_BLOCK_TILES) {
    const steps = Math.max(4, Math.ceil(dist(ax, ay, bx, by) / 8));
    for (let i = 1; i <= steps; i++) {
      const px = ax + ((bx - ax) * i) / steps;
      const py = ay + ((by - ay) * i) / steps;
      if (blockSet.has(tileAt(Math.floor(px / T), Math.floor(py / T)))) return false;
    }
    return true;
  }

  function showToast(msg, variant = '') {
    const el = document.createElement('div');
    el.className = 'toast' + (variant ? ' ' + variant : '');
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function addFloatingText(x, y, text, color = '#ffffff', size = 13) {
    floatingTexts.push({ x, y, text, color, size, life: 0.85, maxLife: 0.85 });
  }

  function spawnParticles(x, y, color, count = 8, speed = 110, size = 4) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (0.3 + Math.random() * 0.7) * speed;
      particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        color,
        size: size + (Math.random() < 0.4 ? 2 : 0),
        life: 0.25 + Math.random() * 0.35,
        maxLife: 0.6
      });
    }
  }

  function addStoryEntry(title, text) {
    if (!storyLog.some(e => e.title === title)) {
      storyLog.push({ title, text });
    }
  }

  // ---------- PLAYER INITIALIZATION & RPG PROGRESSION ----------

  function createFreshPlayer() {
    return {
      x: 100,
      y: 100,
      hp: 120,
      maxHp: 120,
      sp: 100,
      maxSp: 100,
      level: 1,
      xp: 0,
      xpNext: 60,
      baseAtk: 0,
      kills: 0,
      foodsUsed: 0,
      ammo: 0,
      weapons: {
        knife: true,
        bat: false,
        spear: false,
        pistol: false,
        shotgun: false,
        rifle: false,
        debris: 2
      },
      equipped: 'knife',
      foods: {
        lunchbox: 0,
        can: 1,
        water: 1,
        medkit: 0
      },
      facingX: 1,
      aimAngle: 0,
      attackCd: 0,
      attackAnim: 0,
      attackAnimKind: 'melee',
      dashTimer: 0,
      dashCd: 0,
      dashVx: 0,
      dashVy: 0,
      invuln: 0,
      hurtFlash: 0,
      walkAnim: 0,
      moving: false,
      companions: [],
      infectedCivilians: 0,
      infectedNpcIds: []
    };
  }

  function gainXp(amount) {
    player.xp += amount;
    while (player.xp >= player.xpNext) {
      player.xp -= player.xpNext;
      player.level++;
      player.xpNext = Math.floor(player.xpNext * 1.38 + 25);
      player.maxHp += 15;
      player.hp = player.maxHp;
      player.sp = player.maxSp;
      player.baseAtk += 3;
      SFX.levelUp();
      addFloatingText(player.x, player.y - 26, `LEVEL UP! LV.${player.level}`, '#ffe866', 16);
      spawnParticles(player.x, player.y, '#ffe866', 18, 150, 5);
      showToast(`⭐ 레벨 업! LV.${player.level} (최대 HP +15, 공격력 +3, 체력 완전 회복)`, 'gold');
    }
  }

  function giveItem(type, amount = 1) {
    if (type === 'gun') type = 'pistol';
    if (type === 'knife') {
      if (!player.weapons.knife) {
        player.weapons.knife = true;
        showToast('🔪 [칼] 획득! [1]번 키로 사용 가능', 'gold');
      } else {
        player.baseAtk += 2;
        showToast('🔪 예리한 [칼] 강화! (공격력 +2)', 'gold');
      }
      return;
    }
    if (type === 'bat') {
      if (!player.weapons.bat) {
        player.weapons.bat = true;
        player.equipped = 'bat';
        showToast('⚾ [야구 빠따] 획득! 강한 넉백 + 기절 ([2]번 키)', 'gold');
      } else {
        player.baseAtk += 3;
        showToast('⚾ 강화된 [야구 빠따] 획득! (공격력 +3)', 'gold');
      }
      return;
    }
    if (type === 'spear') {
      if (!player.weapons.spear) {
        player.weapons.spear = true;
        player.equipped = 'spear';
        showToast('🔱 [창] 획득! 긴 사거리 관통 공격 ([3]번 키)', 'gold');
      } else {
        player.baseAtk += 3;
        showToast('🔱 강화된 [창] 획득! (공격력 +3)', 'gold');
      }
      return;
    }
    if (type === 'pistol') {
      if (!player.weapons.pistol) {
        player.weapons.pistol = true;
        player.equipped = 'pistol';
        player.ammo += 18;
        showToast('🔫 [권총] 획득! +탄약 18발 ([4]번 키)', 'gold');
      } else {
        player.ammo += 16;
        showToast('🔫 예비 권총 회수 — 탄약 +16발 획득!', 'gold');
      }
      return;
    }
    if (type === 'shotgun') {
      if (!player.weapons.shotgun) {
        player.weapons.shotgun = true;
        player.equipped = 'shotgun';
        player.ammo += 16;
        showToast('💥 [샷건] 획득! 5발 산탄 광역 폭딜 +탄약 16발 ([5]번 키)', 'gold');
      } else {
        player.ammo += 16;
        showToast('💥 예비 샷건 회수 — 탄약 +16발 획득!', 'gold');
      }
      return;
    }
    if (type === 'rifle') {
      if (!player.weapons.rifle) {
        player.weapons.rifle = true;
        player.equipped = 'rifle';
        player.ammo += 30;
        showToast('🔥 [돌격소총] 획득! 고속 연사 화력 +탄약 30발 ([6]번 키)', 'gold');
      } else {
        player.ammo += 25;
        showToast('🔥 예비 소총 회수 — 탄약 +25발 획득!', 'gold');
      }
      return;
    }
    if (type === 'ammo') {
      const add = amount > 1 ? amount : 16;
      player.ammo += add;
      showToast(`📦 탄약 +${add}발 획득 (총 ${player.ammo}발)`);
      return;
    }
    if (type === 'debris') {
      const add = amount > 0 ? amount : 2;
      player.weapons.debris += add;
      showToast(`🪨 [건물조각] x${add} 획득 ([7]번 키로 투척 기절!)`);
      return;
    }
    if (FOOD_DEFS[type]) {
      player.foods[type] = (player.foods[type] || 0) + amount;
      showToast(`🍱 [${FOOD_DEFS[type].name}] 획득! ([Q] 키로 회복)`);
    }
  }

  function consumeFood(foodId = null) {
    if (player.hp >= player.maxHp && player.sp >= player.maxSp && !foodId) {
      showToast('체력과 스태미나가 이미 가득합니다.');
      return;
    }
    let chosen = foodId;
    if (!chosen) {
      const missing = player.maxHp - player.hp;
      // Pick smartest food based on missing HP
      const order = missing >= 60
        ? ['medkit', 'lunchbox', 'can', 'water']
        : missing >= 35
          ? ['lunchbox', 'can', 'medkit', 'water']
          : ['can', 'water', 'lunchbox', 'medkit'];
      chosen = order.find(id => player.foods[id] > 0);
    }
    if (!chosen || !player.foods[chosen]) {
      showToast('보유한 음식이 없습니다!', 'warn');
      return;
    }
    const def = FOOD_DEFS[chosen];
    player.foods[chosen]--;
    player.foodsUsed++;
    const beforeHp = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + def.hp);
    player.sp = Math.min(player.maxSp, player.sp + def.sp);
    const healed = Math.round(player.hp - beforeHp);
    // Share a small ration with injured accompanying civilians!
    player.companions.forEach(c => {
      if (c.hp < c.maxHp) {
        c.hp = Math.min(c.maxHp, c.hp + 18);
        addFloatingText(c.x, c.y - 24, '+18 HP', '#7dffb3', 11);
      }
    });
    SFX.eat();
    addFloatingText(player.x, player.y - 24, `+${healed} HP`, '#6eff95', 14);
    spawnParticles(player.x, player.y, '#6eff95', 10, 80, 4);
    showToast(`🍽️ [${def.name}] 섭취! HP +${healed} 회복`);
    renderHotbar();
    if (state === 'INVENTORY') renderInventoryModal();
  }

  // ---------- FLOOR LOADING ----------

  function loadFloor(index, withTransition = true) {
    floorIdx = index;
    floorData = window.FLOORS[index];
    mapRows = floorData.map;
    mapH = mapRows.length;
    mapW = mapRows[0].length;

    const sp = findNearestWalkable(floorData.spawn.x, floorData.spawn.y);
    player.x = sp.x;
    player.y = sp.y;
    player.invuln = 0.8;
    player.dashTimer = 0;

    projectiles = [];
    slashEffects = [];
    particles = [];
    acidPools = [];
    floatingTexts = [];
    afterimages = [];
    corpses = [];
    boss = null;
    bossTriggered = false;
    bossDefeated = !floorData.hasBoss;

    // Spawn Enemies
    enemies = floorData.enemies.map((e, i) => {
      const def = ENEMY_DEFS[e.kind];
      const pos = findNearestWalkable(e.x, e.y);
      return {
        id: i,
        kind: e.kind,
        name: def.name,
        sprite: def.sprite,
        x: pos.x,
        y: pos.y,
        hp: def.hp,
        maxHp: def.hp,
        speed: def.speed,
        dmg: def.dmg,
        xp: def.xp,
        aggro: def.aggro,
        size: def.size,
        color: def.color,
        vx: 0,
        vy: 0,
        knockX: 0,
        knockY: 0,
        stunTimer: 0,
        hurtFlash: 0,
        attackCd: 0,
        lungeTimer: 0,
        moving: false,
        wanderTimer: Math.random() * 2,
        wanderAng: Math.random() * Math.PI * 2,
        facingX: Math.random() < 0.5 ? -1 : 1,
        walkAnim: Math.random() * 6
      };
    });

    // Spawn Boss on 5F (Mad Scientist Dr. K)
    if (floorData.boss) {
      const bpos = findNearestWalkable(floorData.boss.x, floorData.boss.y);
      boss = {
        x: bpos.x,
        y: bpos.y,
        name: floorData.boss.name,
        hp: floorData.boss.hp,
        maxHp: floorData.boss.hp,
        speed: 96,
        size: 40,
        facingX: -1,
        walkAnim: 0,
        hurtFlash: 0,
        stunTimer: 0,
        knockX: 0,
        knockY: 0,
        flaskCd: 1.5,
        attackAnim: 0,
        summonCd: 7.5,
        active: false
      };
    }

    // Spawn NPCs (Civilians & Soldiers) — skip civilians already following or infected
    const joinedIds = new Set(player.companions.map(c => c.npcId));
    const infectedIds = new Set(player.infectedNpcIds || []);
    npcs = floorData.npcs
      .filter(n => !n.npcId || (!joinedIds.has(n.npcId) && !infectedIds.has(n.npcId)))
      .map((n, i) => {
        const pos = findNearestWalkable(n.x, n.y);
        return {
          id: i,
          npcId: n.npcId || null,
          x: pos.x,
          y: pos.y,
          type: n.type,
          name: n.name,
          ally: !!n.ally,
          followable: !!n.followable,
          hp: 135,
          maxHp: 135,
          invuln: 0,
          hurtFlash: 0,
          panicTimer: 0,
          attackAnim: 0,
          moving: false,
          gift: n.gift || null,
          giftGiven: false,
          talked: false,
          lines: n.lines,
          afterLines: n.afterLines || n.lines,
          facingX: 1,
          shootCd: 0.4 + Math.random() * 0.4,
          shootAnim: 0,
          walkAnim: 0
        };
      });

    // Place accompanying civilians near the player on the new floor & let them rest (+35 HP)
    player.companions.forEach((comp, idx) => {
      const offX = ((idx % 2 === 0 ? -1 : 1) * (16 + (idx % 3) * 8));
      const offY = (idx % 4 < 2 ? 14 : -14);
      const tx = clamp(Math.floor((player.x + offX) / T), 1, mapW - 2);
      const ty = clamp(Math.floor((player.y + offY) / T), 1, mapH - 2);
      const cpos = findNearestWalkable(tx, ty);
      comp.x = cpos.x;
      comp.y = cpos.y;
      comp.hp = Math.min(comp.maxHp, comp.hp + 35);
      comp.invuln = 1.0;
      comp.hurtFlash = 0;
      comp.panicTimer = 0;
      comp.throwCd = 1.5 + Math.random() * 1.5;
      comp.aidCd = 6 + Math.random() * 4;
      comp.cheerCd = 5 + Math.random() * 6;
    });

    // Spawn World Items
    worldItems = floorData.items.map((it, i) => {
      const pos = findNearestWalkable(it.x, it.y);
      return {
        id: i,
        x: pos.x,
        y: pos.y,
        type: it.type,
        amount: it.amount || 1,
        bob: Math.random() * Math.PI * 2
      };
    });

    // Spawn Supply Crates
    crates = floorData.crates.map((c, i) => {
      const pos = findNearestWalkable(c.x, c.y);
      return {
        id: i,
        x: pos.x,
        y: pos.y,
        loot: c.loot.slice(),
        opened: false
      };
    });

    // Spawn Lore Notes
    notes = floorData.notes.map((n, i) => {
      const pos = findNearestWalkable(n.x, n.y);
      return {
        id: i,
        x: pos.x,
        y: pos.y,
        speaker: n.speaker,
        portrait: n.portrait,
        lines: n.lines,
        read: false
      };
    });

    // Story log update
    addStoryEntry(`[${floorData.shortName}] ${floorData.name}`, floorData.transitionDesc);

    // Camera snap
    camera.x = clamp(player.x - CANVAS_W / 2, 0, Math.max(0, mapW * T - CANVAS_W));
    camera.y = clamp(player.y - CANVAS_H / 2, 0, Math.max(0, mapH * T - CANVAS_H));

    // Update HUD
    document.getElementById('floor-label').textContent = floorData.name;
    document.getElementById('objective-text').textContent = floorData.objective;
    bossHud.classList.add('hidden');
    renderHotbar();

    if (withTransition) {
      state = 'TRANSITION';
      transitionTimer = 2.2;
      document.getElementById('trans-floor-num').textContent = floorData.shortName;
      document.getElementById('trans-floor-title').textContent = floorData.name;
      document.getElementById('trans-floor-desc').textContent = floorData.transitionDesc;
      floorTransition.classList.remove('hidden');
    } else {
      state = 'PLAYING';
      floorTransition.classList.add('hidden');
    }
  }

  // ---------- DIALOGUE SYSTEM ----------

  function startDialogue(speaker, portraitSprite, lines, onDone = null) {
    prevPlayState = 'PLAYING';
    state = 'DIALOGUE';
    dialogueQueue = lines.slice();
    dialogueMeta = { speaker, portrait: portraitSprite, onDone };
    dialogueSpeaker.textContent = speaker;
    const pCtx = dialoguePortrait.getContext('2d');
    pCtx.clearRect(0, 0, 64, 64);
    pCtx.imageSmoothingEnabled = false;
    SPRITES.draw(pCtx, portraitSprite, 4, 4, 56, false);
    dialogueBox.classList.remove('hidden');
    advanceDialogue();
  }

  function advanceDialogue() {
    if (dialogueQueue.length === 0) {
      dialogueBox.classList.add('hidden');
      state = 'PLAYING';
      if (dialogueMeta.onDone) {
        const cb = dialogueMeta.onDone;
        dialogueMeta.onDone = null;
        cb();
      }
      return;
    }
    SFX.talk();
    dialogueText.textContent = dialogueQueue.shift();
  }

  // ---------- COMBAT SYSTEM ----------

  function performPlayerAttack() {
    if (player.attackCd > 0) return;
    const wId = player.equipped;
    const wDef = WEAPON_DEFS[wId];
    if (!wDef) return;

    // Firearms: Pistol, Shotgun, Assault Rifle
    if (wId === 'pistol' || wId === 'shotgun' || wId === 'rifle') {
      if (!player.weapons[wId]) return;
      const cost = wDef.ammoCost || 1;
      if (player.ammo < cost) {
        showToast(`탄약이 부족합니다! (필요: ${cost}발) 근접 무기로 싸우세요.`, 'warn');
        SFX.talk();
        player.attackCd = 0.25;
        return;
      }
      player.ammo -= cost;
      player.attackCd = wDef.cd;
      player.attackAnim = wId === 'rifle' ? 0.14 : 0.24;
      player.attackAnimKind = 'shoot';
      const ang = player.aimAngle;

      // Anti-wall-exploit: check muzzle isn't poking through a solid wall!
      const spawnX = player.x + Math.cos(ang) * 16;
      const spawnY = player.y + Math.sin(ang) * 16;
      const muzzleClear = hasLineOfSight(player.x, player.y, spawnX, spawnY, BULLET_BLOCK_TILES);

      if (wId === 'shotgun') {
        SFX.shotgun();
        camera.shake = Math.max(camera.shake, 7.5);
        spawnParticles(player.x + Math.cos(ang) * 16, player.y + Math.sin(ang) * 16, '#ffcf54', 9, 160, 4);
        if (muzzleClear) {
          const pellets = wDef.pellets || 5;
          const dmg = wDef.dmg + Math.floor(player.baseAtk * 0.65);
          for (let i = 0; i < pellets; i++) {
            const spread = ((i / (pellets - 1)) - 0.5) * 0.42 + (Math.random() - 0.5) * 0.05;
            const a = ang + spread;
            projectiles.push({
              from: 'player', kind: 'bullet',
              x: spawnX, y: spawnY,
              vx: Math.cos(a) * 610, vy: Math.sin(a) * 610,
              dmg, knock: 210, life: 0.48, color: '#ffae42', radius: 3.5
            });
          }
        }
      } else if (wId === 'rifle') {
        SFX.rifleShot();
        camera.shake = Math.max(camera.shake, 3.2);
        spawnParticles(player.x + Math.cos(ang) * 16, player.y + Math.sin(ang) * 16, '#ffe875', 4, 130, 3);
        if (muzzleClear) {
          const a = ang + (Math.random() - 0.5) * 0.07;
          projectiles.push({
            from: 'player', kind: 'bullet',
            x: spawnX, y: spawnY,
            vx: Math.cos(a) * 700, vy: Math.sin(a) * 700,
            dmg: wDef.dmg + player.baseAtk, knock: 120, life: 0.85, color: '#7df2ff', radius: 3.5
          });
        }
      } else {
        // Pistol
        SFX.gunshot();
        camera.shake = Math.max(camera.shake, 4.5);
        spawnParticles(player.x + Math.cos(ang) * 16, player.y + Math.sin(ang) * 16, '#ffcf54', 5, 130, 3);
        if (muzzleClear) {
          projectiles.push({
            from: 'player', kind: 'bullet',
            x: spawnX, y: spawnY,
            vx: Math.cos(ang) * 650, vy: Math.sin(ang) * 650,
            dmg: wDef.dmg + player.baseAtk, knock: 155, life: 0.9, color: '#ffe875', radius: 4
          });
        }
      }
      renderHotbar();
      return;
    }

    if (wId === 'debris') {
      if (player.weapons.debris <= 0) {
        showToast('보유한 건물조각이 없습니다!', 'warn');
        player.attackCd = 0.25;
        return;
      }
      player.weapons.debris--;
      player.attackCd = wDef.cd;
      player.attackAnim = 0.26;
      player.attackAnimKind = 'melee';
      const ang = player.aimAngle;
      const spawnX = player.x + Math.cos(ang) * 14;
      const spawnY = player.y + Math.sin(ang) * 14;
      SFX.throwRock();
      if (hasLineOfSight(player.x, player.y, spawnX, spawnY, BULLET_BLOCK_TILES)) {
        projectiles.push({
          from: 'player',
          kind: 'debris',
          x: spawnX,
          y: spawnY,
          vx: Math.cos(ang) * 410,
          vy: Math.sin(ang) * 410,
          dmg: wDef.dmg + player.baseAtk,
          stun: 1.5,
          life: 0.72,
          color: '#a3aebf',
          radius: 7
        });
      }
      renderHotbar();
      return;
    }

    // Melee: Knife, Baseball Bat, or Spear
    const isSpear = wId === 'spear';
    const isBat = wId === 'bat';
    player.attackCd = wDef.cd;
    player.attackAnim = isBat ? 0.30 : isSpear ? 0.28 : 0.22;
    player.attackAnimKind = 'melee';
    player.sp = Math.max(0, player.sp - wDef.sp);
    const ang = player.aimAngle;
    const dmg = wDef.dmg + player.baseAtk;

    slashEffects.push({
      x: player.x,
      y: player.y,
      ang,
      range: wDef.range,
      kind: wId,
      life: isBat ? 0.20 : isSpear ? 0.16 : 0.14,
      maxLife: isBat ? 0.20 : isSpear ? 0.16 : 0.14
    });

    if (isBat) {
      SFX.batSwing();
      camera.shake = Math.max(camera.shake, 4.0);
    } else if (isSpear) {
      SFX.thrust();
    } else {
      SFX.slash();
    }

    const cone = isSpear ? 0.42 : isBat ? 1.32 : 1.15;
    const knockForce = isBat ? 310 : isSpear ? 250 : 155;
    const stunDur = isBat ? (wDef.stun || 0.55) : 0;
    const hitTargets = [...enemies];
    if (boss && boss.hp > 0) hitTargets.push(boss);

    for (const target of hitTargets) {
      const dx = target.x - player.x;
      const dy = target.y - player.y;
      const d = Math.hypot(dx, dy);
      if (d > wDef.range + target.size * 0.45) continue;
      let diff = Math.atan2(dy, dx) - ang;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) <= cone) {
        // ANTI-WALL-EXPLOIT: Solid walls / tall shelves / thick rubble BLOCK melee hits!
        if (!hasLineOfSight(player.x, player.y, target.x, target.y, MELEE_BLOCK_TILES)) continue;
        damageTarget(target, dmg, Math.cos(ang) * knockForce, Math.sin(ang) * knockForce, stunDur);
      }
    }
  }

  function damageTarget(target, dmg, kx, ky, stunSec = 0) {
    const isBoss = (target === boss);
    target.hp -= dmg;
    target.hurtFlash = 0.14;
    target.knockX = isBoss ? kx * 0.35 : kx;
    target.knockY = isBoss ? ky * 0.35 : ky;
    if (stunSec > 0) {
      target.stunTimer = Math.max(target.stunTimer, isBoss ? stunSec * 0.45 : stunSec);
    }
    SFX.hitEnemy();
    addFloatingText(target.x + (Math.random() - 0.5) * 14, target.y - 20, `-${dmg}`, '#ffeb70', 13);
    spawnParticles(target.x, target.y, isBoss ? '#5eff7e' : '#cc3344', 6, 110, 4);

    if (target.hp <= 0) {
      if (isBoss) {
        onBossDefeated();
      } else {
        SFX.zombieDie();
        player.kills++;
        gainXp(target.xp);
        spawnParticles(target.x, target.y, target.color, 12, 130, 5);
        corpses.push({
          sheet: (ENEMY_DEFS[target.kind] && ENEMY_DEFS[target.kind].sheet) || 'zombie',
          kind: target.kind,
          x: target.x,
          y: target.y,
          size: target.size,
          flipX: target.facingX < 0,
          life: 4.5,
          maxLife: 4.5
        });
        // Random item drops (generous ammo on 4F/5F for tougher zombies & 3340 HP boss!)
        const roll = Math.random();
        if (floorIdx >= 3 && roll < 0.45) {
          worldItems.push({ id: Math.random(), x: target.x, y: target.y, type: 'ammo', amount: 12, bob: 0 });
        } else if (roll < 0.13) {
          worldItems.push({ id: Math.random(), x: target.x, y: target.y, type: 'can', amount: 1, bob: 0 });
        } else if (roll < 0.17 && floorIdx === 4) {
          worldItems.push({ id: Math.random(), x: target.x, y: target.y, type: 'debris', amount: 2, bob: 0 });
        }
      }
    }
  }

  function onBossDefeated() {
    bossDefeated = true;
    bossHud.classList.add('hidden');
    SFX.levelUp();
    corpses.push({
      sheet: 'scientist',
      kind: 'boss',
      x: boss.x,
      y: boss.y,
      size: 46,
      flipX: boss.facingX < 0,
      life: 999,
      maxLife: 999
    });
    spawnParticles(boss.x, boss.y, '#6bff89', 30, 190, 6);
    gainXp(120);
    player.kills++;
    document.getElementById('objective-text').textContent = '옥상 문이 열렸습니다! 북동쪽 [옥상 계단]으로 탈출하세요!';
    startDialogue(
      '🧪 광기의 과학자 DR. K',
      'scientist_0',
      [
        '크윽... 말도 안 돼!! 내 완벽한 네오-바이러스 실험을 뚫고 여기까지 살아남다니...!',
        '네 녀석... 도대체 정체가 뭐냐... 크아악...!',
        '[광기의 과학자를 쓰러뜨렸습니다! 북동쪽 옥상 계단이 열렸습니다!]'
      ]
    );
  }

  function hurtPlayer(dmg, fromX, fromY) {
    if (player.invuln > 0 || player.dashTimer > 0) return;
    player.hp = Math.max(0, player.hp - dmg);
    player.invuln = 0.78;
    player.hurtFlash = 0.22;
    camera.shake = Math.max(camera.shake, 7);
    SFX.playerHurt();
    addFloatingText(player.x, player.y - 24, `-${dmg}`, '#ff5263', 15);
    spawnParticles(player.x, player.y, '#ff4557', 9, 120, 4);

    // Slight pushback
    const ang = Math.atan2(player.y - fromY, player.x - fromX);
    moveWithSlide(player, Math.cos(ang) * 14, Math.sin(ang) * 14, 11, 11);

    if (player.hp <= 0) {
      state = 'GAMEOVER';
      document.getElementById('gameover-summary').textContent =
        `${floorData.name}에서 쓰러졌습니다. (레벨 LV.${player.level} · 처치한 좀비 ${player.kills}마리)`;
      gameoverScreen.classList.remove('hidden');
    }
  }

  // ---------- CIVILIAN DAMAGE & ZOMBIE INFECTION ----------

  function hurtCivilian(civ, dmg, fromX, fromY, isCompanion) {
    if (civ.invuln > 0 || civ.hp <= 0) return;
    civ.hp = Math.max(0, civ.hp - dmg);
    civ.invuln = 1.15;
    civ.hurtFlash = 0.26;
    civ.panicTimer = 2.4;
    SFX.playerHurt();
    addFloatingText(civ.x, civ.y - 24, `-${dmg}`, '#ff7888', 12);
    spawnParticles(civ.x, civ.y, '#ff4d63', 7, 100, 3);

    // Push away from biting zombie
    const ang = Math.atan2(civ.y - fromY, civ.x - fromX);
    moveWithSlide(civ, Math.cos(ang) * 14, Math.sin(ang) * 14, 10, 10);

    if (civ.hp > 0 && civ.hp <= civ.maxHp * 0.45) {
      addFloatingText(civ.x, civ.y - 36, '물렸어! 도와줘!', '#ffcf66', 11);
    }

    if (civ.hp <= 0) {
      infectCivilian(civ, isCompanion);
    }
  }

  function infectCivilian(civ, isCompanion) {
    SFX.alarm();
    SFX.zombieDie();
    player.infectedCivilians = (player.infectedCivilians || 0) + 1;
    if (civ.npcId && !player.infectedNpcIds.includes(civ.npcId)) {
      player.infectedNpcIds.push(civ.npcId);
    }

    // Remove from companions or stationary npcs
    if (isCompanion) {
      const idx = player.companions.indexOf(civ);
      if (idx !== -1) player.companions.splice(idx, 1);
    } else {
      const idx = npcs.indexOf(civ);
      if (idx !== -1) npcs.splice(idx, 1);
    }

    // Brief collapse pose + toxic green infection burst
    corpses.push({
      sheet: civ.type,
      kind: 'civilian',
      x: civ.x,
      y: civ.y,
      size: 38,
      flipX: civ.facingX < 0,
      life: 0.75,
      maxLife: 0.75
    });
    spawnParticles(civ.x, civ.y, '#69ff59', 22, 150, 5);
    addFloatingText(civ.x, civ.y - 28, '☣️ 감염됨!!', '#73ff59', 15);
    showToast(`☣️ [${civ.name}]이(가) 좀비에게 물려 감염되었습니다!!`, 'warn');

    // Transform into a brand-new Infected Zombie right on the spot!
    const def = ENEMY_DEFS.infected;
    enemies.push({
      id: Math.random(),
      kind: 'infected',
      name: `감염된 ${civ.name}`,
      sprite: def.sprite,
      x: civ.x,
      y: civ.y,
      hp: def.hp,
      maxHp: def.hp,
      speed: def.speed,
      dmg: def.dmg,
      xp: def.xp,
      aggro: 340,
      size: def.size,
      color: def.color,
      vx: 0, vy: 0, knockX: 0, knockY: 0,
      stunTimer: 0.55,
      hurtFlash: 0.25,
      attackCd: 0.7,
      lungeTimer: 0,
      moving: true,
      wanderTimer: 0, wanderAng: 0,
      facingX: civ.facingX,
      walkAnim: 0
    });
  }

  // ---------- INTERACTION SYSTEM (E KEY) ----------

  function findInteractTarget() {
    const RANGE = 56;

    // 1. Rooftop Helicopter
    if (floorData.isRooftop && floorData.helicopter) {
      const hx = floorData.helicopter.x * T + T / 2;
      const hy = floorData.helicopter.y * T + T / 2;
      if (dist(player.x, player.y, hx, hy) < 110) {
        return { kind: 'helicopter', label: '구조 헬기 탑승 & 빌딩 탈출!' };
      }
    }

    // 2. Stairs Up
    const ptx = Math.floor(player.x / T);
    const pty = Math.floor(player.y / T);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (tileAt(ptx + dx, pty + dy) === 'S') {
          const sx = (ptx + dx) * T + T / 2;
          const sy = (pty + dy) * T + T / 2;
          if (dist(player.x, player.y, sx, sy) < 54) {
            if (floorData.hasBoss && !bossDefeated) {
              return { kind: 'stairs_locked', label: '옥상 문 잠김 (광기의 과학자를 먼저 처치하세요!)' };
            }
            const nextF = window.FLOORS[floorIdx + 1];
            return { kind: 'stairs', label: `${nextF.shortName} (${nextF.name})으로 올라가기` };
          }
        }
      }
    }

    // 3. NPCs
    for (const n of npcs) {
      if (dist(player.x, player.y, n.x, n.y) < RANGE) {
        return { kind: 'npc', obj: n, label: `${n.name}와 대화하기` };
      }
    }

    // 4. Supply Crates
    for (const c of crates) {
      if (!c.opened && dist(player.x, player.y, c.x, c.y) < RANGE) {
        return { kind: 'crate', obj: c, label: '보급 상자 열기' };
      }
    }

    // 5. Lore Notes
    for (const note of notes) {
      if (dist(player.x, player.y, note.x, note.y) < RANGE) {
        return { kind: 'note', obj: note, label: '기록 읽기' };
      }
    }

    return null;
  }

  function triggerInteraction() {
    if (!activeInteractTarget) return;
    const t = activeInteractTarget;

    if (t.kind === 'helicopter') {
      SFX.helicopter();
      startEndingCutscene();
      return;
    }

    if (t.kind === 'stairs_locked') {
      SFX.alarm();
      showToast('⚠️ 광기의 과학자가 옥상 문을 잠갔습니다! 과학자를 처치하세요!', 'warn');
      return;
    }

    if (t.kind === 'stairs') {
      SFX.stairs();
      loadFloor(floorIdx + 1, true);
      return;
    }

    if (t.kind === 'npc') {
      const n = t.obj;
      const lines = n.talked ? n.afterLines : n.lines;
      startDialogue(n.name, n.type, lines, () => {
        if (!n.talked) {
          n.talked = true;
          if (n.gift && !n.giftGiven) {
            n.giftGiven = true;
            SFX.pickup();
            giveItem(n.gift, n.gift === 'ammo' ? 15 : 1);
            renderHotbar();
          }
          if (n.followable) {
            const idx = npcs.indexOf(n);
            if (idx !== -1) npcs.splice(idx, 1);
            player.companions.push({
              npcId: n.npcId || `civ_${Math.random()}`,
              type: n.type,
              name: n.name,
              x: n.x,
              y: n.y,
              hp: n.hp || 135,
              maxHp: n.maxHp || 135,
              invuln: 0.5,
              hurtFlash: 0,
              panicTimer: 0,
              attackAnim: 0,
              facingX: n.facingX,
              walkAnim: 0,
              moving: false,
              throwCd: 2.0,
              aidCd: 9.0,
              cheerCd: 6.0
            });
            SFX.levelUp();
            spawnParticles(n.x, n.y, '#7df2ff', 12, 110, 4);
            addFloatingText(n.x, n.y - 26, '동행 합류!', '#7df2ff', 14);
            showToast(`🤝 [${n.name}]이(가) 탈출에 동행합니다! (현재 ${player.companions.length}명 동행 중)`, 'gold');
          }
        }
      });
      return;
    }

    if (t.kind === 'crate') {
      const c = t.obj;
      c.opened = true;
      SFX.pickup();
      spawnParticles(c.x, c.y, '#ffd859', 10, 100, 4);
      c.loot.forEach(itemType => giveItem(itemType, itemType === 'ammo' ? 14 : itemType === 'debris' ? 3 : 1));
      renderHotbar();
      return;
    }

    if (t.kind === 'note') {
      const note = t.obj;
      note.read = true;
      addStoryEntry(note.speaker, note.lines.join(' '));
      startDialogue(note.speaker, note.portrait, note.lines);
    }
  }

  // ---------- UPDATE LOOP ----------

  function update(dt) {
    gameTime += dt;

    if (state === 'INTRO' || state === 'ENDING') {
      cutsceneTick += dt;
      if (state === 'INTRO') renderIntroCanvas();
      if (state === 'ENDING') renderEndingCanvas();
      return;
    }

    if (state === 'TRANSITION') {
      transitionTimer -= dt;
      if (transitionTimer <= 0) {
        floorTransition.classList.add('hidden');
        state = 'PLAYING';
      }
      return;
    }

    if (state !== 'PLAYING') return;

    playSeconds += dt;

    // 1. Player Timers & Movement
    if (player.attackCd > 0) player.attackCd -= dt;
    if (player.attackAnim > 0) player.attackAnim -= dt;
    if (player.dashCd > 0) player.dashCd -= dt;
    if (player.invuln > 0) player.invuln -= dt;
    if (player.hurtFlash > 0) player.hurtFlash -= dt;

    let mx = 0;
    let my = 0;
    if (keys['KeyW'] || keys['ArrowUp']) my -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) my += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) mx += 1;

    if (player.dashTimer > 0) {
      player.dashTimer -= dt;
      moveWithSlide(player, player.dashVx * dt, player.dashVy * dt, 11, 11);
      afterimages.push({ x: player.x, y: player.y, flip: player.facingX < 0, life: 0.16 });
    } else {
      player.moving = (mx !== 0 || my !== 0);
      if (player.moving) {
        const len = Math.hypot(mx, my);
        mx /= len;
        my /= len;
        let speed = 188;
        // Toxic chemical puddle slightly slows
        if (tileAt(Math.floor(player.x / T), Math.floor(player.y / T)) === 'X') {
          speed = 132;
        }
        moveWithSlide(player, mx * speed * dt, my * speed * dt, 11, 11);
        player.walkAnim += dt * 10;
      }
      // Regen stamina
      player.sp = Math.min(player.maxSp, player.sp + 32 * dt);
    }

    // Aim angle toward mouse in world coords
    const worldMouseX = mouse.x + camera.x;
    const worldMouseY = mouse.y + camera.y;
    player.aimAngle = Math.atan2(worldMouseY - player.y, worldMouseX - player.x);
    player.facingX = Math.cos(player.aimAngle) >= 0 ? 1 : -1;

    // Hold-click / Space attack
    if (mouse.down || keys['Space']) {
      performPlayerAttack();
    }

    // 2. Pickup World Items Automatically
    for (let i = worldItems.length - 1; i >= 0; i--) {
      const it = worldItems[i];
      it.bob += dt * 4;
      if (dist(player.x, player.y, it.x, it.y) < 30) {
        SFX.pickup();
        giveItem(it.type, it.amount);
        spawnParticles(it.x, it.y, '#ffd859', 8, 90, 3);
        worldItems.splice(i, 1);
        renderHotbar();
      }
    }

    // 3. Acid Pools Hazard (from Scientist flasks)
    for (let i = acidPools.length - 1; i >= 0; i--) {
      const p = acidPools[i];
      p.life -= dt;
      if (dist(player.x, player.y, p.x, p.y) < p.radius) {
        hurtPlayer(7, p.x, p.y);
      }
      if (p.life <= 0) acidPools.splice(i, 1);
    }

    // 4. Allied Soldiers & Unrecruited Civilians AI
    for (const n of npcs) {
      if (n.invuln > 0) n.invuln -= dt;
      if (n.hurtFlash > 0) n.hurtFlash -= dt;
      if (n.panicTimer > 0) n.panicTimer -= dt;
      if (n.attackAnim > 0) n.attackAnim -= dt;

      // Unrecruited civilians panic-dodge if a zombie gets right next to them
      if (n.followable && !n.ally) {
        let threat = null;
        let td = 95;
        for (const e of enemies) {
          const d = dist(n.x, n.y, e.x, e.y);
          if (d < td) { td = d; threat = e; }
        }
        if (threat) {
          n.panicTimer = Math.max(n.panicTimer, 0.6);
          const away = Math.atan2(n.y - threat.y, n.x - threat.x);
          const sp = 95;
          n.facingX = Math.cos(away) >= 0 ? 1 : -1;
          n.moving = moveWithSlide(n, Math.cos(away) * sp * dt, Math.sin(away) * sp * dt, 10, 10);
          n.walkAnim += dt * 9;
        } else {
          n.moving = false;
        }
        continue;
      }

      if (!n.ally) continue;
      if (n.shootCd > 0) n.shootCd -= dt;
      if (n.shootAnim > 0) n.shootAnim -= dt;
      let nearest = null;
      let bestD = 300;
      for (const e of enemies) {
        const d = dist(n.x, n.y, e.x, e.y);
        if (d < bestD && hasLineOfSight(n.x, n.y, e.x, e.y)) {
          bestD = d;
          nearest = e;
        }
      }
      if (nearest) {
        n.facingX = nearest.x >= n.x ? 1 : -1;
        if (n.shootCd <= 0) {
          n.shootCd = 0.44 + Math.random() * 0.18;
          n.shootAnim = 0.28;
          const ang = Math.atan2(nearest.y - n.y, nearest.x - n.x);
          projectiles.push({
            from: 'ally',
            kind: 'bullet',
            x: n.x + Math.cos(ang) * 16,
            y: n.y + Math.sin(ang) * 16,
            vx: Math.cos(ang) * 580,
            vy: Math.sin(ang) * 580,
            dmg: 30,
            life: 0.75,
            color: '#82f0ff',
            radius: 3.5
          });
          SFX.gunshot();
          spawnParticles(n.x + Math.cos(ang) * 18, n.y + Math.sin(ang) * 18, '#9bf5ff', 4, 90, 3);
        }
      }
    }

    // 4B. Accompanying Civilians Follow, Panic & Self-Defense AI
    for (let i = player.companions.length - 1; i >= 0; i--) {
      const comp = player.companions[i];
      if (comp.invuln > 0) comp.invuln -= dt;
      if (comp.hurtFlash > 0) comp.hurtFlash -= dt;
      if (comp.panicTimer > 0) comp.panicTimer -= dt;
      if (comp.attackAnim > 0) comp.attackAnim -= dt;

      const leader = i === 0 ? player : player.companions[i - 1];
      const dPlayer = dist(comp.x, comp.y, player.x, player.y);
      const dLeader = dist(comp.x, comp.y, leader.x, leader.y);

      // Check immediate zombie threat for panic/evasion
      let closeZombie = null;
      let closeDist = 85;
      for (const e of enemies) {
        const d = dist(comp.x, comp.y, e.x, e.y);
        if (d < closeDist) { closeDist = d; closeZombie = e; }
      }
      if (closeZombie) comp.panicTimer = Math.max(comp.panicTimer, 0.5);

      // Catch-up warp if snagged far behind walls/debris
      if (dPlayer > 290) {
        const backX = clamp(Math.floor((player.x - player.facingX * 26) / T), 1, mapW - 2);
        const backY = clamp(Math.floor(player.y / T), 1, mapH - 2);
        const pos = findNearestWalkable(backX, backY);
        comp.x = pos.x;
        comp.y = pos.y;
        spawnParticles(comp.x, comp.y, '#9cd9ff', 6, 60, 3);
      } else if (closeZombie && closeDist < 42 && comp.type === 'civ3') {
        // Elder flees away from close zombies toward player safety!
        const away = Math.atan2(comp.y - closeZombie.y, comp.x - closeZombie.x);
        const vx = Math.cos(away) * 185;
        const vy = Math.sin(away) * 185;
        comp.facingX = vx >= 0 ? 1 : -1;
        comp.moving = true;
        comp.walkAnim += dt * 11;
        moveWithSlide(comp, vx * dt, vy * dt, 10, 10);
      } else if (dLeader > 38) {
        const ang = Math.atan2(leader.y - comp.y, leader.x - comp.x);
        const speed = dLeader > 105 ? 212 : (comp.panicTimer > 0 ? 192 : 172);
        const vx = Math.cos(ang) * speed;
        const vy = Math.sin(ang) * speed;
        comp.facingX = vx >= 0 ? 1 : -1;
        comp.moving = true;
        comp.walkAnim += dt * (comp.panicTimer > 0 ? 12 : 9);
        const moved = moveWithSlide(comp, vx * dt, vy * dt, 10, 10);
        if (!moved) {
          const perp = ang + (i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2);
          moveWithSlide(comp, Math.cos(perp) * speed * dt, Math.sin(perp) * speed * dt, 10, 10);
        }
      } else {
        comp.moving = false;
      }

      // Soft separation between companions
      for (let j = i - 1; j >= 0; j--) {
        const other = player.companions[j];
        const dx = comp.x - other.x;
        const dy = comp.y - other.y;
        const dd = Math.hypot(dx, dy);
        if (dd > 0 && dd < 24) {
          moveWithSlide(comp, (dx / dd) * 50 * dt, (dy / dd) * 50 * dt, 10, 10);
        }
      }

      // Self-defense: melee bat/wrench/crowbar swing if very close, or debris toss!
      comp.throwCd -= dt;
      if (comp.throwCd <= 0 && enemies.length > 0) {
        let nearest = null;
        let bestD = comp.type === 'civ3' ? 145 : 175;
        for (const e of enemies) {
          const d = dist(comp.x, comp.y, e.x, e.y);
          if (d < bestD && hasLineOfSight(comp.x, comp.y, e.x, e.y)) {
            bestD = d;
            nearest = e;
          }
        }
        if (nearest) {
          comp.facingX = nearest.x >= comp.x ? 1 : -1;
          const ang = Math.atan2(nearest.y - comp.y, nearest.x - comp.x);
          if (bestD < 52 && comp.type !== 'civ3' && hasLineOfSight(comp.x, comp.y, nearest.x, nearest.y, MELEE_BLOCK_TILES)) {
            // Melee weapon swing (Bat / Wrench / Crowbar!)
            comp.throwCd = 1.25;
            comp.attackAnim = 0.36;
            damageTarget(nearest, 22, Math.cos(ang) * 210, Math.sin(ang) * 210, 0.45);
            SFX.slash();
          } else {
            comp.throwCd = 2.6 + Math.random() * 1.0;
            comp.attackAnim = 0.34;
            projectiles.push({
              from: 'ally',
              kind: 'debris',
              x: comp.x + Math.cos(ang) * 14,
              y: comp.y + Math.sin(ang) * 14,
              vx: Math.cos(ang) * 370,
              vy: Math.sin(ang) * 370,
              dmg: 18,
              stun: 0.55,
              life: 0.55,
              color: '#b0bac9',
              radius: 5
            });
            SFX.throwRock();
          }
        }
      }

      // Periodic first-aid / cheer support when player is hurt
      comp.aidCd -= dt;
      if (comp.aidCd <= 0 && player.hp < player.maxHp * 0.78 && !floorData.isRooftop) {
        comp.aidCd = 15 + Math.random() * 5;
        const heal = 10;
        player.hp = Math.min(player.maxHp, player.hp + heal);
        addFloatingText(comp.x, comp.y - 24, '응급처치! +10 HP', '#7dffb3', 12);
        spawnParticles(player.x, player.y, '#7dffb3', 7, 70, 3);
      }

      // Rooftop celebration bubbles
      if (floorData.isRooftop) {
        comp.cheerCd -= dt;
        if (comp.cheerCd <= 0) {
          comp.cheerCd = 4 + Math.random() * 4;
          const cheers = ['살았다!!', '헬기다!!', '고마워요!', '같이 탈출해요!'];
          addFloatingText(comp.x, comp.y - 26, cheers[Math.floor(Math.random() * cheers.length)], '#ffe875', 12);
        }
      }
    }

    // 5. Enemies AI (Zombies target Player AND Civilians -> can infect civilians!)
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      if (e.hp <= 0) {
        enemies.splice(i, 1);
        continue;
      }
      if (e.hurtFlash > 0) e.hurtFlash -= dt;
      if (e.attackCd > 0) e.attackCd -= dt;
      if (e.lungeTimer > 0) e.lungeTimer -= dt;

      // Knockback decay
      if (Math.hypot(e.knockX, e.knockY) > 10) {
        moveWithSlide(e, e.knockX * dt, e.knockY * dt, 11, 11);
        e.knockX *= Math.pow(0.05, dt);
        e.knockY *= Math.pow(0.05, dt);
      }

      if (e.stunTimer > 0) {
        e.stunTimer -= dt;
        continue;
      }

      // Find nearest living target: Player, accompanying civilians, or nearby unrecruited civilians
      const dPlayer = dist(e.x, e.y, player.x, player.y);
      let targetObj = player;
      let targetKind = 'player';
      let targetDist = dPlayer;

      for (const comp of player.companions) {
        const dc = dist(e.x, e.y, comp.x, comp.y);
        if (dc < targetDist) {
          targetDist = dc;
          targetObj = comp;
          targetKind = 'companion';
        }
      }
      // Only let zombies attack unrecruited civilians once the player is within earshot (380px)
      if (dPlayer < 380) {
        for (const n of npcs) {
          if (!n.followable || n.ally) continue;
          const dn = dist(e.x, e.y, n.x, n.y);
          if (dn < targetDist && dn < e.aggro * 0.85) {
            targetDist = dn;
            targetObj = n;
            targetKind = 'npc';
          }
        }
      }

      if (targetDist < e.aggro) {
        const ang = Math.atan2(targetObj.y - e.y, targetObj.x - e.x);
        const vx = Math.cos(ang) * e.speed;
        const vy = Math.sin(ang) * e.speed;
        e.facingX = vx >= 0 ? 1 : -1;
        e.moving = true;
        e.walkAnim += dt * (e.kind === 'infected' ? 12 : 8);

        const moved = moveWithSlide(e, vx * dt, vy * dt, 11, 11);
        if (!moved) {
          const perp = ang + ((e.id | 0) % 2 === 0 ? Math.PI / 2 : -Math.PI / 2);
          moveWithSlide(e, Math.cos(perp) * e.speed * dt, Math.sin(perp) * e.speed * dt, 11, 11);
        }

        // Contact attack (blocked by solid walls!)
        if (targetDist < 32 && e.attackCd <= 0 && hasLineOfSight(e.x, e.y, targetObj.x, targetObj.y, WALL_BLOCK_TILES)) {
          e.attackCd = 0.92;
          e.lungeTimer = 0.48;
          if (targetKind === 'player') {
            hurtPlayer(e.dmg, e.x, e.y);
          } else {
            hurtCivilian(targetObj, e.dmg, e.x, e.y, targetKind === 'companion');
          }
        }
      } else {
        // Idle wander (skip distant offscreen zombies slightly to keep 300-zombie perf super smooth)
        e.wanderTimer -= dt;
        if (e.wanderTimer <= 0) {
          e.wanderTimer = 1.6 + Math.random() * 2.6;
          e.wanderAng = Math.random() * Math.PI * 2;
        }
        if (dPlayer < 650) {
          const vx = Math.cos(e.wanderAng) * (e.speed * 0.28);
          const vy = Math.sin(e.wanderAng) * (e.speed * 0.28);
          if (moveWithSlide(e, vx * dt, vy * dt, 11, 11)) {
            e.facingX = vx >= 0 ? 1 : -1;
            e.moving = true;
            e.walkAnim += dt * 4;
          } else {
            e.moving = false;
            e.wanderAng += Math.PI * 0.7;
          }
        }
      }

      // Fast bounded separation between nearby zombies (O(N^2) early-out keeps 90+ zombies per floor at 60fps!)
      if (dPlayer < 520) {
        for (let j = i - 1; j >= 0; j--) {
          const o = enemies[j];
          const dx = e.x - o.x;
          if (dx > 22 || dx < -22) continue;
          const dy = e.y - o.y;
          if (dy > 22 || dy < -22) continue;
          const dd = Math.hypot(dx, dy);
          if (dd > 0 && dd < 22) {
            const push = (22 - dd) * 0.45 * dt * 10;
            moveWithSlide(e, (dx / dd) * push, (dy / dd) * push, 11, 11);
          }
        }
      }
    }

    // 6. Mad Scientist Boss AI (Floor 5)
    if (boss && boss.hp > 0) {
      const dBoss = dist(player.x, player.y, boss.x, boss.y);
      if (!bossTriggered && (dBoss < 360 || player.x > 22 * T)) {
        bossTriggered = true;
        boss.active = true;
        bossHud.classList.remove('hidden');
        SFX.alarm();
        startDialogue(
          '🧪 광기의 과학자 DR. K',
          'scientist_0',
          [
            '오호라! 1층부터 4층까지 살아남아 5층까지 기어 올라왔군! 정말 훌륭한 실험체야!',
            '하지만 옥상 헬기는 절대 탈 수 없다! 내가 직접 건물을 무너뜨려 잔해와 좀비들을 쌓아두었지!',
            '내 개량 화학 약물을 직접 맛보게 해주마! 하하하하!'
          ]
        );
      }

      if (boss.active) {
        if (boss.hurtFlash > 0) boss.hurtFlash -= dt;
        if (Math.hypot(boss.knockX, boss.knockY) > 10) {
          moveWithSlide(boss, boss.knockX * dt, boss.knockY * dt, 13, 13);
          boss.knockX *= Math.pow(0.05, dt);
          boss.knockY *= Math.pow(0.05, dt);
        }

        if (boss.stunTimer > 0) {
          boss.stunTimer -= dt;
        } else {
          boss.facingX = player.x >= boss.x ? 1 : -1;
          boss.walkAnim += dt * 7;

          // Keep mid-range distance & strafe
          const ang = Math.atan2(player.y - boss.y, player.x - boss.x);
          let moveAng = ang + Math.PI * 0.45;
          if (dBoss < 130) moveAng = ang + Math.PI; // back off
          else if (dBoss > 250) moveAng = ang;
          moveWithSlide(boss, Math.cos(moveAng) * boss.speed * dt, Math.sin(moveAng) * boss.speed * dt, 13, 13);

          // Throw Toxic Chemical Flask
          if (boss.attackAnim > 0) boss.attackAnim -= dt;
          boss.flaskCd -= dt;
          if (boss.flaskCd <= 0 && dBoss < 430) {
            boss.flaskCd = 2.1;
            boss.attackAnim = 0.52;
            const spread = [-0.18, 0, 0.18];
            const count = boss.hp < boss.maxHp * 0.5 ? 3 : 1;
            for (let k = 0; k < count; k++) {
              const a = ang + (count === 1 ? 0 : spread[k]);
              projectiles.push({
                from: 'boss',
                kind: 'flask',
                x: boss.x,
                y: boss.y,
                vx: Math.cos(a) * 260,
                vy: Math.sin(a) * 260,
                dmg: 13,
                life: 1.35,
                color: '#6bff54',
                radius: 7
              });
            }
            SFX.throwRock();
          }

          // Summon Infected Reinforcement
          boss.summonCd -= dt;
          if (boss.summonCd <= 0 && enemies.length < 18) {
            boss.summonCd = 8.5;
            const def = ENEMY_DEFS.infected;
            const sPos = findNearestWalkable(Math.floor(boss.x / T), Math.floor(boss.y / T) + (Math.random() < 0.5 ? -2 : 2));
            enemies.push({
              id: Math.random(),
              kind: 'infected',
              name: def.name,
              sprite: def.sprite,
              x: sPos.x,
              y: sPos.y,
              hp: def.hp,
              maxHp: def.hp,
              speed: def.speed,
              dmg: def.dmg,
              xp: def.xp,
              aggro: 450,
              size: def.size,
              color: def.color,
              vx: 0, vy: 0, knockX: 0, knockY: 0,
              stunTimer: 0, hurtFlash: 0, attackCd: 0, lungeTimer: 0, moving: true,
              wanderTimer: 0, wanderAng: 0, facingX: -1, walkAnim: 0
            });
            addFloatingText(boss.x, boss.y - 30, '실험체 소환!', '#7dff6b', 13);
            spawnParticles(sPos.x, sPos.y, '#7dff6b', 12, 110, 4);
          }
        }
      }
    }

    // 7. Projectiles Update
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const tile = tileAt(Math.floor(p.x / T), Math.floor(p.y / T));
      let remove = p.life <= 0 || BULLET_BLOCK_TILES.has(tile);

      if (!remove) {
        if (p.from === 'player' || p.from === 'ally') {
          // Check hit vs Enemies
          for (const e of enemies) {
            if (e.hp > 0 && dist(p.x, p.y, e.x, e.y) < e.size * 0.45 + p.radius) {
              const ang = Math.atan2(p.vy, p.vx);
              const kf = p.knock || 140;
              damageTarget(e, p.dmg, Math.cos(ang) * kf, Math.sin(ang) * kf, p.stun || 0);
              remove = true;
              break;
            }
          }
          // Check hit vs Boss
          if (!remove && boss && boss.hp > 0 && dist(p.x, p.y, boss.x, boss.y) < boss.size * 0.5 + p.radius) {
            const ang = Math.atan2(p.vy, p.vx);
            damageTarget(boss, p.dmg, Math.cos(ang) * 120, Math.sin(ang) * 120, p.stun || 0);
            remove = true;
          }
        } else if (p.from === 'boss') {
          if (dist(p.x, p.y, player.x, player.y) < 16 + p.radius) {
            hurtPlayer(p.dmg, p.x, p.y);
            remove = true;
          }
        }
      }

      if (remove) {
        if (p.kind === 'flask') {
          SFX.flaskBreak();
          acidPools.push({ x: p.x, y: p.y, radius: 34, life: 4.5, maxLife: 4.5 });
          spawnParticles(p.x, p.y, '#6eff59', 12, 120, 4);
        } else if (p.kind === 'debris') {
          spawnParticles(p.x, p.y, '#9ea8b8', 7, 100, 4);
        } else {
          spawnParticles(p.x, p.y, p.color, 4, 80, 3);
        }
        projectiles.splice(i, 1);
      }
    }

    // 8. Visual FX Decay
    for (let i = slashEffects.length - 1; i >= 0; i--) {
      slashEffects[i].life -= dt;
      if (slashEffects[i].life <= 0) slashEffects.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= Math.pow(0.15, dt);
      pt.vy *= Math.pow(0.15, dt);
      if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.life -= dt;
      ft.y -= 28 * dt;
      if (ft.life <= 0) floatingTexts.splice(i, 1);
    }
    for (let i = afterimages.length - 1; i >= 0; i--) {
      afterimages[i].life -= dt;
      if (afterimages[i].life <= 0) afterimages.splice(i, 1);
    }
    for (let i = corpses.length - 1; i >= 0; i--) {
      corpses[i].life -= dt;
      if (corpses[i].life <= 0) corpses.splice(i, 1);
    }

    // 9. Camera Smooth Follow + Shake
    const targetCamX = clamp(player.x - CANVAS_W / 2, 0, Math.max(0, mapW * T - CANVAS_W));
    const targetCamY = clamp(player.y - CANVAS_H / 2, 0, Math.max(0, mapH * T - CANVAS_H));
    camera.x += (targetCamX - camera.x) * Math.min(1, dt * 9);
    camera.y += (targetCamY - camera.y) * Math.min(1, dt * 9);
    if (camera.shake > 0) camera.shake = Math.max(0, camera.shake - dt * 26);

    // 10. Interaction Prompt
    activeInteractTarget = findInteractTarget();
    if (activeInteractTarget) {
      interactPrompt.classList.remove('hidden');
      interactText.textContent = activeInteractTarget.label;
    } else {
      interactPrompt.classList.add('hidden');
    }

    // 11. Sync HUD
    syncHud();
  }

  // ---------- RENDERING ----------

  function render() {
    ctx.fillStyle = '#0b0e16';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    if (!floorData || !player) return;

    const shakeX = camera.shake > 0 ? (Math.random() - 0.5) * camera.shake * 2 : 0;
    const shakeY = camera.shake > 0 ? (Math.random() - 0.5) * camera.shake * 2 : 0;
    const camX = Math.round(camera.x + shakeX);
    const camY = Math.round(camera.y + shakeY);

    ctx.save();
    ctx.translate(-camX, -camY);

    // 1. Tilemap Layer
    const startCol = Math.max(0, Math.floor(camX / T) - 1);
    const endCol = Math.min(mapW - 1, Math.ceil((camX + CANVAS_W) / T) + 1);
    const startRow = Math.max(0, Math.floor(camY / T) - 1);
    const endRow = Math.min(mapH - 1, Math.ceil((camY + CANVAS_H) / T) + 1);
    const theme = floorData.theme;

    for (let ty = startRow; ty <= endRow; ty++) {
      for (let tx = startCol; tx <= endCol; tx++) {
        const ch = mapRows[ty][tx];
        const px = tx * T;
        const py = ty * T;

        if (ch === '_') {
          // Night sky rooftop void with twinkling pixel stars
          ctx.fillStyle = '#090e1c';
          ctx.fillRect(px, py, T, T);
          if ((tx * 17 + ty * 31) % 7 === 0) {
            ctx.fillStyle = ((tx + ty + Math.floor(gameTime * 2)) % 2 === 0) ? '#dceaff' : '#6f85ad';
            ctx.fillRect(px + ((tx * 13) % 30) + 4, py + ((ty * 19) % 30) + 4, 2, 2);
          }
          continue;
        }

        // Base Floor
        if (ch === ',') {
          ctx.fillStyle = ((tx + ty) % 2 === 0) ? theme.altA : theme.altB;
        } else if (ch === 'H') {
          ctx.fillStyle = '#2d3748';
        } else {
          ctx.fillStyle = ((tx + ty) % 2 === 0) ? theme.floorA : theme.floorB;
        }
        ctx.fillRect(px, py, T, T);

        // Subtle floor grid pixel detail
        ctx.fillStyle = 'rgba(0,0,0,0.09)';
        ctx.fillRect(px, py + T - 2, T, 2);
        ctx.fillRect(px + T - 2, py, 2, T);

        // Floor 5 cracked floor marks
        if (floorIdx === 4 && (tx * 7 + ty * 13) % 11 === 0 && ch === '.') {
          ctx.fillStyle = '#1b1416';
          ctx.fillRect(px + 8, py + 14, 14, 2);
          ctx.fillRect(px + 18, py + 16, 2, 10);
        }

        // Helipad Marking
        if (ch === 'H') {
          ctx.fillStyle = 'rgba(255, 216, 89, 0.14)';
          ctx.fillRect(px + 1, py + 1, T - 2, T - 2);
        }

        // Toxic Chemical Puddle
        if (ch === 'X') {
          const pulse = 0.65 + Math.sin(gameTime * 4 + tx + ty) * 0.2;
          ctx.fillStyle = `rgba(62, 230, 88, ${pulse * 0.55})`;
          ctx.fillRect(px + 4, py + 8, T - 8, T - 14);
          ctx.fillStyle = `rgba(170, 255, 140, ${pulse * 0.7})`;
          ctx.fillRect(px + 10, py + 14, 8, 6);
          ctx.fillRect(px + 22, py + 20, 6, 4);
        }

        // Walls & Props
        if (ch === '#') {
          ctx.fillStyle = theme.wallFace;
          ctx.fillRect(px, py, T, T);
          ctx.fillStyle = theme.wallTop;
          ctx.fillRect(px, py, T, T - 12);
          ctx.fillStyle = 'rgba(255,255,255,0.09)';
          ctx.fillRect(px, py, T, 3);
          ctx.fillStyle = 'rgba(0,0,0,0.35)';
          ctx.fillRect(px, py + T - 3, T, 3);
        } else if (ch === 'T') {
          SPRITES.draw(ctx, 'prop_table', px, py, T);
        } else if (ch === 'K') {
          SPRITES.draw(ctx, 'prop_shop', px, py, T);
        } else if (ch === 'B') {
          SPRITES.draw(ctx, 'prop_bed', px, py, T);
        } else if (ch === 'D') {
          SPRITES.draw(ctx, 'obs_debris1', px, py, T);
        } else if (ch === 'R') {
          SPRITES.draw(ctx, 'obs_debris2', px, py, T);
        } else if (ch === 'S') {
          SPRITES.draw(ctx, 'prop_stairs', px, py, T);
          // Pulsing beacon above stairs
          const locked = floorData.hasBoss && !bossDefeated;
          const glow = 0.55 + Math.sin(gameTime * 5) * 0.35;
          ctx.strokeStyle = locked ? `rgba(255, 70, 90, ${glow})` : `rgba(255, 224, 90, ${glow})`;
          ctx.lineWidth = 3;
          ctx.strokeRect(px + 2, py + 2, T - 4, T - 4);
        }
      }
    }

    // Rooftop Helipad Big "H" & Flashing Lights
    if (floorData.isRooftop && floorData.helicopter) {
      const hcx = 19.5 * T;
      const hcy = 10.5 * T;
      ctx.strokeStyle = '#ffd859';
      ctx.lineWidth = 5;
      ctx.strokeRect(14 * T + 8, 5 * T + 8, 10 * T - 16, 11 * T - 16);

      // Giant H
      ctx.fillStyle = 'rgba(255, 216, 89, 0.35)';
      ctx.fillRect(hcx - 56, hcy - 68, 18, 136);
      ctx.fillRect(hcx + 38, hcy - 68, 18, 136);
      ctx.fillRect(hcx - 56, hcy - 10, 112, 20);

      // Corner beacon lights
      const blink = Math.floor(gameTime * 4) % 2 === 0;
      const corners = [[14, 5], [23, 5], [14, 15], [23, 15]];
      for (const [cx, cy] of corners) {
        ctx.fillStyle = blink ? '#ff4f5e' : '#6e1d24';
        ctx.fillRect(cx * T + 14, cy * T + 14, 12, 12);
      }
    }

    // 2. Acid Pools (Boss flasks)
    for (const p of acidPools) {
      const alpha = Math.min(1, p.life / 1.0) * 0.65;
      ctx.fillStyle = `rgba(74, 240, 74, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(200, 255, 130, ${alpha * 0.8})`;
      ctx.fillRect(p.x - 8, p.y - 6, 8, 6);
      ctx.fillRect(p.x + 6, p.y + 4, 6, 6);
    }

    // 3. Supply Crates & Notes
    for (const c of crates) {
      if (c.opened) {
        ctx.globalAlpha = 0.4;
        SPRITES.draw(ctx, 'prop_crate', c.x - 18, c.y - 18, 36);
        ctx.globalAlpha = 1;
      } else {
        SPRITES.draw(ctx, 'prop_crate', c.x - 18, c.y - 18, 36);
        // Subtle sparkle
        if (Math.floor(gameTime * 3 + c.id) % 2 === 0) {
          ctx.fillStyle = '#ffe875';
          ctx.fillRect(c.x + 10, c.y - 18, 4, 4);
        }
      }
    }

    for (const note of notes) {
      SPRITES.draw(ctx, 'prop_note', note.x - 16, note.y - 16, 32);
      if (!note.read) {
        ctx.fillStyle = '#7df2a4';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('!', note.x, note.y - 16 + Math.sin(gameTime * 6) * 3);
      }
    }

    // 4. World Items (with bobbing animation & glow)
    for (const it of worldItems) {
      const bobY = Math.sin(it.bob) * 3;
      const spriteMap = {
        knife: 'item_knife',
        bat: 'item_bat',
        spear: 'item_spear',
        pistol: 'item_pistol',
        shotgun: 'item_shotgun',
        rifle: 'item_rifle',
        gun: 'item_pistol',
        ammo: 'item_ammo',
        debris: 'item_debris',
        lunchbox: 'item_lunchbox',
        can: 'item_can',
        water: 'item_water',
        medkit: 'item_medkit'
      };
      // Ground ring
      const isWeapon = ['knife', 'bat', 'spear', 'pistol', 'shotgun', 'rifle', 'gun'].includes(it.type);
      ctx.fillStyle = isWeapon
        ? 'rgba(255, 216, 89, 0.34)'
        : 'rgba(110, 235, 160, 0.25)';
      ctx.beginPath();
      ctx.arc(it.x, it.y + 6, 13, 0, Math.PI * 2);
      ctx.fill();
      SPRITES.draw(ctx, spriteMap[it.type] || 'item_can', it.x - 15, it.y - 15 + bobY, 30);
    }

    // 5. Dash Afterimages & Defeated Poses (All Zombie Types / Civilians / Scientist)
    for (const cp of corpses) {
      ctx.save();
      ctx.globalAlpha = cp.life < 1.0 ? clamp(cp.life, 0, 1) : 1;
      const eDef = ENEMY_DEFS[cp.kind];
      const zFilter = eDef && eDef.filter ? eDef.filter : null;
      const drawScale = eDef && eDef.scale ? eDef.scale * 0.85 : 1.25;
      SPRITES.drawSheet(ctx, cp.sheet, 'defeat', 0, cp.x, cp.y + 4, cp.size * drawScale, cp.flipX, { filter: zFilter });
      ctx.restore();
    }

    for (const ai of afterimages) {
      ctx.globalAlpha = (ai.life / 0.16) * 0.45;
      if (SPRITES.hasSheet('player')) {
        SPRITES.drawSheet(ctx, 'player', 'dash', 1, ai.x, ai.y, 44, ai.flip);
      } else {
        SPRITES.draw(ctx, 'player_0', ai.x - 17, ai.y - 18, 34, ai.flip);
      }
      ctx.globalAlpha = 1;
    }

    // 6. Depth-Sorted Entities (NPCs, Companions, Enemies, Boss, Player) — cull offscreen enemies for 60fps
    const renderList = [];
    npcs.forEach(n => renderList.push({ y: n.y, kind: 'npc', obj: n }));
    player.companions.forEach(c => renderList.push({ y: c.y, kind: 'companion', obj: c }));
    enemies.forEach(e => {
      if (e.x >= camX - 96 && e.x <= camX + CANVAS_W + 96 && e.y >= camY - 96 && e.y <= camY + CANVAS_H + 96) {
        renderList.push({ y: e.y, kind: 'enemy', obj: e });
      }
    });
    if (boss && boss.hp > 0) renderList.push({ y: boss.y, kind: 'boss', obj: boss });
    renderList.push({ y: player.y, kind: 'player', obj: player });
    renderList.sort((a, b) => a.y - b.y);

    for (const entry of renderList) {
      const o = entry.obj;

      if (entry.kind === 'companion') {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(o.x - 10, o.y + 12, 20, 6);
        const blink = o.invuln > 0 && Math.floor(gameTime * 16) % 2 === 0;
        if (!blink) {
          if (SPRITES.hasSheet(o.type)) {
            let cAnim = o.moving ? (o.panicTimer > 0 ? 'panic' : 'walk') : 'idle';
            let cFrame = o.moving ? o.walkAnim : gameTime * 4;
            if (o.hurtFlash > 0) { cAnim = 'hit'; cFrame = 0; }
            else if (o.attackAnim > 0) { cAnim = 'attack'; cFrame = Math.floor(((0.36 - o.attackAnim) / 0.36) * 4); }
            SPRITES.drawSheet(ctx, o.type, cAnim, cFrame, o.x, o.y, 44, o.facingX < 0, { flashWhite: o.hurtFlash > 0 });
          } else {
            SPRITES.draw(ctx, o.type, o.x - 16, o.y - 18, 32, o.facingX < 0, o.hurtFlash > 0);
          }
        }
        // Companion HP bar (shown whenever damaged so player knows to protect/heal them!)
        if (o.hp < o.maxHp) {
          const bw = 28;
          ctx.fillStyle = '#12151f';
          ctx.fillRect(o.x - bw / 2 - 1, o.y - 31, bw + 2, 6);
          ctx.fillStyle = o.hp <= o.maxHp * 0.4 ? '#ff5468' : '#5ef29e';
          ctx.fillRect(o.x - bw / 2, o.y - 30, Math.max(0, (o.hp / o.maxHp) * bw), 4);
        }
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = o.panicTimer > 0 ? '#ffd859' : '#7de3ff';
        ctx.fillText(o.panicTimer > 0 ? '위험!' : '동행', o.x, o.y - 34);
      } else if (entry.kind === 'npc') {
        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(o.x - 11, o.y + 12, 22, 6);
        if (o.type === 'soldier_0' && SPRITES.hasSheet('soldier')) {
          let sAnim = 'idle';
          let sFrame = gameTime * 4 + o.id;
          if (o.shootAnim > 0) {
            sAnim = 'shoot';
            sFrame = Math.floor(((0.28 - o.shootAnim) / 0.28) * 3);
          } else if (floorIdx === 2 && !o.ally) {
            // Wounded 3F scout soldier takes cover in tactical kneeling aim pose!
            sAnim = 'kneel';
            sFrame = 0;
          }
          SPRITES.drawSheet(ctx, 'soldier', sAnim, sFrame, o.x, o.y, 48, o.facingX < 0);
        } else if (SPRITES.hasSheet(o.type)) {
          let nAnim = o.moving ? 'panic' : 'idle';
          let nFrame = o.moving ? o.walkAnim : gameTime * 3.5 + o.id;
          if (o.hurtFlash > 0) { nAnim = 'hit'; nFrame = 0; }
          SPRITES.drawSheet(ctx, o.type, nAnim, nFrame, o.x, o.y, 44, o.facingX < 0, { flashWhite: o.hurtFlash > 0 });
        } else {
          const frameName = o.type === 'soldier_0'
            ? (Math.floor(gameTime * 3 + o.id) % 2 === 0 ? 'soldier_0' : 'soldier_1')
            : o.type;
          SPRITES.draw(ctx, frameName, o.x - 17, o.y - 18, 34, o.facingX < 0, o.hurtFlash > 0);
        }

        if (o.followable && o.hp < o.maxHp) {
          const bw = 28;
          ctx.fillStyle = '#12151f';
          ctx.fillRect(o.x - bw / 2 - 1, o.y - 31, bw + 2, 6);
          ctx.fillStyle = '#ff5468';
          ctx.fillRect(o.x - bw / 2, o.y - 30, Math.max(0, (o.hp / o.maxHp) * bw), 4);
        }

        // Name tag / quest icon
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = o.ally ? '#8aff9e' : '#8fd3ff';
        ctx.fillText(o.ally ? '군인' : '민간인', o.x, o.y - 34);
        if (!o.talked) {
          ctx.fillStyle = '#ffe866';
          ctx.font = 'bold 13px monospace';
          ctx.fillText('!', o.x, o.y - 44 + Math.sin(gameTime * 6) * 2);
        }
      } else if (entry.kind === 'enemy') {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(o.x - o.size * 0.38, o.y + o.size * 0.34, o.size * 0.76, 6);
        const eDef = ENEMY_DEFS[o.kind] || ENEMY_DEFS.zombie;
        const sheetName = eDef.sheet || 'zombie';
        if (SPRITES.hasSheet(sheetName)) {
          let anim = o.moving ? 'walk' : 'idle';
          let frame = o.moving ? o.walkAnim : gameTime * 4 + o.id;
          if (o.hurtFlash > 0 || o.stunTimer > 0) {
            anim = 'hit';
            frame = o.stunTimer > 0 ? 1 : 0;
          } else if (o.lungeTimer > 0) {
            anim = 'attack';
            const attackFrames = sheetName === 'zombie' ? 8 : 4;
            frame = Math.floor(((0.48 - o.lungeTimer) / 0.48) * attackFrames);
          }
          SPRITES.drawSheet(ctx, sheetName, anim, frame, o.x, o.y, o.size * (eDef.scale || 1.45), o.facingX < 0, {
            flashWhite: o.hurtFlash > 0,
            filter: eDef.filter || null
          });
        } else {
          const frame = `${o.sprite}_${Math.floor(o.walkAnim) % 2}`;
          SPRITES.draw(ctx, frame, o.x - o.size / 2, o.y - o.size / 2, o.size, o.facingX < 0, o.hurtFlash > 0);
        }

        if (o.stunTimer > 0) {
          ctx.fillStyle = '#ffe866';
          ctx.font = 'bold 11px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('★기절', o.x, o.y - o.size * 0.72 - 6);
        }

        // Enemy HP Bar (when damaged)
        if (o.hp < o.maxHp) {
          const bw = 28;
          ctx.fillStyle = '#12151f';
          ctx.fillRect(o.x - bw / 2 - 1, o.y - o.size * 0.72, bw + 2, 6);
          ctx.fillStyle = '#e63946';
          ctx.fillRect(o.x - bw / 2, o.y - o.size * 0.72 + 1, Math.max(0, (o.hp / o.maxHp) * bw), 4);
        }
      } else if (entry.kind === 'boss') {
        // Toxic boss aura
        ctx.fillStyle = 'rgba(90, 255, 110, 0.18)';
        ctx.beginPath();
        ctx.arc(o.x, o.y + 4, 28 + Math.sin(gameTime * 6) * 3, 0, Math.PI * 2);
        ctx.fill();
        if (SPRITES.hasSheet('scientist')) {
          let bAnim = o.active ? 'walk' : 'idle';
          let bFrame = o.active ? o.walkAnim : gameTime * 4;
          if (o.hurtFlash > 0 || o.stunTimer > 0) {
            bAnim = 'hit';
            bFrame = o.stunTimer > 0 ? 1 : 0;
          } else if (o.attackAnim > 0) {
            bAnim = 'attack';
            bFrame = Math.floor(((0.52 - o.attackAnim) / 0.52) * 4);
          }
          SPRITES.drawSheet(ctx, 'scientist', bAnim, bFrame, o.x, o.y, 52, o.facingX < 0, {
            flashWhite: o.hurtFlash > 0
          });
        } else {
          const frame = `scientist_${Math.floor(o.walkAnim) % 2}`;
          SPRITES.draw(ctx, frame, o.x - 21, o.y - 22, 42, o.facingX < 0, o.hurtFlash > 0);
        }
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#9dff7a';
        ctx.fillText('🧪 DR. K', o.x, o.y - 32);
      } else if (entry.kind === 'player') {
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fillRect(o.x - 11, o.y + 12, 22, 6);
        const blink = o.invuln > 0 && Math.floor(gameTime * 18) % 2 === 0;
        if (!blink) {
          if (SPRITES.hasSheet('player')) {
            let pAnim = o.moving ? 'walk' : 'idle';
            let pFrame = o.moving ? o.walkAnim : gameTime * 4;
            if (o.hurtFlash > 0) {
              pAnim = 'hit';
              pFrame = 0;
            } else if (o.dashTimer > 0) {
              pAnim = 'dash';
              pFrame = gameTime * 18;
            } else if (o.attackAnim > 0) {
              pAnim = o.attackAnimKind === 'shoot' ? 'shoot' : 'melee';
              const dur = o.attackAnimKind === 'shoot' ? 0.24 : 0.26;
              pFrame = Math.floor(((dur - o.attackAnim) / dur) * 4);
            }
            SPRITES.drawSheet(ctx, 'player', pAnim, pFrame, o.x, o.y, 46, o.facingX < 0, { flashWhite: o.hurtFlash > 0 });
          } else {
            const frame = o.moving ? `player_${Math.floor(o.walkAnim) % 2}` : 'player_0';
            SPRITES.draw(ctx, frame, o.x - 18, o.y - 19, 36, o.facingX < 0, o.hurtFlash > 0);
          }

          // Subtle weapon icon when not mid-sheet attack animation
          if (o.attackAnim <= 0 && o.dashTimer <= 0 && o.equipped !== 'knife') {
            const wDef = WEAPON_DEFS[o.equipped];
            if (wDef) {
              const wx = o.x + Math.cos(o.aimAngle) * 15 - 9;
              const wy = o.y + Math.sin(o.aimAngle) * 15 - 9;
              SPRITES.draw(ctx, wDef.sprite, wx, wy, 18, o.facingX < 0);
            }
          }
        }
      }
    }

    // 7. Rooftop Helicopter (Drawn over helipad)
    if (floorData.isRooftop && floorData.helicopter) {
      const hx = floorData.helicopter.x * T + T / 2;
      const hy = floorData.helicopter.y * T + T / 2;
      SPRITES.drawHelicopter(ctx, hx, hy, 2.3, gameTime * 16);
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffe866';
      ctx.fillText('🚁 구조 헬기 [E 탑승]', hx, hy - 58 + Math.sin(gameTime * 5) * 3);
    }

    // 8. Melee Slash / Thrust Effects
    for (const s of slashEffects) {
      const t = s.life / s.maxLife;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.ang);
      if (s.kind === 'knife') {
        ctx.strokeStyle = `rgba(235, 248, 255, ${t})`;
        ctx.lineWidth = 7 * t;
        ctx.beginPath();
        ctx.arc(0, 0, s.range * 0.78, -0.95, 0.95);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 224, 110, ${t * 0.7})`;
        ctx.lineWidth = 3 * t;
        ctx.beginPath();
        ctx.arc(0, 0, s.range * 0.9, -0.8, 0.8);
        ctx.stroke();
      } else if (s.kind === 'bat') {
        // Heavy wide baseball bat impact arc!
        ctx.strokeStyle = `rgba(255, 214, 130, ${t})`;
        ctx.lineWidth = 11 * t;
        ctx.beginPath();
        ctx.arc(0, 0, s.range * 0.82, -1.18, 1.18);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 255, 255, ${t * 0.85})`;
        ctx.lineWidth = 4 * t;
        ctx.beginPath();
        ctx.arc(0, 0, s.range * 0.94, -1.05, 1.05);
        ctx.stroke();
      } else if (s.kind === 'spear') {
        // Long thrust beam
        ctx.fillStyle = `rgba(220, 245, 255, ${t * 0.9})`;
        ctx.fillRect(10, -4 * t, s.range, 8 * t);
        ctx.fillStyle = `rgba(255, 225, 115, ${t})`;
        ctx.beginPath();
        ctx.moveTo(s.range + 16, 0);
        ctx.lineTo(s.range - 6, -9 * t);
        ctx.lineTo(s.range - 6, 9 * t);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 9. Projectiles
    for (const p of projectiles) {
      if (p.kind === 'flask') {
        ctx.fillStyle = '#183d1a';
        ctx.fillRect(p.x - 6, p.y - 6, 12, 12);
        ctx.fillStyle = '#73ff59';
        ctx.fillRect(p.x - 4, p.y - 4, 8, 8);
      } else if (p.kind === 'debris') {
        SPRITES.draw(ctx, 'item_debris', p.x - 10, p.y - 10, 20);
      } else {
        // Bullet + tracer tail
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.025, p.y - p.vy * 0.025);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(p.x - 2, p.y - 2, 5, 5);
      }
    }

    // 10. Particles & Floating Damage Numbers
    for (const pt of particles) {
      ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    for (const ft of floatingTexts) {
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.font = `bold ${ft.size}px monospace`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000';
      ctx.fillText(ft.text, Math.round(ft.x) + 1, Math.round(ft.y) + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    // Floor Atmosphere Tint & Subtle Vignette
    ctx.fillStyle = theme.ambient;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // 5F Emergency Red Flash Pulse
    if (floorIdx === 4) {
      const alarmAlpha = (Math.sin(gameTime * 3.5) * 0.5 + 0.5) * 0.07;
      ctx.fillStyle = `rgba(255, 40, 40, ${alarmAlpha})`;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    // Hurt Screen Edge Flash
    if (player.hurtFlash > 0) {
      ctx.fillStyle = `rgba(255, 30, 50, ${player.hurtFlash * 1.1})`;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    // Render Minimap only when toggled ON with [M]
    if (showMinimap) renderMinimap();
  }

  function renderMinimap() {
    const mw = miniCanvas.width;
    const mh = miniCanvas.height;
    miniCtx.fillStyle = '#0a0d14';
    miniCtx.fillRect(0, 0, mw, mh);

    const sx = mw / mapW;
    const sy = mh / mapH;

    for (let ty = 0; ty < mapH; ty++) {
      for (let tx = 0; tx < mapW; tx++) {
        const ch = mapRows[ty][tx];
        if (ch === '#') miniCtx.fillStyle = '#475673';
        else if (ch === '_') miniCtx.fillStyle = '#080c17';
        else if (ch === 'D' || ch === 'R') miniCtx.fillStyle = '#9e7054';
        else if (ch === 'T' || ch === 'K' || ch === 'B') miniCtx.fillStyle = '#334057';
        else if (ch === 'S') miniCtx.fillStyle = Math.floor(gameTime * 4) % 2 === 0 ? '#ffe866' : '#ffaa00';
        else if (ch === 'H') miniCtx.fillStyle = '#485b78';
        else miniCtx.fillStyle = '#182030';
        miniCtx.fillRect(tx * sx, ty * sy, Math.ceil(sx), Math.ceil(sy));
      }
    }

    // Items
    miniCtx.fillStyle = '#ffd859';
    for (const it of worldItems) {
      miniCtx.fillRect((it.x / T) * sx - 1, (it.y / T) * sy - 1, 2.5, 2.5);
    }

    // NPCs (Soldiers = green, Unrecruited Civilians = sky blue)
    for (const n of npcs) {
      miniCtx.fillStyle = n.ally ? '#5eff89' : '#63caff';
      miniCtx.fillRect((n.x / T) * sx - 1.5, (n.y / T) * sy - 1.5, 3.5, 3.5);
    }

    // Accompanying Civilians (cyan)
    miniCtx.fillStyle = '#7df2ff';
    for (const c of player.companions) {
      miniCtx.fillRect((c.x / T) * sx - 1.5, (c.y / T) * sy - 1.5, 3.5, 3.5);
    }

    // Enemies
    miniCtx.fillStyle = '#ff4f5e';
    for (const e of enemies) {
      miniCtx.fillRect((e.x / T) * sx - 1, (e.y / T) * sy - 1, 2.5, 2.5);
    }

    // Boss
    if (boss && boss.hp > 0) {
      miniCtx.fillStyle = '#b6ff4f';
      miniCtx.fillRect((boss.x / T) * sx - 2.5, (boss.y / T) * sy - 2.5, 5, 5);
    }

    // Rooftop Helicopter
    if (floorData.isRooftop && floorData.helicopter) {
      miniCtx.fillStyle = '#6bff99';
      miniCtx.fillRect(floorData.helicopter.x * sx - 3, floorData.helicopter.y * sy - 3, 6, 6);
    }

    // Player
    miniCtx.fillStyle = '#ffffff';
    miniCtx.fillRect((player.x / T) * sx - 2, (player.y / T) * sy - 2, 4, 4);
  }

  // ---------- HUD & HOTBAR SYNC ----------

  function syncHud() {
    document.getElementById('player-level').textContent = `LV.${player.level}`;
    document.getElementById('hp-bar-fill').style.width = `${clamp((player.hp / player.maxHp) * 100, 0, 100)}%`;
    document.getElementById('hp-text').textContent = `${Math.ceil(player.hp)} / ${player.maxHp}`;

    document.getElementById('sp-bar-fill').style.width = `${clamp((player.sp / player.maxSp) * 100, 0, 100)}%`;
    document.getElementById('sp-text').textContent = `${Math.floor(player.sp)} / ${player.maxSp}`;

    document.getElementById('xp-bar-fill').style.width = `${clamp((player.xp / player.xpNext) * 100, 0, 100)}%`;
    document.getElementById('xp-text').textContent = `${player.xp} / ${player.xpNext}`;

    const wDef = WEAPON_DEFS[player.equipped];
    document.getElementById('stat-weapon').textContent = wDef ? wDef.name : '칼';
    document.getElementById('stat-kills').textContent = player.kills;
    document.getElementById('stat-ammo').textContent = player.ammo;
    document.getElementById('stat-companions').textContent = `${player.companions.length}명`;

    const totalEnemies = enemies.length + (boss && boss.hp > 0 ? 1 : 0);
    const enemyTxt = floorData.isRooftop ? '안전 (옥상)' : `적: ${totalEnemies}`;
    document.getElementById('zombie-counter').textContent = enemyTxt;
    document.getElementById('minimap-zombie-counter').textContent = enemyTxt;

    if (boss && boss.active && boss.hp > 0) {
      bossHud.classList.remove('hidden');
      document.getElementById('boss-hp-fill').style.width = `${clamp((boss.hp / boss.maxHp) * 100, 0, 100)}%`;
      document.getElementById('boss-hp-text').textContent = `${Math.max(0, Math.ceil(boss.hp))} / ${boss.maxHp}`;
    }
  }

  function renderHotbar() {
    // Bottom item bar removed per user preference; refresh Tab item modal if currently open
    if (state === 'INVENTORY') renderInventoryModal();
  }

  function equipWeapon(id) {
    if (id === 'debris') {
      if (player.weapons.debris <= 0) {
        showToast('건물조각이 없습니다!', 'warn');
        return;
      }
      player.equipped = 'debris';
      renderHotbar();
      return;
    }
    if (!player.weapons[id]) {
      const isGun = (id === 'pistol' || id === 'shotgun' || id === 'rifle');
      showToast(isGun ? `[${WEAPON_DEFS[id].name}]은(는) 4층 군인 방어선부터 얻을 수 있습니다!` : `[${WEAPON_DEFS[id].name}]을(를) 아직 얻지 못했습니다!`, 'warn');
      return;
    }
    player.equipped = id;
    SFX.talk();
    renderHotbar();
  }

  function renderInventoryModal() {
    const wList = document.getElementById('inv-weapons');
    wList.innerHTML = '';
    WEAPON_ORDER.forEach(id => {
      const def = WEAPON_DEFS[id];
      const has = id === 'debris' ? player.weapons.debris > 0 : !!player.weapons[id];
      const isGun = (id === 'pistol' || id === 'shotgun' || id === 'rifle');
      const el = document.createElement('div');
      el.className = 'inv-item' + (has ? ' usable' : '');
      const statusText = id === 'debris'
        ? `${player.weapons.debris}개`
        : isGun && has
          ? (player.equipped === id ? `장착 중 (탄약 ${player.ammo})` : `탄약 ${player.ammo} (장착)`)
          : has ? (player.equipped === id ? '장착 중' : '클릭 장착') : '미획득';
      el.innerHTML = `
        <span class="inv-item-left">
          <img class="inv-icon" src="${ICON_URLS[def.sprite]}" alt="${def.name}" />
          <span><b>[${def.key}] ${def.name}</b><br/><small style="color:#9cb0d4">${def.desc}</small></span>
        </span>
        <span style="color:${player.equipped === id ? '#ffd859' : has ? '#7dff9b' : '#7b8aa6'};font-weight:bold">${statusText}</span>
      `;
      if (has) {
        el.addEventListener('click', () => {
          equipWeapon(id);
          renderInventoryModal();
        });
      }
      wList.appendChild(el);
    });

    const fList = document.getElementById('inv-foods');
    fList.innerHTML = '';
    ['lunchbox', 'can', 'water', 'medkit'].forEach(id => {
      const def = FOOD_DEFS[id];
      const cnt = player.foods[id] || 0;
      const el = document.createElement('div');
      el.className = 'inv-item' + (cnt > 0 ? ' usable' : '');
      el.innerHTML = `
        <span class="inv-item-left">
          <img class="inv-icon" src="${ICON_URLS[def.sprite]}" alt="${def.name}" />
          <span><b>${def.name}</b><br/><small style="color:#9cb0d4">${def.desc}</small></span>
        </span>
        <span style="color:${cnt > 0 ? '#ffe866' : '#7b8aa6'};font-weight:bold">x${cnt}</span>
      `;
      if (cnt > 0) {
        el.addEventListener('click', () => consumeFood(id));
      }
      fList.appendChild(el);
    });

    const logEl = document.getElementById('inv-story-log');
    logEl.innerHTML = storyLog.map(e => `<div style="margin-bottom:6px;"><b style="color:#ffd859">${e.title}</b><br/>${e.text}</div>`).join('');
  }

  // ---------- TITLE SPRITE PREVIEW & CUTSCENES ----------

  function drawTitleSpriteStrip() {
    const sc = document.getElementById('title-sprite-strip');
    const sctx = sc.getContext('2d');
    sctx.imageSmoothingEnabled = false;
    sctx.clearRect(0, 0, sc.width, sc.height);
    const list = ['player_0', 'civ1', 'civ2', 'civ3', 'civ4', 'soldier_0', 'scientist_0', 'zombie_0'];
    list.forEach((name, idx) => {
      SPRITES.draw(sctx, name, idx * 48 + 4, 10, 42, idx >= 6);
    });
  }

  function renderIntroCanvas() {
    const ic = document.getElementById('intro-canvas');
    const ictx = ic.getContext('2d');
    ictx.imageSmoothingEnabled = false;
    const w = ic.width;
    const h = ic.height;
    const slide = INTRO_SLIDES[introSlideIdx];
    const t = cutsceneTick;

    // Night Sky
    ictx.fillStyle = '#0d1324';
    ictx.fillRect(0, 0, w, h);

    // Stars & Moon
    ictx.fillStyle = '#dce8ff';
    for (let i = 0; i < 28; i++) {
      ictx.fillRect((i * 53) % w, (i * 29) % 130, 2, 2);
    }
    ictx.fillStyle = '#fff0b3';
    ictx.fillRect(540, 28, 34, 34);
    ictx.fillStyle = '#0d1324';
    ictx.fillRect(550, 28, 24, 24);

    // Ground
    ictx.fillStyle = '#1b202e';
    ictx.fillRect(0, 252, w, 48);

    // 5-Story Building Silhouette
    const bx = 210;
    const bw = 220;
    const floorH = 38;
    const topY = 252 - floorH * 5;
    ictx.fillStyle = '#2c364a';
    ictx.fillRect(bx, topY, bw, floorH * 5);
    ictx.strokeStyle = '#536485';
    ictx.lineWidth = 4;
    ictx.strokeRect(bx, topY, bw, floorH * 5);

    // Draw 5 Floors
    for (let f = 0; f < 5; f++) {
      const fy = topY + f * floorH;
      const floorNum = 5 - f;
      ictx.fillStyle = '#1a2233';
      ictx.fillRect(bx + 6, fy + 4, bw - 12, floorH - 8);

      // Windows glowing green on scene 1 & 2
      const infectedGlow = slide.scene >= 1;
      for (let win = 0; win < 5; win++) {
        if (infectedGlow) {
          ictx.fillStyle = (floorNum === 3) ? '#4f7ea8' : (Math.floor(t * 4 + win + f) % 2 === 0 ? '#57e863' : '#2e9e3e');
        } else {
          ictx.fillStyle = '#f2d98d';
        }
        ictx.fillRect(bx + 18 + win * 38, fy + 10, 24, 18);
      }

      // Floor label
      ictx.fillStyle = '#cbd8f0';
      ictx.font = 'bold 12px monospace';
      ictx.fillText(`${floorNum}F`, bx - 28, fy + 24);
    }

    // Scene-specific animated pixel characters
    if (slide.scene === 0) {
      // Scientist on roof throwing glowing chemical flask!
      if (SPRITES.hasSheet('scientist')) {
        SPRITES.drawSheet(ictx, 'scientist', 'attack', Math.floor(t * 4) % 4, bx + 110, topY - 22, 54, false);
      } else {
        SPRITES.draw(ictx, Math.floor(t * 4) % 2 === 0 ? 'scientist_0' : 'scientist_1', bx + 86, topY - 46, 48);
      }
      // Vial pulsing
      ictx.fillStyle = '#6bff59';
      ictx.fillRect(bx + 136, topY - 22 + Math.sin(t * 8) * 3, 10, 14);
      ictx.fillStyle = 'rgba(100, 255, 90, 0.3)';
      ictx.beginPath();
      ictx.arc(bx + 141, topY - 15, 16 + Math.sin(t * 6) * 4, 0, Math.PI * 2);
      ictx.fill();
    } else if (slide.scene === 1) {
      // Spreading toxic green gas clouds + Red warning flash
      for (let i = 0; i < 14; i++) {
        const gx = bx + 20 + ((i * 37) % 180) + Math.sin(t * 2 + i) * 12;
        const gy = topY + ((i * 29 + t * 28) % 190);
        ictx.fillStyle = 'rgba(85, 255, 95, 0.35)';
        ictx.beginPath();
        ictx.arc(gx, gy, 18 + (i % 3) * 6, 0, Math.PI * 2);
        ictx.fill();
      }
      if (SPRITES.hasSheet('zombie')) {
        SPRITES.drawSheet(ictx, 'zombie', 'walk', Math.floor(t * 6) % 4, 86, 232, 62, false);
        SPRITES.drawSheet(ictx, SPRITES.hasSheet('zombie_crawler') ? 'zombie_crawler' : 'zombie', 'attack', Math.floor(t * 6) % 4, 146, 240, 48, false);
        SPRITES.drawSheet(ictx, SPRITES.hasSheet('zombie_charger') ? 'zombie_charger' : 'zombie', 'attack', Math.floor(t * 6) % 4, 482, 232, 62, true);
        SPRITES.drawSheet(ictx, SPRITES.hasSheet('zombie_brute') ? 'zombie_brute' : 'zombie', 'attack', Math.floor(t * 5) % 4, 550, 224, 78, true);
      } else {
        SPRITES.draw(ictx, 'zombie_0', 80, 206, 48);
        SPRITES.draw(ictx, 'infected_0', 128, 206, 48);
        SPRITES.draw(ictx, 'zsoldier_0', 464, 206, 48, true);
        SPRITES.draw(ictx, 'brute_0', 512, 200, 54, true);
      }
      if (Math.floor(t * 4) % 2 === 0) {
        ictx.fillStyle = 'rgba(255, 50, 60, 0.14)';
        ictx.fillRect(0, 0, w, h);
      }
    } else {
      // Helicopter hovering above rooftop + Player standing brave at 1F!
      SPRITES.drawHelicopter(ictx, bx + 115, topY - 38 + Math.sin(t * 3) * 4, 1.35, t * 18);
      SPRITES.draw(ictx, Math.floor(t * 5) % 2 === 0 ? 'player_0' : 'player_1', 110, 204, 50);
      SPRITES.draw(ictx, 'item_knife', 152, 218, 24);
      if (SPRITES.hasSheet('zombie')) {
        SPRITES.drawSheet(ictx, 'zombie', 'walk', Math.floor(t * 6) % 4, 496, 232, 64, true);
        SPRITES.drawSheet(ictx, 'zombie', 'attack', Math.floor(t * 6) % 8, 548, 232, 64, true, { filter: 'hue-rotate(28deg) saturate(1.9) brightness(1.14)' });
      } else {
        SPRITES.draw(ictx, 'zombie_0', 475, 206, 48, true);
        SPRITES.draw(ictx, 'infected_1', 525, 206, 48, true);
      }
    }
  }

  function startEndingCutscene() {
    state = 'ENDING';
    cutsceneTick = 0;
    hideGameHud();
    endingScreen.classList.remove('hidden');

    const mins = Math.floor(playSeconds / 60);
    const secs = Math.floor(playSeconds % 60).toString().padStart(2, '0');
    const rescued = player.companions.length;
    const infectedCount = player.infectedCivilians || 0;
    document.getElementById('ending-text').textContent = rescued > 0
      ? `좀비 떼가 들끓는 5층 약물 테러 빌딩에서 ${rescued}명의 민간인 생존자와 함께 옥상 헬기에 탑승했습니다!${infectedCount > 0 ? ` (안타깝게도 ${infectedCount}명의 민간인이 감염되었습니다.)` : ' 단 한 명의 희생도 없이 완벽히 구출했습니다!'}`
      : '좀비 떼가 들끓는 5층 약물 테러 빌딩에서 끝내 살아남아 옥상 헬기에 탑승했습니다! 저 아래 붕괴된 빌딩을 뒤로한 채, 구조 헬기가 새벽 하늘로 힘차게 날아오릅니다!';
    document.getElementById('ending-stats').innerHTML = `
      <div class="stat-card"><span class="s-val">${mins}:${secs}</span><span class="s-lbl">탈출 시간</span></div>
      <div class="stat-card"><span class="s-val">LV.${player.level}</span><span class="s-lbl">최종 레벨</span></div>
      <div class="stat-card"><span class="s-val">${player.kills}</span><span class="s-lbl">처치한 좀비</span></div>
      <div class="stat-card"><span class="s-val">${rescued}명 / 감염 ${infectedCount}</span><span class="s-lbl">민간인 구출 현황</span></div>
    `;
  }

  function renderEndingCanvas() {
    const ec = document.getElementById('ending-canvas');
    const ectx = ec.getContext('2d');
    ectx.imageSmoothingEnabled = false;
    const w = ec.width;
    const h = ec.height;
    const t = cutsceneTick;

    // Dawn gradient sky
    const grad = ectx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#132347');
    grad.addColorStop(0.65, '#3b4f78');
    grad.addColorStop(1, '#d97a54');
    ectx.fillStyle = grad;
    ectx.fillRect(0, 0, w, h);

    // Rising Sun
    ectx.fillStyle = '#ffe285';
    ectx.beginPath();
    ectx.arc(540, 240, 46, 0, Math.PI * 2);
    ectx.fill();

    // Distant City Silhouette
    ectx.fillStyle = '#1c2436';
    for (let i = 0; i < 14; i++) {
      const bh = 40 + ((i * 37) % 70);
      ectx.fillRect(i * 48, h - bh, 42, bh);
    }

    // The 5-Story Bio Tower shrinking behind on left
    const bx = 56;
    const by = 138;
    ectx.fillStyle = '#252c3b';
    ectx.fillRect(bx, by, 120, 162);
    ectx.strokeStyle = '#536280';
    ectx.lineWidth = 3;
    ectx.strokeRect(bx, by, 120, 162);
    for (let f = 0; f < 5; f++) {
      for (let win = 0; win < 3; win++) {
        ectx.fillStyle = f === 0 ? '#ff6247' : '#53c75e';
        ectx.fillRect(bx + 14 + win * 34, by + 12 + f * 30, 20, 14);
      }
    }

    // Helicopter flying up and across the dawn sky!
    const lift = Math.min(1, t / 3.8);
    const hx = 140 + lift * 260 + Math.sin(t * 2) * 8;
    const hy = 118 - lift * 38 + Math.cos(t * 3) * 5;
    SPRITES.drawHelicopter(ectx, hx, hy, 1.9, t * 20);

    // Survivor, rescued civilians & pilot celebration strip
    const cast = ['player_0', ...player.companions.map(c => c.type), 'soldier_0'];
    const startX = 580 - cast.length * 46;
    cast.forEach((sp, idx) => {
      const hop = Math.abs(Math.sin(t * 5 + idx)) * -4;
      SPRITES.draw(ectx, sp, startX + idx * 46, 246 + hop, 40, idx === cast.length - 1);
    });
  }

  // ---------- SCREEN FLOW ----------

  function showGameHud() {
    hudTopLeft.classList.remove('hidden');
    hudTopRight.classList.remove('hidden');
  }

  function hideGameHud() {
    hudTopLeft.classList.add('hidden');
    hudTopRight.classList.add('hidden');
    bossHud.classList.add('hidden');
    interactPrompt.classList.add('hidden');
    dialogueBox.classList.add('hidden');
  }

  function startNewGame(skipIntro = false) {
    titleScreen.classList.add('hidden');
    gameoverScreen.classList.add('hidden');
    endingScreen.classList.add('hidden');
    storyLog = [];
    playSeconds = 0;
    player = createFreshPlayer();

    if (skipIntro) {
      showGameHud();
      loadFloor(0, true);
    } else {
      introSlideIdx = 0;
      cutsceneTick = 0;
      state = 'INTRO';
      introScreen.classList.remove('hidden');
      updateIntroSlideUI();
    }
  }

  function updateIntroSlideUI() {
    const slide = INTRO_SLIDES[introSlideIdx];
    document.getElementById('intro-chapter').textContent = slide.tag;
    document.getElementById('intro-text').textContent = slide.text;
    document.getElementById('btn-intro-next').textContent =
      introSlideIdx === INTRO_SLIDES.length - 1 ? '1층으로 진입 ▶' : '다음 ▶';
    if (slide.scene === 1) SFX.alarm();
    else SFX.talk();
  }

  // ---------- INPUT & UI EVENTS ----------

  window.addEventListener('keydown', e => {
    keys[e.code] = true;

    if (state === 'INTRO') {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        document.getElementById('btn-intro-next').click();
      }
      return;
    }

    if (state === 'DIALOGUE') {
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') {
        e.preventDefault();
        advanceDialogue();
      }
      return;
    }

    if (e.code === 'Tab') {
      e.preventDefault();
    }

    if (state === 'INVENTORY') {
      if (e.code === 'Tab' || e.code === 'Escape') {
        inventoryModal.classList.add('hidden');
        state = 'PLAYING';
      }
      return;
    }

    if (state !== 'PLAYING') return;

    if (e.code === 'Digit1') equipWeapon('knife');
    if (e.code === 'Digit2') equipWeapon('bat');
    if (e.code === 'Digit3') equipWeapon('spear');
    if (e.code === 'Digit4') equipWeapon('pistol');
    if (e.code === 'Digit5') equipWeapon('shotgun');
    if (e.code === 'Digit6') equipWeapon('rifle');
    if (e.code === 'Digit7') equipWeapon('debris');
    if (e.code === 'KeyQ' || e.code === 'KeyH') consumeFood();
    if (e.code === 'KeyE') triggerInteraction();

    if (e.code === 'KeyB') {
      showObjective = !showObjective;
      objectivePanel.classList.toggle('hidden', !showObjective);
      SFX.talk();
      return;
    }

    if (e.code === 'KeyM') {
      showMinimap = !showMinimap;
      minimapPanel.classList.toggle('hidden', !showMinimap);
      SFX.talk();
      return;
    }

    if (e.code === 'Tab') {
      state = 'INVENTORY';
      renderInventoryModal();
      inventoryModal.classList.remove('hidden');
      return;
    }

    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      if (player.dashCd <= 0 && player.sp >= 24) {
        player.sp -= 24;
        player.dashCd = 0.65;
        player.dashTimer = 0.16;
        let dx = (keys['KeyD'] || keys['ArrowRight'] ? 1 : 0) - (keys['KeyA'] || keys['ArrowLeft'] ? 1 : 0);
        let dy = (keys['KeyS'] || keys['ArrowDown'] ? 1 : 0) - (keys['KeyW'] || keys['ArrowUp'] ? 1 : 0);
        const ang = (dx !== 0 || dy !== 0) ? Math.atan2(dy, dx) : player.aimAngle;
        player.dashVx = Math.cos(ang) * 520;
        player.dashVy = Math.sin(ang) * 520;
        SFX.dash();
      }
    }

    if (e.code === 'Space') {
      e.preventDefault();
    }
  });

  window.addEventListener('keyup', e => {
    keys[e.code] = false;
  });

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    mouse.y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
  });

  canvas.addEventListener('mousedown', e => {
    if (e.button === 0) {
      mouse.down = true;
      if (state === 'PLAYING') performPlayerAttack();
    }
  });

  window.addEventListener('mouseup', e => {
    if (e.button === 0) mouse.down = false;
  });

  window.addEventListener('blur', () => {
    keys = {};
    mouse.down = false;
  });

  dialogueBox.addEventListener('click', () => {
    if (state === 'DIALOGUE') advanceDialogue();
  });

  // Buttons
  document.getElementById('btn-start-game').addEventListener('click', () => startNewGame(false));
  document.getElementById('btn-skip-intro-start').addEventListener('click', () => startNewGame(true));

  document.getElementById('btn-intro-next').addEventListener('click', () => {
    introSlideIdx++;
    if (introSlideIdx >= INTRO_SLIDES.length) {
      introScreen.classList.add('hidden');
      showGameHud();
      loadFloor(0, true);
    } else {
      updateIntroSlideUI();
    }
  });

  document.getElementById('btn-intro-skip').addEventListener('click', () => {
    introScreen.classList.add('hidden');
    showGameHud();
    loadFloor(0, true);
  });

  document.getElementById('btn-close-inv').addEventListener('click', () => {
    inventoryModal.classList.add('hidden');
    state = 'PLAYING';
  });

  document.getElementById('btn-mute').addEventListener('click', e => {
    const isMuted = SFX.toggleMute();
    e.target.textContent = isMuted ? '소리 OFF' : '소리 ON';
  });

  document.getElementById('btn-retry-floor').addEventListener('click', () => {
    gameoverScreen.classList.add('hidden');
    player.hp = player.maxHp;
    player.sp = player.maxSp;
    loadFloor(floorIdx, false);
  });

  document.getElementById('btn-restart-all').addEventListener('click', () => {
    startNewGame(true);
  });

  document.getElementById('btn-play-again').addEventListener('click', () => {
    endingScreen.classList.add('hidden');
    titleScreen.classList.remove('hidden');
    state = 'TITLE';
  });

  // Expose debug helper for smooth verification if needed
  window.__GAME_DEBUG__ = {
    getState: () => ({ state, floorIdx, floorName: floorData && floorData.name, enemies: enemies.length, player }),
    jumpFloor: idx => {
      titleScreen.classList.add('hidden');
      introScreen.classList.add('hidden');
      if (!player) player = createFreshPlayer();
      if (idx >= 3) {
        player.weapons.bat = true;
        player.weapons.spear = true;
        player.weapons.pistol = true;
        player.weapons.shotgun = true;
        player.weapons.rifle = true;
        player.ammo = Math.max(player.ammo, 60);
      }
      showGameHud();
      loadFloor(idx, false);
    }
  };

  // ---------- MAIN RAF LOOP ----------
  drawTitleSpriteStrip();
  SPRITES.onSheetsReady(() => drawTitleSpriteStrip());

  let lastTs = performance.now();
  function loop(ts) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    update(dt);
    render();
  }
  requestAnimationFrame(loop);
})();
