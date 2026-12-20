/* ============================================================
   BIO TOWER: 2D Pixel-Art Sprite & Tile Renderer
   Crisp hand-crafted 16x16 pixel art matrices cached on canvas
   ============================================================ */

window.SPRITES = (() => {
  const cache = {};

  function buildCanvas(rows, palette, flipX = false, scale = 1) {
    const h = rows.length;
    const w = rows[0].length;
    const c = document.createElement('canvas');
    c.width = w * scale;
    c.height = h * scale;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < h; y++) {
      const row = rows[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        const color = palette[ch];
        if (!color) continue;
        const dx = flipX ? (w - 1 - x) : x;
        ctx.fillStyle = color;
        ctx.fillRect(dx * scale, y * scale, scale, scale);
      }
    }
    return c;
  }

  function register(name, rows, palette) {
    cache[name] = {
      normal: buildCanvas(rows, palette, false, 1),
      flip: buildCanvas(rows, palette, true, 1),
      w: rows[0].length,
      h: rows.length
    };
  }

  // ---------- CHARACTER PIXEL ART (16x16, 2-frame walk) ----------

  // 1. Player (Survivor with jacket, backpack, dark hair)
  const PAL_PLAYER = {
    'o': '#12151f', // outline
    'h': '#2d2424', // hair
    'H': '#4a3a3a', // hair highlight
    's': '#f4c598', // skin
    'S': '#d49d6e', // skin shadow
    'e': '#141926', // eyes
    'j': '#3b78b8', // jacket blue
    'J': '#255080', // jacket dark
    't': '#e8edf5', // shirt
    'b': '#7a4d2a', // belt / bag
    'p': '#394154', // pants
    'P': '#252b38', // pants dark
    'k': '#222222', // boots
  };
  register('player_0', [
    '....ooooooo.....',
    '...ohHHhhhhho...',
    '..ohHhhhhhhhho..',
    '..ohssssssssho..',
    '..ossesSSsesso..',
    '..osssssssssso..',
    '...oSssssssSo...',
    '..oJJjtttjjJJo..',
    '.oJJjjtttjjjJJo.',
    '.osJjjbbbjjjJso.',
    '..oJJjjjjjjJJo..',
    '...ooppppppOo...',
    '...opppoopppo...',
    '...opPpoopPpo...',
    '...okko..okko...',
    '...oooo..oooo...'
  ].map(r => r.replace('O', 'o')), PAL_PLAYER);

  register('player_1', [
    '....ooooooo.....',
    '...ohHHhhhhho...',
    '..ohHhhhhhhhho..',
    '..ohssssssssho..',
    '..ossesSSsesso..',
    '..osssssssssso..',
    '...oSssssssSo...',
    '..oJJjtttjjJJo..',
    '.osJjjtttjjjJJo.',
    '..oJjjbbbjjjJso.',
    '..oJJjjjjjjJJo..',
    '...ooppppppoo...',
    '..opppo..opppo..',
    '..okko....opPpo.',
    '..oooo....okko..',
    '..........oooo..'
  ], PAL_PLAYER);

  // 2. Zombie (Classic green-gray undead, tattered clothes, red eyes)
  const PAL_ZOMBIE = {
    'o': '#101512',
    'g': '#7ea36b', // zombie skin
    'G': '#567549', // zombie shadow
    'r': '#d6333f', // blood / eyes
    'c': '#5f5b52', // torn shirt
    'C': '#403d36',
    'p': '#383d4a', // pants
    'k': '#1e2026',
  };
  register('zombie_0', [
    '....ooooooo.....',
    '...ogggggggo....',
    '..ogGgggggGgo...',
    '..oggrgGgrggo...',
    '..ogggggggggo...',
    '...oGggrrgGo....',
    '..oCCcccccCCo...',
    '.ogCccrcrcccgo..',
    '.oggCcccccCggo..',
    '..ooCcccccCoo...',
    '...oCcccccCo....',
    '...oopppppoo....',
    '...oppo.oppo....',
    '...oppo.oppo....',
    '...okko.okko....',
    '...oooo.oooo....'
  ], PAL_ZOMBIE);

  register('zombie_1', [
    '....ooooooo.....',
    '...ogggggggo....',
    '..ogGgggggGgo...',
    '..oggrgGgrggo...',
    '..ogggggggggo...',
    '...oGggrrgGo....',
    '..oCCcccccCCo...',
    '.oggCcrccrCgo...',
    '..ooCcccccCggo..',
    '...oCcccccCoo...',
    '...oCcccccCo....',
    '...oopppppoo....',
    '..oppo...oppo...',
    '..okko....oppo..',
    '..oooo....okko..',
    '..........oooo..'
  ], PAL_ZOMBIE);

  // 3. Infected Runner (2F fast toxic green glowing infected)
  const PAL_INFECTED = {
    'o': '#0c160d',
    'g': '#67d962', // toxic bright skin
    'G': '#398a3b',
    'y': '#f0ff69', // glowing eyes
    'r': '#bf2638',
    'c': '#3d2f40',
    'C': '#261d29',
    'p': '#2d2d3a',
    'k': '#17171f',
  };
  register('infected_0', [
    '....ooooooo.....',
    '...ogGgggGgo....',
    '..ogggggggggo...',
    '..oggygGgyggo...',
    '..ogGgrrrgGgo...',
    '...ogggggggo....',
    '..oCCccrccCCo...',
    '.ogCCcccccCCgo..',
    '.oggCcccccCggo..',
    '..ooCccrccCoo...',
    '...oopppppoo....',
    '..oppo...oppo...',
    '..oppo...oppo...',
    '..okko...okko...',
    '..oooo...oooo...',
    '................'
  ], PAL_INFECTED);

  register('infected_1', [
    '.....ooooooo....',
    '....ogGgggGgo...',
    '...ogggggggggo..',
    '...oggygGgyggo..',
    '...ogGgrrrgGgo..',
    '....ogggggggo...',
    '..oCCccrccCCo...',
    '.oggCcccccCCgo..',
    '..ooCcccccCggo..',
    '...oCccrccCoo...',
    '...oopppppoo....',
    '...oppo.oppo....',
    '..okko...oppo...',
    '..oooo...okko...',
    '.........oooo...',
    '................'
  ], PAL_INFECTED);

  // 4. Soldier Zombie (4F-5F armored infected soldier)
  const PAL_ZSOLDIER = {
    'o': '#0e1410',
    'h': '#43593a', // helmet
    'H': '#2e3e28',
    'g': '#7a9e66',
    'r': '#ff3849',
    'a': '#4e6344', // armor vest
    'A': '#33422c',
    'b': '#2c261f',
    'p': '#3f4f38',
    'k': '#1c1f1a',
  };
  register('zsoldier_0', [
    '...ooooooooo....',
    '..ohHHHHhhhho...',
    '..ohhhhhhhhhho..',
    '..oggrggggrggo..',
    '..oggggrrggggo..',
    '...oAAaaaAAo....',
    '..oAAaaaaaAAo...',
    '.oAAaaabaaaAAo..',
    '.ogAaaabaaaAgo..',
    '..oAAbbbbbAAo...',
    '...oopppppoo....',
    '...opppoopppo...',
    '...opppo.opppo..',
    '...okko..okko...',
    '...oooo..oooo...',
    '................'
  ], PAL_ZSOLDIER);

  register('zsoldier_1', [
    '...ooooooooo....',
    '..ohHHHHhhhho...',
    '..ohhhhhhhhhho..',
    '..oggrggggrggo..',
    '..oggggrrggggo..',
    '...oAAaaaAAo....',
    '..oAAaaaaaAAo...',
    '.ogAaaabaaaAAo..',
    '..oAaaabaaaAgo..',
    '..oAAbbbbbAAo...',
    '...oopppppoo....',
    '..opppo..opppo..',
    '..okko....opppo.',
    '..oooo....okko..',
    '..........oooo..',
    '................'
  ], PAL_ZSOLDIER);

  // 5. Brute Zombie (5F bulky mutant zombie)
  const PAL_BRUTE = {
    'o': '#120f17',
    'g': '#6d5e85', // mutated purple-green bulk
    'G': '#483c5c',
    'v': '#7dff59', // glowing chemical veins
    'r': '#ff2e4c',
    'p': '#312b38',
    'k': '#1c1821',
  };
  register('brute_0', [
    '...oooooooooo...',
    '..ogGGggggGGgo..',
    '.ogggvggggvgggo.',
    '.ogggrgGGgrgggo.',
    '.oggggggggggggo.',
    'oGGggvgrrgvggGGo',
    'oGGggggvvggggGGo',
    'ogGGggvvvvggGGgo',
    'ogGGggggggggGGgo',
    '.oGGgppppppgGGo.',
    '..ooppppppppoo..',
    '..oppppooppppo..',
    '..oppppooppppo..',
    '..okkko..okkko..',
    '..ooooo..ooooo..',
    '................'
  ], PAL_BRUTE);

  register('brute_1', [
    '...oooooooooo...',
    '..ogGGggggGGgo..',
    '.ogggvggggvgggo.',
    '.ogggrgGGgrgggo.',
    '.oggggggggggggo.',
    'oGGggvgrrgvggGGo',
    'ogGggggvvggggGGo',
    'ogGGggvvvvggGGgo',
    '.oGGggggggggGGo.',
    '..oGgppppppgGGo.',
    '..ooppppppppoo..',
    '.oppppo..oppppo.',
    '.okkko....oppppo',
    '.ooooo....okkko.',
    '..........ooooo.',
    '................'
  ], PAL_BRUTE);

  // 6. Mad Scientist (Dr. K - white lab coat, crazy hair, green goggles, vial)
  const PAL_SCIENTIST = {
    'o': '#12151f',
    'h': '#d6dce8', // wild white hair
    'H': '#9aa5ba',
    's': '#f0c8a0',
    'g': '#47ff6c', // glowing green goggles / flask
    'G': '#1f7a34',
    'w': '#f2f6fc', // lab coat
    'W': '#bcc8db',
    't': '#593378', // purple inner shirt
    'p': '#2e3242',
    'k': '#191b24',
  };
  register('scientist_0', [
    '..oo.oooooo.oo..',
    '.ohhHhhhhhhHhho.',
    '..ohhhhhhhhhho..',
    '..osGGgssgGGso..',
    '..osgggssgggso..',
    '..osssssssssso..',
    '...ooWWttWWoo...',
    '..oWWwttttwWWo..',
    '.oWWwwttttwwWGo.',
    '.osWwwttttwwggo.',
    '..oWWwwwwwwWWo..',
    '..oWWwwWWwwWWo..',
    '...owWwoowWwo...',
    '...oppo..oppo...',
    '...okko..okko...',
    '...oooo..oooo...'
  ], PAL_SCIENTIST);

  register('scientist_1', [
    '..oo.oooooo.oo..',
    '.ohhHhhhhhhHhho.',
    '..ohhhhhhhhhho..',
    '..osGGgssgGGso..',
    '..osgggssgggso..',
    '..osssssssssso..',
    '...ooWWttWWoo...',
    '..oWWwttttwWWo..',
    '.osWwwttttwwWGo.',
    '..oWwwttttwwggo.',
    '..oWWwwwwwwWWo..',
    '..oWWwwWWwwWWo..',
    '..owWwo..owWwo..',
    '..okko....oppo..',
    '..oooo....okko..',
    '..........oooo..'
  ], PAL_SCIENTIST);

  // 7. Allied Soldier (Tactical green uniform, helmet, rifle)
  const PAL_SOLDIER = {
    'o': '#101412',
    'h': '#4d7344', // helmet
    'H': '#33522d',
    'v': '#243038', // visor
    's': '#f2c499',
    'e': '#181e29',
    'a': '#5b8251', // uniform
    'A': '#3c5935',
    'b': '#6e4e2e', // gear belt
    'g': '#3a404d', // gun metal
    'p': '#45593f',
    'k': '#211e1b',
  };
  register('soldier_0', [
    '...ooooooooo....',
    '..ohHHhhhhhho...',
    '..ohhhhhhhhhho..',
    '..ossesSSsesso..',
    '..osssssssssso..',
    '...oAAaaaaAAo...',
    '..oAAaaaaaaAAo..',
    '.oAAaaabbaaaAgo.',
    '.osAaabbbbaagggo',
    '..oAAaaaaaaAAgo.',
    '...ooppppppoo...',
    '...opppoopppo...',
    '...opppo.opppo..',
    '...okko..okko...',
    '...oooo..oooo...',
    '................'
  ].map(r => r.replace('S', 's')), PAL_SOLDIER);

  register('soldier_1', [
    '...ooooooooo....',
    '..ohHHhhhhhho...',
    '..ohhhhhhhhhho..',
    '..ossessssesso..',
    '..osssssssssso..',
    '...oAAaaaaAAo...',
    '..oAAaaaaaaAAo..',
    '.osAaaabbaaaAgo.',
    '..oAaabbbbaagggo',
    '..oAAaaaaaaAAgo.',
    '...ooppppppoo...',
    '..opppo..opppo..',
    '..okko....opppo.',
    '..oooo....okko..',
    '..........oooo..',
    '................'
  ], PAL_SOLDIER);

  // 8. Civilian A (Orange/warm hoodie survivor)
  const PAL_CIV_A = {
    'o': '#14151f',
    'h': '#593722',
    's': '#f5c9a0',
    'e': '#1a1d26',
    'c': '#e07a3b',
    'C': '#a65021',
    'p': '#43587a',
    'k': '#2b2520',
  };
  register('civilian_a', [
    '....ooooooo.....',
    '...ohhhhhhho....',
    '..ohhhhhhhhhho..',
    '..ohssssssssho..',
    '..ossessssesso..',
    '..osssssssssso..',
    '...ooCccccCoo...',
    '..oCCccccccCCo..',
    '.oCCccccccccCCo.',
    '.osCccccccccCso.',
    '..oCCccccccCCo..',
    '...ooppppppoo...',
    '...oppo..oppo...',
    '...oppo..oppo...',
    '...okko..okko...',
    '...oooo..oooo...'
  ], PAL_CIV_A);

  // 9. Civilian B (Teal/yellow shop worker / resident)
  const PAL_CIV_B = {
    'o': '#14151f',
    'h': '#211c26',
    's': '#f7cfa8',
    'e': '#1a1d26',
    'c': '#3ba89c',
    'C': '#24736a',
    'a': '#f2e088',
    'p': '#383d52',
    'k': '#222229',
  };
  register('civilian_b', [
    '...ooooooooo....',
    '..ohhhhhhhhhho..',
    '..ohhhhhhhhhho..',
    '..ohssssssssho..',
    '..ossessssesso..',
    '..ohssssssssho..',
    '...ooCaaaaCoo...',
    '..oCCcaaaacCCo..',
    '.oCCccaaaacCCCo.',
    '.osCccccccccCso.',
    '..oCCccccccCCo..',
    '...ooppppppoo...',
    '...oppo..oppo...',
    '...oppo..oppo...',
    '...okko..okko...',
    '...oooo..oooo...'
  ], PAL_CIV_B);

  // ---------- WEAPONS & ITEMS (16x16) ----------

  // Knife (칼)
  register('item_knife', [
    '................',
    '............oo..',
    '...........owwo.',
    '..........owWwo.',
    '.........owWwo..',
    '........owWwo...',
    '.......owWwo....',
    '......owWwo.....',
    '.....ooWwo......',
    '....oyyyo.......',
    '...obboyo.......',
    '..obbbo.........',
    '.obbbo..........',
    '.obbo...........',
    '..oo............',
    '................'
  ], { o: '#12151f', w: '#e6effa', W: '#9bb0c9', y: '#ffd859', b: '#784826' });

  // Spear (창)
  register('item_spear', [
    '.............oo.',
    '............owwo',
    '...........owWwo',
    '..........owWwo.',
    '.........oorro..',
    '........obbo....',
    '.......obbo.....',
    '......obbo......',
    '.....obbo.......',
    '....obbo........',
    '...obbo.........',
    '..obbo..........',
    '.obbo...........',
    '.obo............',
    '..o.............',
    '................'
  ], { o: '#12151f', w: '#eef5ff', W: '#9cb2cc', r: '#d93848', b: '#8f5b31' });

  // Baseball Bat (야구 빠따)
  register('item_bat', [
    '................',
    '...........ooo..',
    '..........oBBBo.',
    '.........oBbbBBo',
    '........oBbbBBo.',
    '.......oBbbBBo..',
    '......oBbbBBo...',
    '.....oBbbBBo....',
    '....oBBbBBo.....',
    '...oBbbBBo......',
    '..oKkkBBo.......',
    '.oKkkKoo........',
    '.oKkkKo.........',
    '..oooo..........',
    '................',
    '................'
  ], { o: '#141210', B: '#946234', b: '#d49b63', K: '#2a2e3b', k: '#535c73' });

  // Pistol (권총)
  register('item_pistol', [
    '................',
    '................',
    '................',
    '....oooooooooo..',
    '...oGGGGgggggGo.',
    '...oGgggggggggo.',
    '...oGGGGGGoooo..',
    '...oGGoGGoo.....',
    '...oGGoo........',
    '..oGGGo.........',
    '..oGGGo.........',
    '..oooo..........',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#11141c', g: '#a0afc4', G: '#4a566b' });

  // Shotgun (샷건)
  register('item_shotgun', [
    '................',
    '................',
    '................',
    '.......ooooooooo',
    '.....ooGGGGggggo',
    '...ooBBGGGGggggo',
    '..oBbbBGGGGoooo.',
    '.oBbbBBooBBo....',
    '.oBBoo...oo.....',
    '..oo............',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#121216', g: '#8f9eb3', G: '#3f4a5c', B: '#6e4223', b: '#ab6c3c' });

  // Assault Rifle (돌격소총)
  register('item_rifle', [
    '................',
    '................',
    '.....oooo.......',
    '....oGGGooooooo.',
    '.oooGGGGgggggggo',
    'oKKKGGGGgggggggo',
    'oKKKGGGGGGooooo.',
    '.oooGGooGGoo....',
    '....oo..oGGo....',
    '........oGGo....',
    '.........oo.....',
    '................',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#10131a', g: '#7a889e', G: '#364052', K: '#262b36' });

  // Gun (총 - fallback alias)
  register('item_gun', [
    '................',
    '................',
    '................',
    '....ooooooooooo.',
    '...oGGGGggggggGo',
    '..oGgggggggggggo',
    '..oGGGGGGGGoooo.',
    '..oGGooGGo......',
    '..oGGo..o.......',
    '.oGGGo..........',
    '.oGGGo..........',
    '.oooo...........',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#11141c', g: '#8a99b0', G: '#434f63' });

  // Ammo box (탄약)
  register('item_ammo', [
    '................',
    '................',
    '...oooooooooo...',
    '..oyyoyyoyyyyo..',
    '..oyyoyyoyyyyo..',
    '..oGGGGGGGGGGoo.',
    '..oGgggggggggGo.',
    '..oGgYYYYYYggGo.',
    '..oGgggggggggGo.',
    '..oGgggggggggGo.',
    '..oGGGGGGGGGGGo.',
    '...ooooooooooo..',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#101412', y: '#ffcf40', Y: '#ffe985', g: '#4c7544', G: '#2f4d2a' });

  // Lunchbox (도시락)
  register('item_lunchbox', [
    '................',
    '................',
    '..oooooooooooo..',
    '.oRRRRRRRRRRRRo.',
    '.oRwwwwRrrrrrRo.',
    '.oRwwwwRrrgrrRo.',
    '.oRwwkwRyygrrRo.',
    '.oRwwwwRyyrrrRo.',
    '.oRwwwwRrrrrrRo.',
    '.oRRRRRRRRRRRRo.',
    '..oooooooooooo..',
    '................',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#14151f', R: '#593c2b', w: '#f7f9fc', k: '#202229', r: '#e04f4f', g: '#5fd468', y: '#ffd659' });

  // Canned Food (통조림)
  register('item_can', [
    '................',
    '....oooooooo....',
    '...oWWWWWWWWo...',
    '...oGggggggGo...',
    '...oGRRRRRRGo...',
    '...oGRyyyyRGo...',
    '...oGRyRRyRGo...',
    '...oGRRRRRRGo...',
    '...oGggggggGo...',
    '...oGGGGGGGGo...',
    '....oooooooo....',
    '................',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#14151f', W: '#d9e3f0', g: '#8b9db5', G: '#536278', R: '#cf3c46', y: '#ffd859' });

  // Water Bottle (생수)
  register('item_water', [
    '................',
    '......oooo......',
    '.....obbbbo.....',
    '......oooo......',
    '.....oWWWWo.....',
    '....oWccccWo....',
    '....oWccccWo....',
    '....oWbbbbWo....',
    '....oWccccWo....',
    '....oWccccWo....',
    '....oWccccWo....',
    '....oWWWWWWo....',
    '.....oooooo.....',
    '................',
    '................',
    '................'
  ], { o: '#121824', b: '#2b7de0', c: '#6ce3ff', W: '#d9f6ff' });

  // Medkit (구급상자)
  register('item_medkit', [
    '................',
    '.....oooooo.....',
    '....oGooooGo....',
    '..ooGGGGGGGGoo..',
    '.oWWWWWWWWWWWWo.',
    '.oWWWWWrrWWWWWo.',
    '.oWWWWWrrWWWWWo.',
    '.oWWWrrrrrrWWWo.',
    '.oWWWrrrrrrWWWo.',
    '.oWWWWWrrWWWWWo.',
    '.oWWWWWrrWWWWWo.',
    '.oWWWWWWWWWWWWo.',
    '..oooooooooooo..',
    '................',
    '................',
    '................'
  ], { o: '#12151f', W: '#f2f6fc', G: '#9cb0cc', r: '#e63244' });

  // Debris Chunk Item (건물 조각 - 투척용/장애물 파편)
  register('item_debris', [
    '................',
    '................',
    '......oooo......',
    '....ooGGGGoo....',
    '...oGGggggGGo...',
    '..oGGggggggGGo..',
    '..oGggWWWWggGo..',
    '..oGggggggggGo..',
    '...oGGggggGGo...',
    '....oGGGGGGoo...',
    '.....oooooo.....',
    '................',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#14161c', G: '#5a6270', g: '#8993a3', W: '#c2cbd9' });

  // ---------- WORLD PROPS & OBSTACLES (16x16) ----------

  // Building Debris Obstacle 1 (Concrete slab + cracks)
  register('obs_debris1', [
    '....oooooooo....',
    '..ooGGggggGGoo..',
    '.oGGggggggggGGo.',
    '.oGggkggggkggGo.',
    'oGGggkgggkgggGGo',
    'oGggggkkggggggGo',
    'oGggWWggggWWggGo',
    'oGGggggggggggGGo',
    '.oGGggkggggGGGo.',
    '.oGGGgkkggGGGGo.',
    '..oGGGGGGGGGGoo.',
    '..ooGGooooGGoo..',
    '....oo....oo....',
    '................',
    '................',
    '................'
  ], { o: '#14161d', G: '#525a69', g: '#7e8899', W: '#b3bdcc', k: '#282d38' });

  // Building Debris Obstacle 2 (Broken brick + steel rebar)
  register('obs_debris2', [
    '..rr........rr..',
    '...rr......rr...',
    '....rr.oo.rr....',
    '..ooGGrrGGrrGo..',
    '.oGGggBBrgBBGGo.',
    '.oGggBBBBBBggGo.',
    'oGGgBBkBBkBBgGGo',
    'oGggBBBBBBBBggGo',
    'oGgggGGGGGGgggGo',
    '.oGGggWWWWggGGo.',
    '.oGGGGGGGGGGGGo.',
    '..oooooooooooo..',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#14151c', G: '#555c6b', g: '#828b9c', W: '#b4becc', B: '#9e5344', k: '#47261f', r: '#b56e35' });

  // Supply Crate (보급 상자)
  register('prop_crate', [
    '.oooooooooooooo.',
    'oBBBBBBBBBBBBBBo',
    'oBbbbbbbbbbbbbBo',
    'oBbBbbbbbbbbBbBo',
    'oBbbBbbbbbbBbbBo',
    'oBbbbBbbbbBbbbBo',
    'oBbbbbYbbYbbbbBo',
    'oBbbbbYYYYbbbbBo',
    'oBbbbBbbbbBbbbBo',
    'oBbbBbbbbbbBbbBo',
    'oBbBbbbbbbbbBbBo',
    'oBbbbbbbbbbbbbBo',
    'oBBBBBBBBBBBBBBo',
    '.oooooooooooooo.',
    '................',
    '................'
  ], { o: '#14100c', B: '#6b4523', b: '#a36f3b', Y: '#ffd859' });

  // Dining Table (식당 테이블)
  register('prop_table', [
    '.oooooooooooooo.',
    'oWWWWWWWWWWWWWWo',
    'oWwwwwwwwwwwwwWo',
    'oWwwppwwwwccwwWo',
    'oWwwppwwwwccwwWo',
    'oWwwwwwwwwwwwwWo',
    'oWwwwwwwwwwwwwWo',
    'oWwwwwwwwwwwwwWo',
    'oWWWWWWWWWWWWWWo',
    '.oDDDDDDDDDDDDo.',
    '..oDDo....oDDo..',
    '..oDDo....oDDo..',
    '..oooo....oooo..',
    '................',
    '................',
    '................'
  ], { o: '#171210', W: '#7a4d2c', w: '#b37b4b', D: '#4d2f1a', p: '#eef5ff', c: '#d9534f' });

  // Shop Counter / Shelf (상점 진열대)
  register('prop_shop', [
    '.oooooooooooooo.',
    'oSSSSSSSSSSSSSSo',
    'oSrrSbbSggSyySSo',
    'oSrrSbbSggSyySSo',
    'oSSSSSSSSSSSSSSo',
    'oSggSyySrrSbbSSo',
    'oSggSyySrrSbbSSo',
    'oSSSSSSSSSSSSSSo',
    'oDDDDDDDDDDDDDDo',
    'oDddddddddddddDo',
    'oDddddddddddddDo',
    'oDDDDDDDDDDDDDDo',
    '.oooooooooooooo.',
    '................',
    '................',
    '................'
  ], { o: '#12151f', S: '#475670', D: '#2d374a', d: '#647696', r: '#e05353', b: '#4da3e0', g: '#58c973', y: '#f5cc4c' });

  // Bed (2F / 4F Room Bed)
  register('prop_bed', [
    '..oooooooooooo..',
    '.oBBBBBBBBBBBBo.',
    '.oBwwwwwwwwwwBo.',
    '.oBwPPwwwwPPwBo.',
    '.oBwPPwwwwPPwBo.',
    '.oBwwwwwwwwwwBo.',
    '.oBccccccccccBo.',
    '.oBccccccccCCBo.',
    '.oBccccccccCCBo.',
    '.oBccccccccCCBo.',
    '.oBCCCCCCCCCCBo.',
    '.oBBBBBBBBBBBBo.',
    '..oooooooooooo..',
    '................',
    '................',
    '................'
  ], { o: '#14151f', B: '#694426', w: '#e8eff7', P: '#c5d2e3', c: '#4c79b8', C: '#335585' });

  // Stairs Up (다음 층 계단)
  register('prop_stairs', [
    'oooooooooooooooo',
    'oYYYYYYYYYYYYYYo',
    'oYggggggggggggYo',
    'oYGGGGGGGGGGGGYo',
    'oYggggggggggggYo',
    'oYGGGGGGGGGGGGYo',
    'oYgggggYYgggggYo',
    'oYGGGGYYYYGGGGYo',
    'oYgggYYYYYYgggYo',
    'oYGGGGgYYgGGGGYo',
    'oYgggggYYgggggYo',
    'oYGGGGGGGGGGGGYo',
    'oYggggggggggggYo',
    'oYGGGGGGGGGGGGYo',
    'oYYYYYYYYYYYYYYo',
    'oooooooooooooooo'
  ], { o: '#12151f', Y: '#ffd859', g: '#7d8ea8', G: '#4a576e' });

  // Scientist Note / Terminal (연구 기록)
  register('prop_note', [
    '................',
    '...oooooooooo...',
    '..oWWWWWWWWWWo..',
    '..oWggggggggWo..',
    '..oWWWWWWWWWWo..',
    '..oWbbbbbbbbWo..',
    '..oWWWWWWWWWWo..',
    '..oWbbbbbWWWwo..',
    '..oWWWWWWWWWWo..',
    '..oWggggWWWWWo..',
    '..oWWWWWWWWWWo..',
    '...oooooooooo...',
    '................',
    '................',
    '................',
    '................'
  ], { o: '#141824', W: '#f2f6ff', w: '#cbd6e8', g: '#42cc64', b: '#4f6282' });

  // ---------- UPLOADED EXTERNAL PNG SPRITE SHEETS ----------
  const sheetDefs = {
    player: {
      src: 'assets/player_sheet.png',
      cw: 48,
      ch: 44,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        dash:   { row: 2, count: 4 },
        melee:  { row: 3, count: 4 },
        shoot:  { row: 4, count: 4 },
        hit:    { row: 5, count: 2 },
        defeat: { row: 5, col: 2, count: 1 }
      }
    },
    zombie: {
      src: 'assets/zombie_sheet.png',
      cw: 96,
      ch: 100,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        attack: { row: 2, count: 8 },
        hit:    { row: 3, count: 2 },
        defeat: { row: 3, col: 4, count: 1 }
      }
    },
    zombie_shambler: {
      src: 'assets/zombie_shambler.png',
      cw: 114,
      ch: 76,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        attack: { row: 2, count: 4 },
        hit:    { row: 3, count: 2 },
        defeat: { row: 3, col: 3, count: 1 }
      }
    },
    zombie_crawler: {
      src: 'assets/zombie_crawler.png',
      cw: 144,
      ch: 96,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        attack: { row: 2, count: 4 },
        hit:    { row: 3, count: 2 },
        defeat: { row: 3, col: 2, count: 1 }
      }
    },
    zombie_charger: {
      src: 'assets/zombie_charger.png',
      cw: 92,
      ch: 96,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        attack: { row: 2, count: 4 },
        hit:    { row: 3, count: 2 },
        defeat: { row: 3, col: 2, count: 1 }
      }
    },
    zombie_brute: {
      src: 'assets/zombie_brute.png',
      cw: 120,
      ch: 116,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        attack: { row: 2, count: 4 },
        hit:    { row: 3, count: 2 },
        defeat: { row: 3, col: 3, count: 1 }
      }
    },
    scientist: {
      src: 'assets/scientist_sheet.png',
      cw: 72,
      ch: 64,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        attack: { row: 2, count: 4 },
        hit:    { row: 3, count: 2 },
        defeat: { row: 3, col: 3, count: 1 }
      }
    },
    soldier: {
      src: 'assets/soldier_sheet.png',
      cw: 104,
      ch: 92,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 6 },
        kneel:  { row: 2, col: 1, count: 1 },
        shoot:  { row: 2, startCol: 3, count: 3 },
        hit:    { row: 3, count: 3 },
        defeat: { row: 3, col: 5, count: 1 }
      }
    },
    civ1: {
      src: 'assets/civ1_sheet.png',
      cw: 64,
      ch: 52,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        panic:  { row: 2, count: 4 },
        attack: { row: 3, count: 4 },
        hit:    { row: 4, count: 2 },
        defeat: { row: 4, col: 3, count: 1 }
      }
    },
    civ2: {
      src: 'assets/civ2_sheet.png',
      cw: 64,
      ch: 66,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        panic:  { row: 2, count: 4 },
        attack: { row: 3, count: 4 },
        hit:    { row: 4, count: 2 },
        defeat: { row: 4, col: 3, count: 1 }
      }
    },
    civ3: {
      src: 'assets/civ3_sheet.png',
      cw: 88,
      ch: 96,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        panic:  { row: 2, count: 4 },
        attack: { row: 3, count: 4 },
        hit:    { row: 4, count: 2 },
        defeat: { row: 4, col: 3, count: 1 }
      }
    },
    civ4: {
      src: 'assets/civ4_sheet.png',
      cw: 84,
      ch: 72,
      anims: {
        idle:   { row: 0, count: 4 },
        walk:   { row: 1, count: 4 },
        panic:  { row: 2, count: 4 },
        attack: { row: 3, count: 4 },
        hit:    { row: 4, count: 2 },
        defeat: { row: 4, col: 3, count: 1 }
      }
    }
  };

  const sheetImages = {};
  const tintedCache = {};
  const readyCallbacks = [];
  let scratchCanvas = null;
  let scratchCtx = null;

  // Pre-bake filtered/tinted sprite sheet ONCE onto an offscreen canvas so Chrome NEVER runs slow per-frame ctx.filter!
  function getTintedSheet(sheetName, filterStr) {
    if (!filterStr) return sheetImages[sheetName];
    const key = sheetName + '|' + filterStr;
    if (tintedCache[key]) return tintedCache[key];
    const base = sheetImages[sheetName];
    if (!base || !base.complete || !base.naturalWidth) return base;
    try {
      const c = document.createElement('canvas');
      c.width = base.naturalWidth;
      c.height = base.naturalHeight;
      const cctx = c.getContext('2d');
      cctx.imageSmoothingEnabled = false;
      cctx.filter = filterStr;
      cctx.drawImage(base, 0, 0);
      tintedCache[key] = c;
      return c;
    } catch (_) {
      return base;
    }
  }

  function loadExternalSheets() {
    if (typeof Image === 'undefined') return;
    Object.keys(sheetDefs).forEach(key => {
      const img = new Image();
      img.onload = () => {
        sheetImages[key] = img;
        readyCallbacks.forEach(cb => { try { cb(key); } catch (_) {} });
      };
      img.src = sheetDefs[key].src;
    });
  }
  loadExternalSheets();

  function onSheetsReady(cb) {
    readyCallbacks.push(cb);
  }

  function hasSheet(sheetName) {
    return !!(sheetImages[sheetName] && sheetImages[sheetName].complete && sheetImages[sheetName].naturalWidth > 0);
  }

  function drawSheet(ctx, sheetName, animName, frameIdx, cx, cy, drawH, flipX = false, opts = {}) {
    const def = sheetDefs[sheetName];
    const baseImg = sheetImages[sheetName];
    if (!def || !baseImg || !baseImg.complete || baseImg.naturalWidth === 0) return false;
    const img = opts.filter ? getTintedSheet(sheetName, opts.filter) : baseImg;

    const anim = def.anims[animName] || def.anims.idle;
    const baseCol = anim.startCol || 0;
    const col = anim.col !== undefined
      ? anim.col
      : baseCol + (((Math.floor(frameIdx) % anim.count) + anim.count) % anim.count);
    const sx = col * def.cw;
    const sy = anim.row * def.ch;
    const drawW = Math.round(drawH * (def.cw / def.ch));
    const dx = Math.round(cx - drawW / 2);
    const dy = Math.round(cy - drawH * 0.56);

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    if (opts.flashWhite) {
      // Use offscreen scratch canvas so white flash applies ONLY to the sprite pixels
      if (!scratchCanvas) {
        scratchCanvas = document.createElement('canvas');
        scratchCtx = scratchCanvas.getContext('2d');
      }
      if (scratchCanvas.width !== def.cw || scratchCanvas.height !== def.ch) {
        scratchCanvas.width = def.cw;
        scratchCanvas.height = def.ch;
      }
      scratchCtx.clearRect(0, 0, def.cw, def.ch);
      scratchCtx.globalCompositeOperation = 'source-over';
      scratchCtx.drawImage(img, sx, sy, def.cw, def.ch, 0, 0, def.cw, def.ch);
      scratchCtx.globalCompositeOperation = 'source-atop';
      scratchCtx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      scratchCtx.fillRect(0, 0, def.cw, def.ch);
      scratchCtx.globalCompositeOperation = 'source-over';

      if (flipX) {
        ctx.translate(Math.round(cx), 0);
        ctx.scale(-1, 1);
        ctx.drawImage(scratchCanvas, 0, 0, def.cw, def.ch, -Math.round(drawW / 2), dy, drawW, drawH);
      } else {
        ctx.drawImage(scratchCanvas, 0, 0, def.cw, def.ch, dx, dy, drawW, drawH);
      }
    } else if (flipX) {
      ctx.translate(Math.round(cx), 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, sx, sy, def.cw, def.ch, -Math.round(drawW / 2), dy, drawW, drawH);
    } else {
      ctx.drawImage(img, sx, sy, def.cw, def.ch, dx, dy, drawW, drawH);
    }

    ctx.restore();
    return true;
  }

  // Helper drawing API
  function draw(ctx, name, x, y, size, flipX = false, flashWhite = false) {
    // Route protagonist sprite to uploaded player_sheet.png
    if (name.startsWith('player_') && hasSheet('player')) {
      const idx = parseInt(name.split('_')[1], 10) || 0;
      return drawSheet(ctx, 'player', idx === 0 ? 'idle' : 'walk', idx, x + size / 2, y + size * 0.56, size * 1.18, flipX, { flashWhite });
    }
    // Route soldier sprite to uploaded soldier_sheet.png
    if (name.startsWith('soldier_') && hasSheet('soldier')) {
      const idx = parseInt(name.split('_')[1], 10) || 0;
      return drawSheet(ctx, 'soldier', 'idle', idx, x + size / 2, y + size * 0.56, size * 1.18, flipX, { flashWhite });
    }
    // Route civilian sheets (civ1..civ4 and legacy civilian_a/b)
    const civMap = { civ1: 'civ1', civ2: 'civ2', civ3: 'civ3', civ4: 'civ4', civilian_a: 'civ1', civilian_b: 'civ2' };
    if (civMap[name] && hasSheet(civMap[name])) {
      return drawSheet(ctx, civMap[name], 'idle', 0, x + size / 2, y + size * 0.56, size * 1.15, flipX, { flashWhite });
    }
    // Route zombie & scientist sprites to uploaded PNG sheets when ready
    if (name.startsWith('scientist_') && hasSheet('scientist')) {
      const idx = parseInt(name.split('_')[1], 10) || 0;
      return drawSheet(ctx, 'scientist', 'idle', idx, x + size / 2, y + size * 0.56, size * 1.15, flipX, { flashWhite });
    }
    if (name.startsWith('brute_') && hasSheet('zombie_brute')) {
      const idx = parseInt(name.split('_')[1], 10) || 0;
      return drawSheet(ctx, 'zombie_brute', 'walk', idx, x + size / 2, y + size * 0.56, size * 1.38, flipX, { flashWhite });
    }
    if (name.startsWith('crawler_') && hasSheet('zombie_crawler')) {
      const idx = parseInt(name.split('_')[1], 10) || 0;
      return drawSheet(ctx, 'zombie_crawler', 'walk', idx, x + size / 2, y + size * 0.56, size * 1.15, flipX, { flashWhite });
    }
    if (name.startsWith('charger_') && hasSheet('zombie_charger')) {
      const idx = parseInt(name.split('_')[1], 10) || 0;
      return drawSheet(ctx, 'zombie_charger', 'walk', idx, x + size / 2, y + size * 0.56, size * 1.32, flipX, { flashWhite });
    }
    if (name.startsWith('shambler_') && hasSheet('zombie_shambler')) {
      const idx = parseInt(name.split('_')[1], 10) || 0;
      return drawSheet(ctx, 'zombie_shambler', 'walk', idx, x + size / 2, y + size * 0.56, size * 1.25, flipX, { flashWhite });
    }
    if ((name.startsWith('zombie_') || name.startsWith('infected_') || name.startsWith('zsoldier_') || name.startsWith('brute_')) && hasSheet('zombie')) {
      const idx = parseInt(name.split('_')[1], 10) || 0;
      const filter = name.startsWith('infected_')
        ? 'hue-rotate(28deg) saturate(1.9) brightness(1.14)'
        : name.startsWith('zsoldier_')
          ? 'saturate(0.75) brightness(0.84) contrast(1.18)'
          : name.startsWith('brute_')
            ? 'hue-rotate(195deg) saturate(1.45) brightness(0.95)'
            : null;
      return drawSheet(ctx, 'zombie', 'walk', idx, x + size / 2, y + size * 0.56, size * 1.32, flipX, { flashWhite, filter });
    }

    const entry = cache[name];
    if (!entry) return;
    const img = flipX ? entry.flip : entry.normal;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, Math.round(x), Math.round(y), size, size);
    if (flashWhite) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(Math.round(x), Math.round(y), size, size);
      ctx.restore();
    }
  }

  function toDataURL(name, size = 32) {
    const entry = cache[name];
    if (!entry) return '';
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(entry.normal, 0, 0, size, size);
    return c.toDataURL();
  }

  // Pixel-art Helicopter Renderer (large multi-tile sprite for Rooftop & Ending)
  function drawHelicopter(ctx, cx, cy, scale, rotorAngle) {
    ctx.save();
    ctx.translate(Math.round(cx), Math.round(cy));
    ctx.scale(scale, scale);

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.fillRect(-34, 18, 68, 12);

    // Skids
    ctx.fillStyle = '#252b36';
    ctx.fillRect(-26, 16, 44, 4);
    ctx.fillRect(-18, 10, 4, 8);
    ctx.fillRect(8, 10, 4, 8);

    // Tail boom
    ctx.fillStyle = '#334d36';
    ctx.fillRect(16, -6, 26, 8);
    ctx.fillStyle = '#233625';
    ctx.fillRect(16, 0, 26, 3);
    // Tail fin
    ctx.fillStyle = '#3f5e42';
    ctx.fillRect(36, -14, 8, 16);
    ctx.fillStyle = '#ffd859';
    ctx.fillRect(38, -12, 4, 3);
    // Tail rotor spin
    ctx.fillStyle = Math.floor(rotorAngle * 8) % 2 === 0 ? '#d8e6ff' : '#8598b5';
    ctx.fillRect(42, -16, 3, 14);

    // Main fuselage
    ctx.fillStyle = '#18241a';
    ctx.fillRect(-30, -14, 52, 26);
    ctx.fillStyle = '#406144';
    ctx.fillRect(-28, -12, 48, 22);
    ctx.fillStyle = '#537a57';
    ctx.fillRect(-26, -12, 44, 6);

    // Yellow rescue stripe & Red cross emblem
    ctx.fillStyle = '#ffd859';
    ctx.fillRect(-28, 3, 46, 3);
    ctx.fillStyle = '#f2f6ff';
    ctx.fillRect(-6, -8, 12, 10);
    ctx.fillStyle = '#e63946';
    ctx.fillRect(-2, -7, 4, 8);
    ctx.fillRect(-4, -5, 8, 4);

    // Cockpit window
    ctx.fillStyle = '#1e2c3d';
    ctx.fillRect(-28, -10, 16, 11);
    ctx.fillStyle = '#5ec8ff';
    ctx.fillRect(-26, -8, 12, 7);
    ctx.fillStyle = '#b8ebff';
    ctx.fillRect(-25, -7, 4, 3);

    // Rotor mast
    ctx.fillStyle = '#2a303b';
    ctx.fillRect(-6, -20, 6, 8);

    // Spinning main rotor blades
    const span = Math.round(Math.abs(Math.cos(rotorAngle)) * 46) + 12;
    ctx.fillStyle = 'rgba(220, 238, 255, 0.85)';
    ctx.fillRect(-3 - span, -22, span * 2, 3);
    const span2 = Math.round(Math.abs(Math.sin(rotorAngle)) * 46) + 12;
    ctx.fillStyle = 'rgba(160, 185, 220, 0.55)';
    ctx.fillRect(-3 - span2, -20, span2 * 2, 2);

    ctx.restore();
  }

  return {
    draw,
    drawSheet,
    hasSheet,
    onSheetsReady,
    toDataURL,
    drawHelicopter,
    get(name) { return cache[name]; }
  };
})();
