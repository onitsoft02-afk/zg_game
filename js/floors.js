/* ============================================================
   BIO TOWER: 5 Floors + Rooftop Helicopter Map Definitions
   Tile legend:
     '#' = Solid Wall
     '.' = Standard Floor
     ',' = Alternate Floor (restaurant checkerboard / room wood)
     'T' = Dining Table (solid obstacle, bullets pass over)
     'K' = Shop Counter / Shelf (solid obstacle)
     'B' = Room Bed (solid obstacle, bullets pass over)
     'D' = Building Debris 1 - Concrete Slab (solid obstacle, bullets pass over)
     'R' = Building Debris 2 - Brick & Rebar (solid obstacle, blocks bullets)
     'X' = Toxic Chemical Puddle (walkable, slows slightly / visual hazard)
     'S' = Stairs Up to Next Floor / Rooftop Exit
     'H' = Helipad Zone (Rooftop)
     '_' = Sky/Void parapet (Rooftop border)
   ============================================================ */

window.TILE_SIZE = 40;

window.FLOORS = [
  // ==========================================================
  // FLOOR 1: 1층 — 로비 · 식당 · 상점가 (최다 좀비 밀집 구역)
  // ==========================================================
  {
    index: 0,
    shortName: '1F',
    name: '1층 - 식당 & 상점가',
    transitionDesc: '약물 테러가 시작된 1층 로비. 식당과 상점가에 빌딩에서 가장 많은 좀비들이 몰려 있다. 무기를 챙겨 2층 계단으로 향하라!',
    objective: '좀비 무리를 뚫고 북동쪽 [2층 계단]으로 탈출하세요.',
    theme: {
      floorA: '#2d3340',
      floorB: '#363d4d',
      altA: '#4a3d36',   // restaurant warm checker
      altB: '#3b302a',
      wallTop: '#56637a',
      wallFace: '#313a4d',
      ambient: 'rgba(18, 28, 22, 0.14)'
    },
    spawn: { x: 2, y: 18 },
    map: [
      '################################',
      '#,,,,,,#,,,,,,,,#,,,,,,#......S#',
      '#,.T.T.#,.T..T..#,.K.K.#.......#',
      '#,,,,,,#,,,,,,,,#,,,,,,#..T....#',
      '#,.T.T....T..T....K..K.........#',
      '#,,,,,,#,,,,,,,,#,,,,,,#.......#',
      '###..######..######..#####...###',
      '#..............................#',
      '#..D........X.............D....#',
      '#..............................#',
      '###..###....T..T....###..###..##',
      '#,,,,,,#............#,,,,,,#,,,#',
      '#,.K.K.#............#,.K.K.#,K.#',
      '#,,,,,,.....X.......#,,,,,,#,,,#',
      '#,.K.K.#............#,.K.K.....#',
      '#,,,,,,#....T..T....#,,,,,,#,,,#',
      '###..###............###..#######',
      '#.........D....................#',
      '#..............................#',
      '#...K......X.........K..K......#',
      '#..............................#',
      '################################'
    ],
    items: [
      { x: 4, y: 18, type: 'knife' },
      { x: 11, y: 18, type: 'bat' },
      { x: 6, y: 15, type: 'water' },
      { x: 11, y: 8, type: 'can' },
      { x: 2, y: 5, type: 'lunchbox' },
      { x: 18, y: 2, type: 'spear' },
      { x: 24, y: 14, type: 'can' },
      { x: 29, y: 13, type: 'lunchbox' },
      { x: 15, y: 18, type: 'debris', amount: 3 },
      { x: 26, y: 7, type: 'water' }
    ],
    crates: [
      { x: 2, y: 12, loot: ['can', 'debris'] },
      { x: 28, y: 19, loot: ['lunchbox', 'water'] }
    ],
    notes: [
      {
        x: 9, y: 18,
        speaker: '🧪 과학자의 찢어진 메모 (1층)',
        portrait: 'scientist_0',
        lines: [
          '"실험 기록 #01: 환기구를 통해 5층 빌딩 전체에 [네오-바이러스] 약물을 살포했다."',
          '"1층 식당과 상점가의 반응 속도가 놀랍군. 불과 3분 만에 90%가 좀비로 변이했다!"',
          '"과연 이 지옥 같은 5층 빌딩에서 살아남아 옥상까지 올라올 실험체가 있을까? 하하하!"'
        ]
      }
    ],
    targetZombieCount: 34,
    zombieMix: { zombie: 0.30, shambler: 0.30, crawler: 0.22, charger: 0.10, infected: 0.08 },
    npcs: [
      {
        x: 5, y: 19,
        npcId: 'civ_1f_hoodie',
        type: 'civ1',
        name: '민간인 (빨간 후드 청년)',
        followable: true,
        gift: 'can',
        lines: [
          '으악! 살아있는 사람이군요! 방금 어떤 미친 과학자가 환기구에 초록 약물을 터뜨렸어요!',
          '1층 식당이랑 상점에 좀비가 가장 많이 몰려 있어요! 물리기라도 하면 저희도 감염돼버려요!',
          '바닥의 [칼]이랑 앞쪽에 떨어진 [야구 빠따]를 챙기세요! 야구 빠따는 좀비를 강하게 밀어내고 기절시켜요. 저도 같이 따라갈게요!'
        ],
        afterLines: [
          '물리지 않게 꼭 지켜주세요! 저도 좀비한테 계속 맞으면 감염돼요!'
        ]
      },
      {
        x: 22, y: 14,
        npcId: 'civ_1f_girl',
        type: 'civ2',
        name: '민간인 (노란 재킷 여성)',
        followable: true,
        gift: 'water',
        lines: [
          '휴... 상점 진열대 뒤에 숨어 있었어요. 위쪽 창고 상점에 긴 [창]이 하나 떨어져 있던 걸 봤어요!',
          '이 [생수] 챙겨 가세요! 저도 스패너를 챙겼으니 같이 다니면서 옥상까지 탈출해요!',
          '좀비 떼에게 포위되면 감염될 수 있으니 조심해서 이동해요!'
        ],
        afterLines: [
          '같이 가요! 북동쪽 계단으로 올라가면 2층이에요!'
        ]
      }
    ],
    enemies: [
      // Dense 1F zombies (24 total - highest among early floors!)
      { x: 10, y: 16, kind: 'zombie' },
      { x: 13, y: 17, kind: 'zombie' },
      { x: 16, y: 19, kind: 'zombie' },
      { x: 20, y: 18, kind: 'zombie' },
      { x: 24, y: 18, kind: 'zombie' },
      { x: 11, y: 13, kind: 'zombie' },
      { x: 14, y: 12, kind: 'zombie' },
      { x: 17, y: 13, kind: 'zombie' },
      { x: 15, y: 9, kind: 'zombie' },
      { x: 8, y: 8, kind: 'zombie' },
      { x: 4, y: 8, kind: 'zombie' },
      { x: 3, y: 3, kind: 'zombie' },
      { x: 5, y: 5, kind: 'zombie' },
      { x: 10, y: 3, kind: 'zombie' },
      { x: 12, y: 4, kind: 'zombie' },
      { x: 14, y: 2, kind: 'zombie' },
      { x: 18, y: 8, kind: 'zombie' },
      { x: 21, y: 8, kind: 'zombie' },
      { x: 25, y: 9, kind: 'zombie' },
      { x: 28, y: 8, kind: 'zombie' },
      { x: 20, y: 4, kind: 'zombie' },
      { x: 26, y: 4, kind: 'zombie' },
      { x: 28, y: 3, kind: 'zombie' },
      { x: 29, y: 5, kind: 'infected' }
    ]
  },

  // ==========================================================
  // FLOOR 2: 2층 — 감염자 식당 & 객실 (감염자들이 득실득실)
  // ==========================================================
  {
    index: 1,
    shortName: '2F',
    name: '2층 - 감염자 식당 & 방',
    transitionDesc: '약물 농도가 짙은 2층. 빠르고 흉포한 감염자들이 식당과 객실마다 득실거린다. 좁은 방을 주의하며 3층으로 올라가라!',
    objective: '감염자 식당과 방들을 돌파해 북서쪽 [3층 계단]에 도달하세요.',
    theme: {
      floorA: '#26302d',
      floorB: '#2d3b36',
      altA: '#3e3530',
      altB: '#332b27',
      wallTop: '#4c635c',
      wallFace: '#2b3b36',
      ambient: 'rgba(35, 95, 50, 0.16)'
    },
    spawn: { x: 29, y: 19 },
    map: [
      '################################',
      '#S.....#,,,,,,#,,,,,,,,#,,,,,,##',
      '#......#,B..B.#,.T..T..#,B..B.##',
      '#...D..#,,,,,,#,,,,,,,,#,,,,,,##',
      '#......###..###,.T..T..###..####',
      '###..###......#,,,,,,,,#.......#',
      '#.............####..####.......#',
      '#..X.......................X...#',
      '####..#####..#####..######..####',
      '#,,,,,,,,#,,,,,,#,,,,,,#,,,,,,##',
      '#,.T..T..#,B....#....B.#,.T.T.##',
      '#,,,,,,,,#,,,,,,#,,,,,,#,,,,,,##',
      '#,.T..T..###..#####..###,.T.T.##',
      '#,,,,,,,,#.............#,,,,,,##',
      '####..####......X......####..###',
      '#..............................#',
      '#....D...........D.............#',
      '###..#####..######..######.....#',
      '#,,,,,,#,,,,,,#,,,,,,#.........#',
      '#,B..B.#,B..B.#,.T.T.#.........#',
      '#,,,,,,#,,,,,,#,,,,,,#.........#',
      '################################'
    ],
    items: [
      { x: 26, y: 18, type: 'spear' },
      { x: 21, y: 16, type: 'bat' },
      { x: 18, y: 19, type: 'lunchbox' },
      { x: 10, y: 19, type: 'can' },
      { x: 3, y: 19, type: 'medkit' },
      { x: 12, y: 10, type: 'water' },
      { x: 19, y: 10, type: 'lunchbox' },
      { x: 27, y: 2, type: 'can' },
      { x: 17, y: 3, type: 'debris', amount: 3 },
      { x: 10, y: 2, type: 'water' }
    ],
    crates: [
      { x: 2, y: 12, loot: ['lunchbox', 'debris'] },
      { x: 29, y: 6, loot: ['can', 'water'] }
    ],
    notes: [
      {
        x: 24, y: 15,
        speaker: '🧪 과학자의 음성 기록 (2층)',
        portrait: 'scientist_0',
        lines: [
          '"실험 기록 #02: 2층 식당과 숙소 방들에 있던 사람들은 변이가 더 격렬하군."',
          '"초록빛으로 빛나는 [감염자]들은 일반 좀비보다 훨씬 빠르게 달려든다!"',
          '"그래도 3층은 공조기가 고장 나서 약물이 덜 퍼졌으니... 3층에 도달하면 한숨 돌릴 수 있겠지."'
        ]
      }
    ],
    targetZombieCount: 24,
    zombieMix: { infected: 0.32, crawler: 0.24, charger: 0.24, shambler: 0.14, brute: 0.06 },
    npcs: [
      {
        x: 11, y: 20,
        npcId: 'civ_2f_elder',
        type: 'civ3',
        name: '민간인 (모자 쓴 어르신)',
        followable: true,
        gift: 'lunchbox',
        lines: [
          '허억... 큰일 났소! 2층 식당이랑 방마다 초록색 감염자들이 득실거린다오!',
          '아껴둔 [도시락]을 줄 테니 3층까지 같이 좀 데려가 주시게... 난 늙어서 빨리 못 도망친다오!',
          '좀비한테 물리면 나도 감염돼 버릴 텐데... 부디 앞장서서 지켜주게!'
        ],
        afterLines: [
          '뒤에서 열심히 따라가겠소! 북서쪽 3층 계단으로 갑시다!'
        ]
      },
      {
        x: 27, y: 3,
        npcId: 'civ_2f_office',
        type: 'civ4',
        name: '민간인 (회사원)',
        followable: true,
        gift: 'can',
        lines: [
          '살았다!! 야근하다가 2층 방에 갇혀 있었어요! 쇠지렛대 하나 들고 겨우 버텼습니다.',
          '저도 동행하겠습니다! 가까이 오는 좀비는 제가 쇠지렛대로 막아볼게요!',
          '3층엔 식량이 많고 좀비가 적다니 어서 북서쪽 계단으로 올라가요!'
        ],
        afterLines: [
          '같이 가요! 물리지 않게 서로 엄호합시다!'
        ]
      }
    ],
    enemies: [
      // Heavy infected presence in dining halls & rooms (19 enemies)
      { x: 22, y: 15, kind: 'infected' },
      { x: 16, y: 15, kind: 'zombie' },
      { x: 9, y: 15, kind: 'infected' },
      { x: 5, y: 15, kind: 'zombie' },
      { x: 25, y: 11, kind: 'infected' },
      { x: 27, y: 12, kind: 'zombie' },
      { x: 19, y: 11, kind: 'infected' },
      { x: 13, y: 11, kind: 'infected' },
      { x: 6, y: 11, kind: 'infected' },
      { x: 4, y: 10, kind: 'zombie' },
      { x: 7, y: 7, kind: 'infected' },
      { x: 13, y: 7, kind: 'infected' },
      { x: 19, y: 7, kind: 'zombie' },
      { x: 25, y: 7, kind: 'infected' },
      { x: 18, y: 4, kind: 'infected' },
      { x: 19, y: 2, kind: 'zombie' },
      { x: 10, y: 3, kind: 'infected' },
      { x: 5, y: 3, kind: 'infected' },
      { x: 4, y: 2, kind: 'zombie' }
    ]
  },

  // ==========================================================
  // FLOOR 3: 3층 — 피난 · 보급 구역 (좀비 적음 · 식량 & 아이템 풍부)
  // ==========================================================
  {
    index: 2,
    shortName: '3F',
    name: '3층 - 보급 & 피난 구역',
    transitionDesc: '환기구가 막혀 좀비가 거의 없는 3층. 이곳에서 식량과 회복 아이템, 장비를 넉넉히 챙겨 4층 전투에 대비하라!',
    objective: '식량과 아이템을 충분히 챙긴 뒤, 남동쪽 [4층 계단]으로 이동하세요.',
    theme: {
      floorA: '#293345',
      floorB: '#313d52',
      altA: '#3a465c',
      altB: '#313b4f',
      wallTop: '#5e7396',
      wallFace: '#35435c',
      ambient: 'rgba(30, 55, 95, 0.12)'
    },
    spawn: { x: 2, y: 2 },
    map: [
      '################################',
      '#......#,,,,,,,,#,,,,,,#,,,,,,,#',
      '#......#,.K..K..#,T..T.#,.K..K.#',
      '#......#,,,,,,,,#,,,,,,#,,,,,,,#',
      '###..#####....####....####...###',
      '#..............................#',
      '#....T..T..............T..T....#',
      '#..............................#',
      '####..#####..######..#####..####',
      '#,,,,,,,,#,,,,,,,,#,,,,,,,,,,,,#',
      '#,.K..K..#,.B..B..#,.K..K..K...#',
      '#,,,,,,,,#,,,,,,,,#,,,,,,,,,,,,#',
      '#........###....###............#',
      '#..............................#',
      '####..################..########',
      '#,,,,,,#,,,,,,,,,,,,#..........#',
      '#,B..B.#,.T..T..T...#....D.....#',
      '#,,,,,,#,,,,,,,,,,,,#..........#',
      '#......###........###..........#',
      '#.............................S#',
      '#..............................#',
      '################################'
    ],
    items: [
      // Abundant food & supplies as promised in story!
      { x: 9, y: 3, type: 'lunchbox' },
      { x: 13, y: 3, type: 'can' },
      { x: 18, y: 3, type: 'water' },
      { x: 25, y: 2, type: 'lunchbox' },
      { x: 29, y: 3, type: 'medkit' },
      { x: 4, y: 11, type: 'can' },
      { x: 7, y: 11, type: 'water' },
      { x: 12, y: 11, type: 'lunchbox' },
      { x: 21, y: 11, type: 'medkit' },
      { x: 26, y: 11, type: 'can' },
      { x: 29, y: 11, type: 'debris', amount: 4 },
      { x: 4, y: 17, type: 'water' },
      { x: 12, y: 17, type: 'lunchbox' },
      { x: 16, y: 17, type: 'can' },
      { x: 23, y: 19, type: 'debris', amount: 3 }
    ],
    crates: [
      { x: 2, y: 10, loot: ['lunchbox', 'water', 'can'] },
      { x: 29, y: 10, loot: ['medkit', 'debris'] },
      { x: 9, y: 16, loot: ['lunchbox', 'can'] }
    ],
    notes: [
      {
        x: 15, y: 6,
        speaker: '📋 빌딩 비상 대피 안내문',
        portrait: 'civilian_a',
        lines: [
          '[3층 보급 창고 안내] 공조 차단 밸브 덕분에 3층은 감염 확산이 최소화되었습니다.',
          '생존자 여러분은 3층의 식량(도시락, 통조림, 생수, 구급상자)을 최대한 챙기십시오.',
          '4층에 국군 특임대가 진입해 방어선을 구축 중이며, 5층을 거쳐 옥상 헬기로 탈출할 수 있습니다!'
        ]
      }
    ],
    targetZombieCount: 6,
    zombieMix: { shambler: 0.40, crawler: 0.30, zombie: 0.30 },
    npcs: [
      {
        x: 6, y: 6,
        npcId: 'civ_3f_office',
        type: 'civ4',
        name: '민간인 (피난 리더 회사원)',
        followable: true,
        gift: 'lunchbox',
        lines: [
          '무사히 올라오셨군요! 다행히 3층은 좀비가 몇 마리뿐이라 식량을 모으며 버티고 있었어요.',
          '방마다 식량이랑 구급상자가 많으니 남김없이 챙겨 가세요!',
          '4층에 군인분들이 계시고 옥상에 헬기가 온다면서요? 저도 같이 동행해서 끝까지 도와드릴게요!'
        ],
        afterLines: [
          '함께 옥상 헬기까지 가요! 위험할 때 제가 곁에서 응급 처치도 도와드릴게요!'
        ]
      },
      {
        x: 12, y: 11,
        npcId: 'civ_3f_girl',
        type: 'civ2',
        name: '민간인 (대학생)',
        followable: true,
        gift: 'medkit',
        lines: [
          '여긴 좀비가 적어서 숨 좀 돌렸어요! 구급상자 하나 더 찾았는데 드릴게요.',
          '저도 같이 가도 될까요? 혼자 남았다가 좀비들이 올라오면 끝장이에요...'
        ],
        afterLines: [
          '꼭 붙어 다닐게요! 감염되지 않게 조심해요!'
        ]
      },
      {
        x: 24, y: 16,
        type: 'soldier_0',
        name: '부상당한 정찰 군인',
        gift: 'medkit',
        lines: [
          '크윽... 생존자신가요? 저는 4층 방어선에서 내려온 정찰병입니다.',
          '4층은 사람들 방이 밀집해 있어 좀비가 매우 많지만, 우리 군인들이 교전 중이니 합류하시면 [총]과 [탄약]을 얻으실 수 있습니다!',
          '그리고 5층은 과학자 놈이 건물을 폭파시켜서 잔해 장애물이랑 좀비가 산더미처럼 쌓여 있습니다... 꼭 옥상 헬기까지 도달하십시오!'
        ],
        afterLines: [
          '이 구급상자를 챙기십시오. 남동쪽 계단이 4층으로 이어집니다!'
        ]
      }
    ],
    enemies: [
      // Very few zombies on Floor 3 (only 4 stragglers!)
      { x: 19, y: 6, kind: 'zombie' },
      { x: 27, y: 6, kind: 'zombie' },
      { x: 14, y: 13, kind: 'zombie' },
      { x: 26, y: 18, kind: 'infected' }
    ]
  },

  // ==========================================================
  // FLOOR 4: 4층 — 거주 방 구역 & 군인 방어선 (총기 획득 시작!)
  // ==========================================================
  {
    index: 3,
    shortName: '4F',
    name: '4층 - 거주 구역 & 군인 방어선',
    transitionDesc: '사람들의 방이 빼곡히 모인 4층. 좀비 떼와 군인들이 치열하게 교전 중이다! 여기서부터 총과 탄약을 얻어 반격할 수 있다!',
    objective: '군인들과 함께 총을 얻어 좀비를 돌파하고, 북동쪽 [5층 계단]으로 향하세요.',
    theme: {
      floorA: '#332e2c',
      floorB: '#3d3633',
      altA: '#4a3d33',
      altB: '#3d322a',
      wallTop: '#6e6259',
      wallFace: '#403832',
      ambient: 'rgba(90, 50, 20, 0.14)'
    },
    spawn: { x: 2, y: 19 },
    map: [
      '################################',
      '#,,,,,,#,,,,,,#,,,,,,#........S#',
      '#,B..B.#,B..B.#,B..B.#.........#',
      '#,,,,,,#,,,,,,#,,,,,,#...D.....#',
      '###..#####..#####..###.........#',
      '#..............................#',
      '#....D...........D........D....#',
      '###..#####..#####..#####..######',
      '#,,,,,,#,,,,,,#,,,,,,#,,,,,,#,,#',
      '#,B....#....B.#,B....#....B.#,,#',
      '#,,,,,,#,,,,,,#,,,,,,#,,,,,,#,,#',
      '###..#####..#####..#####..###..#',
      '#..............................#',
      '#.......X..............X.......#',
      '###..#####..#####..#####..######',
      '#,,,,,,#,,,,,,#,,,,,,#,,,,,,#,,#',
      '#,B..B.#,B..B.#,B..B.#,B..B.#,,#',
      '#,,,,,,#,,,,,,#,,,,,,#,,,,,,#,,#',
      '#......###..#####..#####..###..#',
      '#..............................#',
      '#..............................#',
      '################################'
    ],
    items: [
      // GUNS unlocked from Floor 4: Pistol, Shotgun, and Assault Rifle!
      { x: 6, y: 19, type: 'pistol' },
      { x: 8, y: 19, type: 'ammo', amount: 24 },
      { x: 4, y: 16, type: 'ammo', amount: 14 },
      { x: 11, y: 16, type: 'lunchbox' },
      { x: 18, y: 17, type: 'ammo', amount: 16 },
      { x: 25, y: 16, type: 'medkit' },
      { x: 12, y: 12, type: 'shotgun' },
      { x: 5, y: 9, type: 'ammo', amount: 16 },
      { x: 11, y: 9, type: 'can' },
      { x: 19, y: 9, type: 'ammo', amount: 18 },
      { x: 25, y: 9, type: 'water' },
      { x: 4, y: 2, type: 'ammo', amount: 18 },
      { x: 11, y: 3, type: 'lunchbox' },
      { x: 18, y: 3, type: 'medkit' },
      { x: 25, y: 5, type: 'rifle' },
      { x: 27, y: 5, type: 'ammo', amount: 24 }
    ],
    crates: [
      { x: 29, y: 16, loot: ['ammo', 'lunchbox'] },
      { x: 29, y: 9, loot: ['ammo', 'medkit'] },
      { x: 23, y: 2, loot: ['ammo', 'debris'] }
    ],
    notes: [
      {
        x: 15, y: 12,
        speaker: '📻 군 작전 무전기 (4층)',
        portrait: 'soldier_0',
        lines: [
          '"치직... 본부에서 알린다. 4층 거주 구역 전역에 좀비가 넘쳐나고 있다."',
          '"구조 헬기가 옥상 착륙장에 대기 중이다. 5층은 폭발로 건물 잔해가 무너져 통로가 좁다."',
          '"생존자는 4층에서 총기와 탄약을 최대한 확보한 뒤 5층으로 돌입하라!"'
        ]
      }
    ],
    targetZombieCount: 22,
    zombieMix: { zsoldier: 0.24, charger: 0.22, crawler: 0.18, shambler: 0.14, infected: 0.12, brute: 0.10 },
    npcs: [
      {
        x: 4, y: 19,
        type: 'soldier_0',
        name: '군인 분대장',
        ally: true,
        gift: 'ammo',
        lines: [
          '잘 오셨습니다! 앞에 예비 [권총]을 두었고, 중앙 복도엔 [샷건], 북쪽 선봉대 쪽엔 [돌격소총]이 있습니다! [4~6]번 키로 교체하세요!',
          '4층은 거주 방마다 좀비들이 쏟아져 나오고, 감염된 군인 좀비도 섞여 있습니다!',
          '민간인 생존자들이 좀비에게 공격받으면 감염되니, 우리 분대원들과 함께 엄호하며 5층 계단까지 돌파하십시오!'
        ],
        afterLines: [
          '마우스로 조준하고 클릭하면 사격합니다! 탄약은 좀비들이나 보급 상자에서 계속 보충됩니다!'
        ]
      },
      {
        x: 4, y: 3,
        npcId: 'civ_4f_hoodie',
        type: 'civ1',
        name: '민간인 (4층 입주민 청년)',
        followable: true,
        gift: 'ammo',
        lines: [
          '헉! 드디어 구조대인가요?! 방 안에서 숨어 있다가 군인이 떨어뜨린 [탄약]을 챙겨뒀어요!',
          '저도 같이 옥상 헬기까지 데려가 주세요!'
        ],
        afterLines: [
          '좀비가 너무 많아요! 같이 5층 계단으로 돌파해요!'
        ]
      },
      {
        x: 11, y: 16,
        npcId: 'civ_4f_elder',
        type: 'civ3',
        name: '민간인 (4층 입주민 어르신)',
        followable: true,
        gift: 'lunchbox',
        lines: [
          '아이고, 젊은이! 바깥에 좀비들이 바글바글해서 못 나가고 있었소!',
          '이 [도시락] 챙기고 나도 같이 옥상으로 데려가 주시게!'
        ],
        afterLines: [
          '물리지 않게 꼭 붙어 가겠소!'
        ]
      },
      {
        x: 14, y: 19,
        type: 'soldier_0',
        name: '군인 (화력 지원)',
        ally: true,
        lines: [
          '엄호 사격하겠습니다! 방 안쪽 보급 상자에 탄약이랑 식량이 더 있습니다!'
        ],
        afterLines: [
          '5층에는 과학자 놈이 직접 남아 있다는 첩보가 있습니다. 조심하십시오!'
        ]
      },
      {
        x: 9, y: 12,
        type: 'soldier_0',
        name: '군인 (중앙 방어선)',
        ally: true,
        lines: [
          '중앙 복도는 제가 지키겠습니다! 북쪽 방들을 뚫고 5층 계단으로 올라가세요!'
        ],
        afterLines: [
          '놈들이 끝없이 몰려온다! 버텨라!'
        ]
      },
      {
        x: 22, y: 5,
        type: 'soldier_0',
        name: '군인 (북쪽 선봉대)',
        ally: true,
        gift: 'ammo',
        lines: [
          '여기까지 뚫고 오시다니 대단하십니다! 예비 [탄약]을 나눠드리겠습니다.',
          '오른쪽 계단이 마지막 5층입니다. 5층은 건물이 무너져서 장애물과 좀비가 엄청납니다!'
        ],
        afterLines: [
          '옥상 헬기가 기다립니다! 꼭 탈출하십시오!'
        ]
      }
    ],
    enemies: [
      // Dense 4F zombies + soldier zombies across many residential rooms (21 enemies)
      { x: 11, y: 19, kind: 'zombie' },
      { x: 18, y: 19, kind: 'zsoldier' },
      { x: 24, y: 19, kind: 'zombie' },
      { x: 28, y: 19, kind: 'infected' },
      { x: 11, y: 15, kind: 'zombie' },
      { x: 18, y: 16, kind: 'zombie' },
      { x: 25, y: 15, kind: 'zsoldier' },
      { x: 5, y: 12, kind: 'zombie' },
      { x: 14, y: 12, kind: 'infected' },
      { x: 21, y: 12, kind: 'zsoldier' },
      { x: 27, y: 12, kind: 'zombie' },
      { x: 5, y: 10, kind: 'zombie' },
      { x: 11, y: 10, kind: 'infected' },
      { x: 18, y: 10, kind: 'zsoldier' },
      { x: 25, y: 10, kind: 'zombie' },
      { x: 7, y: 5, kind: 'zsoldier' },
      { x: 13, y: 5, kind: 'zombie' },
      { x: 18, y: 5, kind: 'infected' },
      { x: 11, y: 3, kind: 'zombie' },
      { x: 26, y: 4, kind: 'zsoldier' },
      { x: 28, y: 3, kind: 'infected' }
    ]
  },

  // ==========================================================
  // FLOOR 5: 5층 — 붕괴 구역 & 옥상 진입로 (좀비 산더미 + 건물 잔해 장애물 + 과학자 보스)
  // ==========================================================
  {
    index: 4,
    shortName: '5F',
    name: '5층 - 붕괴된 옥상 진입로',
    transitionDesc: '마지막 5층! 건물이 부서져 쏟아진 잔해 장애물과 산더미처럼 쌓인 좀비 떼, 그리고 광기의 과학자가 옥상 입구를 막고 있다!',
    objective: '건물 잔해와 좀비 떼를 뚫고 [광기의 과학자]를 저지해 옥상 문으로 탈출하세요!',
    theme: {
      floorA: '#302528',
      floorB: '#3b2c30',
      altA: '#473430',
      altB: '#382926',
      wallTop: '#75534d',
      wallFace: '#452e2b',
      ambient: 'rgba(130, 35, 30, 0.17)'
    },
    spawn: { x: 2, y: 10 },
    hasBoss: true,
    map: [
      '################################',
      '#....R.....D.....R.............#',
      '#..D....D.....R......D...R...S.#',
      '#.....R....X.....D............##',
      '###..##.R..###..##..R..###.....#',
      '#....D.....#.....D.....#.......#',
      '#..R....D..#..R.....D..#..D....#',
      '#..........#...........#.......#',
      '#..D..R....#..D..X..R..#.......#',
      '#......................#.......#',
      '#.....D.....R.....D............#',
      '#..........D...........#.......#',
      '#..R..D....#..R.....D..#.......#',
      '#..........#.....X.....#..D....#',
      '#..D....R..#..D.....R..#.......#',
      '#....R.....#...........#.......#',
      '###..##.D..###..##..D..###.....#',
      '#.....D....X.....R............##',
      '#..R....R.....D......R...D.....#',
      '#....D.....R.....D.............#',
      '#..............................#',
      '################################'
    ],
    items: [
      { x: 4, y: 10, type: 'ammo', amount: 28 },
      { x: 5, y: 7, type: 'medkit' },
      { x: 5, y: 14, type: 'debris', amount: 5 },
      { x: 10, y: 2, type: 'shotgun' },
      { x: 10, y: 19, type: 'lunchbox' },
      { x: 15, y: 7, type: 'ammo', amount: 24 },
      { x: 15, y: 14, type: 'medkit' },
      { x: 19, y: 2, type: 'lunchbox' },
      { x: 19, y: 19, type: 'rifle' },
      { x: 22, y: 10, type: 'medkit' },
      { x: 24, y: 15, type: 'ammo', amount: 28 },
      { x: 24, y: 6, type: 'debris', amount: 4 }
    ],
    crates: [
      { x: 4, y: 18, loot: ['ammo', 'lunchbox'] },
      { x: 14, y: 10, loot: ['ammo', 'medkit'] },
      { x: 22, y: 18, loot: ['ammo', 'lunchbox'] }
    ],
    targetZombieCount: 24,
    zombieMix: { brute: 0.18, charger: 0.22, crawler: 0.18, infected: 0.16, zsoldier: 0.14, shambler: 0.12 },
    notes: [],
    npcs: [
      {
        x: 3, y: 9,
        type: 'soldier_0',
        name: '군인 특공대원',
        ally: true,
        gift: 'ammo',
        lines: [
          '드디어 마지막 5층입니다! 폭발 때문에 건물 조각과 철근 잔해가 사방에 무너져 내렸습니다!',
          '낮은 콘크리트 잔해 너머로 총알은 통과하니 장애물을 방패 삼아 좀비들을 막아내세요!',
          '오른쪽 끝 옥상 입구에 약물 테러를 일으킨 [과학자]가 있습니다! 저 놈만 쓰러뜨리면 옥상 헬기로 탈출입니다!'
        ],
        afterLines: [
          '건물 잔해를 피해 전진하십시오! 뒤는 제가 엄호하겠습니다!'
        ]
      }
    ],
    boss: {
      x: 27, y: 10,
      name: '광기의 과학자 DR. K',
      hp: 2200
    },
    enemies: [
      // Massive zombie buildup + obstacle course (24 enemies + Scientist boss!)
      { x: 8, y: 9, kind: 'zombie' },
      { x: 9, y: 11, kind: 'infected' },
      { x: 7, y: 6, kind: 'zombie' },
      { x: 9, y: 14, kind: 'zsoldier' },
      { x: 7, y: 2, kind: 'zombie' },
      { x: 7, y: 19, kind: 'infected' },
      { x: 13, y: 6, kind: 'infected' },
      { x: 16, y: 5, kind: 'zsoldier' },
      { x: 15, y: 9, kind: 'zombie' },
      { x: 17, y: 10, kind: 'brute' },
      { x: 13, y: 14, kind: 'zombie' },
      { x: 16, y: 15, kind: 'infected' },
      { x: 13, y: 2, kind: 'zsoldier' },
      { x: 14, y: 19, kind: 'zombie' },
      { x: 19, y: 7, kind: 'zombie' },
      { x: 20, y: 9, kind: 'infected' },
      { x: 19, y: 12, kind: 'zsoldier' },
      { x: 19, y: 15, kind: 'zombie' },
      { x: 21, y: 3, kind: 'infected' },
      { x: 20, y: 18, kind: 'zsoldier' },
      { x: 25, y: 8, kind: 'brute' },
      { x: 25, y: 12, kind: 'zsoldier' },
      { x: 28, y: 6, kind: 'infected' },
      { x: 28, y: 14, kind: 'zombie' }
    ]
  },

  // ==========================================================
  // FLOOR 6: 옥상 — 헬기 착륙장 (탈출 엔딩!)
  // ==========================================================
  {
    index: 5,
    shortName: 'ROOF',
    name: '옥상 - 헬기 착륙장',
    transitionDesc: '드디어 차가운 밤공기가 느껴지는 빌딩 옥상! 저 앞 헬기 착륙장에서 구조 헬기가 프로펠러를 돌리며 기다리고 있다!',
    objective: '헬기 착륙장으로 걸어가 [E]를 눌러 구조 헬기를 타고 탈출하세요!',
    isRooftop: true,
    theme: {
      floorA: '#232a38',
      floorB: '#283040',
      altA: '#303b4f',
      altB: '#2b3547',
      wallTop: '#4e5b73',
      wallFace: '#2e3747',
      ambient: 'rgba(10, 20, 45, 0.16)'
    },
    spawn: { x: 4, y: 11 },
    helicopter: { x: 21, y: 10 },
    map: [
      '________________________________',
      '_##############################_',
      '_#............................#_',
      '_#..D......................D..#_',
      '_#............................#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#.............HHHHHHHHHH.....#_',
      '_#............................#_',
      '_#..D......................D..#_',
      '_#............................#_',
      '_##############################_',
      '________________________________',
      '________________________________'
    ],
    items: [],
    crates: [],
    notes: [],
    npcs: [
      {
        x: 13, y: 11,
        type: 'soldier_0',
        name: '구조 헬기 조종사 (군인)',
        lines: [
          '살아남으셨군요!! 1층부터 5층까지 그 지옥을 뚫고 올라오시다니 믿기지 않습니다!',
          '지금 당장 헬기에 탑승하세요! 오른쪽 헬기 가까이 가서 [E] 키를 누르면 즉시 이륙합니다!'
        ],
        afterLines: [
          '어서 헬기에 타세요! [E] 키를 누르면 이 빌딩을 탈출합니다!'
        ]
      }
    ],
    enemies: []
  }
];

// Deterministic Horde Populator: Smooth, lag-free 110 zombies across Floors 1~5
// (1F: 34, 2F: 24, 3F: 6, 4F: 22, 5F: 24 = 110 total) on clean walkable tiles!
(() => {
  const solid = new Set(['#', 'T', 'K', 'B', 'D', 'R', '_', 'S', 'H']);
  let seed = 20261205;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (const fl of window.FLOORS) {
    if (!fl.targetZombieCount) continue;
    const rows = fl.map;
    const h = rows.length;
    const w = rows[0].length;

    const candidates = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        if (solid.has(rows[y][x])) continue;
        const dSpawn = Math.hypot(x - fl.spawn.x, y - fl.spawn.y);
        if (dSpawn < 4.5) continue;
        let nearNpc = false;
        for (const n of fl.npcs) {
          if (Math.hypot(x - n.x, y - n.y) < 2.2) { nearNpc = true; break; }
        }
        if (nearNpc) continue;
        candidates.push({ x, y });
      }
    }

    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = candidates[i];
      candidates[i] = candidates[j];
      candidates[j] = tmp;
    }

    const mix = fl.zombieMix || { zombie: 1 };
    const kinds = Object.keys(mix);
    const pickKind = () => {
      let r = rand();
      for (const k of kinds) {
        r -= mix[k];
        if (r <= 0) return k;
      }
      return kinds[0];
    };

    const existing = fl.enemies.slice(0, fl.targetZombieCount);
    const used = new Set(existing.map(e => `${e.x},${e.y}`));
    let cIdx = 0;
    while (existing.length < fl.targetZombieCount && cIdx < candidates.length) {
      const c = candidates[cIdx++];
      const key = `${c.x},${c.y}`;
      if (used.has(key)) continue;
      used.add(key);
      existing.push({ x: c.x, y: c.y, kind: pickKind() });
    }
    fl.enemies = existing;
  }
})();

