/* Demo data for CS2-style cases */

const RARITY = {
  blue:   { name: 'Mil-Spec',   color: 'blue',   weight: 60 },
  purple: { name: 'Restricted', color: 'purple', weight: 25 },
  pink:   { name: 'Classified', color: 'pink',   weight: 10 },
  red:    { name: 'Covert',     color: 'red',    weight: 4  },
  gold:   { name: '★ Rare',     color: 'gold',   weight: 1  },
};

const WEAPON_ICONS = {
  ak: '🔫', awp: '🎯', m4: '🔫', usp: '🔫', glock: '🔫',
  deagle: '🔫', knife: '🗡️', gloves: '🧤', mp: '🔫',
  other: '📦'
};

function iconFor(name) {
  const n = name.toLowerCase();
  if (n.includes('нож') || n.includes('knife') || n.includes('bayonet') || n.includes('karambit') || n.includes('butterfly') || n.includes('talon') || n.includes('flip')) return WEAPON_ICONS.knife;
  if (n.includes('перчат') || n.includes('glove')) return WEAPON_ICONS.gloves;
  if (n.includes('awp')) return WEAPON_ICONS.awp;
  if (n.includes('ak-47') || n.includes('ak47')) return WEAPON_ICONS.ak;
  if (n.includes('m4a')) return WEAPON_ICONS.m4;
  if (n.includes('usp') || n.includes('glock') || n.includes('deagle') || n.includes('p250') || n.includes('five')) return WEAPON_ICONS.usp;
  return WEAPON_ICONS.other;
}

const CASES = [
  {
    id: 'starter',
    name: 'Стартовый кейс',
    category: 'serial',
    price: 49,
    emoji: '📦',
    items: [
      { name: 'P250 | Sand Dune', rarity: 'blue', price: 15 },
      { name: 'MP9 | Storm', rarity: 'blue', price: 18 },
      { name: 'UMP-45 | Urban DDPAT', rarity: 'blue', price: 22 },
      { name: 'Glock-18 | Groundwater', rarity: 'blue', price: 25 },
      { name: 'Five-SeveN | Forest Night', rarity: 'purple', price: 80 },
      { name: 'MAC-10 | Candy Apple', rarity: 'purple', price: 95 },
      { name: 'USP-S | Night Ops', rarity: 'pink', price: 220 },
      { name: 'AK-47 | Elite Build', rarity: 'red', price: 450 },
      { name: '★ Gut Knife | Safari Mesh', rarity: 'gold', price: 3200 },
    ]
  },
  {
    id: 'zywoo',
    name: 'ZYWOO',
    category: 'serial',
    price: 55,
    emoji: '🏆',
    items: [
      { name: 'FAMAS | Cyanospatter', rarity: 'blue', price: 20 },
      { name: 'M4A4 | Urban DDPAT', rarity: 'blue', price: 28 },
      { name: 'AWP | Safari Mesh', rarity: 'blue', price: 35 },
      { name: 'Glock-18 | Water Elemental', rarity: 'purple', price: 110 },
      { name: 'AK-47 | Blue Laminate', rarity: 'purple', price: 140 },
      { name: 'M4A1-S | Nitro', rarity: 'pink', price: 280 },
      { name: 'AWP | Redline', rarity: 'red', price: 890 },
      { name: '★ Flip Knife | Urban Masked', rarity: 'gold', price: 4800 },
    ]
  },
  {
    id: 'sh1ro',
    name: 'SH1RO',
    category: 'serial',
    price: 139,
    emoji: '❄️',
    items: [
      { name: 'P90 | Glacier Mesh', rarity: 'blue', price: 30 },
      { name: 'MP7 | Ocean Foam', rarity: 'blue', price: 40 },
      { name: 'USP-S | Torque', rarity: 'purple', price: 160 },
      { name: 'M4A4 | Faded Zebra', rarity: 'purple', price: 190 },
      { name: 'AK-47 | Frontside Misty', rarity: 'pink', price: 420 },
      { name: 'AWP | Asiimov', rarity: 'red', price: 2100 },
      { name: '★ Karambit | Blue Steel', rarity: 'gold', price: 18500 },
    ]
  },
  {
    id: 'major2026',
    name: 'Major 2026',
    category: 'serial',
    price: 999,
    emoji: '🎖️',
    items: [
      { name: 'Galil AR | Rocket Pop', rarity: 'blue', price: 80 },
      { name: 'SG 553 | Atlas', rarity: 'blue', price: 95 },
      { name: 'M4A1-S | Atomic Alloy', rarity: 'purple', price: 380 },
      { name: 'AK-47 | Cartel', rarity: 'purple', price: 450 },
      { name: 'AWP | Hyper Beast', rarity: 'pink', price: 1200 },
      { name: 'M4A4 | Howl', rarity: 'red', price: 8900 },
      { name: '★ Butterfly Knife | Fade', rarity: 'gold', price: 65000 },
    ]
  },
  {
    id: 'emerald',
    name: 'Изумрудный кейс',
    category: 'brand',
    price: 499,
    emoji: '💚',
    items: [
      { name: 'MP9 | Green Plaid', rarity: 'blue', price: 45 },
      { name: 'Nova | Green Apple', rarity: 'blue', price: 55 },
      { name: 'Glock-18 | Nuclear Garden', rarity: 'purple', price: 180 },
      { name: 'M4A1-S | Boreal Forest', rarity: 'purple', price: 220 },
      { name: 'AK-47 | Emerald Pinstripe', rarity: 'pink', price: 650 },
      { name: 'AWP | Corticera', rarity: 'red', price: 1800 },
      { name: '★ Bayonet | Emerald', rarity: 'gold', price: 22000 },
    ]
  },
  {
    id: 'ruby',
    name: 'Рубиновый кейс',
    category: 'brand',
    price: 999,
    emoji: '❤️',
    items: [
      { name: 'Tec-9 | Red Quartz', rarity: 'blue', price: 70 },
      { name: 'P250 | Crimson Kimono', rarity: 'blue', price: 90 },
      { name: 'USP-S | Blood in the Water', rarity: 'purple', price: 320 },
      { name: 'M4A4 | Red DDPAT', rarity: 'purple', price: 380 },
      { name: 'AK-47 | Redline', rarity: 'pink', price: 780 },
      { name: 'AWP | Redline', rarity: 'red', price: 950 },
      { name: '★ Karambit | Crimson Web', rarity: 'gold', price: 28000 },
    ]
  },
  {
    id: 'diamond',
    name: 'Алмазный кейс',
    category: 'brand',
    price: 2999,
    emoji: '💎',
    items: [
      { name: 'Five-SeveN | Case Hardened', rarity: 'blue', price: 150 },
      { name: 'Desert Eagle | Cobalt Disruption', rarity: 'purple', price: 420 },
      { name: 'M4A1-S | Hot Rod', rarity: 'pink', price: 2100 },
      { name: 'AK-47 | Vulcan', rarity: 'red', price: 4500 },
      { name: 'AWP | Dragon Lore', rarity: 'red', price: 120000 },
      { name: '★ Butterfly Knife | Doppler', rarity: 'gold', price: 45000 },
    ]
  },
  {
    id: 'camouflage',
    name: 'Камуфляжный',
    category: 'brand',
    price: 29,
    emoji: '🪖',
    items: [
      { name: 'MP7 | Army Recon', rarity: 'blue', price: 8 },
      { name: 'P90 | Sand Spray', rarity: 'blue', price: 10 },
      { name: 'AK-47 | Safari Mesh', rarity: 'blue', price: 12 },
      { name: 'M4A4 | Desert Storm', rarity: 'purple', price: 45 },
      { name: 'AWP | Snake Camo', rarity: 'purple', price: 60 },
      { name: 'USP-S | Forest Leaves', rarity: 'pink', price: 140 },
      { name: '★ Huntsman Knife | Safari Mesh', rarity: 'gold', price: 2800 },
    ]
  },
  {
    id: 'butterfly',
    name: 'Нож-Бабочка',
    category: 'knife',
    price: 6499,
    emoji: '🦋',
    items: [
      { name: '★ Butterfly Knife | Forest DDPAT', rarity: 'gold', price: 8500 },
      { name: '★ Butterfly Knife | Safari Mesh', rarity: 'gold', price: 9000 },
      { name: '★ Butterfly Knife | Scorched', rarity: 'gold', price: 11000 },
      { name: '★ Butterfly Knife | Blue Steel', rarity: 'gold', price: 18000 },
      { name: '★ Butterfly Knife | Case Hardened', rarity: 'gold', price: 25000 },
      { name: '★ Butterfly Knife | Slaughter', rarity: 'gold', price: 32000 },
      { name: '★ Butterfly Knife | Fade', rarity: 'gold', price: 65000 },
      { name: '★ Butterfly Knife | Doppler', rarity: 'gold', price: 78000 },
    ]
  },
  {
    id: 'karambit',
    name: 'Керамбит',
    category: 'knife',
    price: 8999,
    emoji: '🐯',
    items: [
      { name: '★ Karambit | Safari Mesh', rarity: 'gold', price: 12000 },
      { name: '★ Karambit | Night', rarity: 'gold', price: 16000 },
      { name: '★ Karambit | Blue Steel', rarity: 'gold', price: 18500 },
      { name: '★ Karambit | Case Hardened', rarity: 'gold', price: 24000 },
      { name: '★ Karambit | Slaughter', rarity: 'gold', price: 30000 },
      { name: '★ Karambit | Fade', rarity: 'gold', price: 55000 },
      { name: '★ Karambit | Doppler', rarity: 'gold', price: 70000 },
    ]
  },
  {
    id: 'kilowatt',
    name: 'Кейс «Киловатт»',
    category: 'valve',
    price: 39,
    emoji: '⚡',
    items: [
      { name: 'XM1014 | Irezumi', rarity: 'blue', price: 12 },
      { name: 'UMP-45 | Motorized', rarity: 'blue', price: 15 },
      { name: 'Glock-18 | Block-18', rarity: 'purple', price: 55 },
      { name: 'M4A4 | Etch Lord', rarity: 'purple', price: 70 },
      { name: 'M4A1-S | Black Lotus', rarity: 'pink', price: 280 },
      { name: 'USP-S | Jawbreaker', rarity: 'pink', price: 320 },
      { name: 'AK-47 | Inheritance', rarity: 'red', price: 2100 },
      { name: 'AWP | Chrome Cannon', rarity: 'red', price: 1800 },
      { name: '★ Kukri Knife | Fade', rarity: 'gold', price: 9500 },
    ]
  },
  {
    id: 'prisma2',
    name: 'Призма 2',
    category: 'valve',
    price: 45,
    emoji: '🔮',
    items: [
      { name: 'AUG | Momentum', rarity: 'blue', price: 18 },
      { name: 'MP5-SD | Gauss', rarity: 'blue', price: 22 },
      { name: 'AK-47 | Uncharted', rarity: 'purple', price: 95 },
      { name: 'Desert Eagle | Light Rail', rarity: 'purple', price: 110 },
      { name: 'M4A1-S | Player Two', rarity: 'pink', price: 380 },
      { name: 'AWP | Atheris', rarity: 'red', price: 650 },
      { name: '★ Talon Knife | Doppler', rarity: 'gold', price: 22000 },
    ]
  },
  {
    id: 'bonus-amber',
    name: 'Янтарный (бонус)',
    category: 'bonus',
    price: 20,
    emoji: '🟠',
    items: [
      { name: 'Nova | Candy Apple', rarity: 'blue', price: 8 },
      { name: 'P250 | Metallic DDPAT', rarity: 'blue', price: 10 },
      { name: 'MP9 | Hot Rod', rarity: 'purple', price: 40 },
      { name: 'Glock-18 | Twilight Galaxy', rarity: 'pink', price: 180 },
      { name: 'AK-47 | Orbit Mk01', rarity: 'red', price: 420 },
      { name: '★ Shadow Daggers | Doppler', rarity: 'gold', price: 4500 },
    ]
  },
  {
    id: 'bonus-onyx',
    name: 'Ониксовый (бонус)',
    category: 'bonus',
    price: 50,
    emoji: '⚫',
    items: [
      { name: 'Tec-9 | Groundwater', rarity: 'blue', price: 12 },
      { name: 'MAC-10 | Palm', rarity: 'blue', price: 15 },
      { name: 'USP-S | Dark Water', rarity: 'purple', price: 70 },
      { name: 'M4A4 | Dark Water', rarity: 'pink', price: 250 },
      { name: 'AWP | Graphite', rarity: 'red', price: 980 },
      { name: '★ Bayonet | Night', rarity: 'gold', price: 11000 },
    ]
  },
];

// Targets for upgrade (higher value items available as upgrade goals)
const UPGRADE_TARGETS = [
  { name: 'AK-47 | Redline', rarity: 'pink', price: 780 },
  { name: 'AWP | Redline', rarity: 'red', price: 950 },
  { name: 'M4A1-S | Hot Rod', rarity: 'pink', price: 2100 },
  { name: 'AK-47 | Vulcan', rarity: 'red', price: 4500 },
  { name: 'AWP | Asiimov', rarity: 'red', price: 2100 },
  { name: '★ Gut Knife | Safari Mesh', rarity: 'gold', price: 3200 },
  { name: '★ Flip Knife | Urban Masked', rarity: 'gold', price: 4800 },
  { name: '★ Huntsman Knife | Safari Mesh', rarity: 'gold', price: 2800 },
  { name: '★ Shadow Daggers | Doppler', rarity: 'gold', price: 4500 },
  { name: '★ Bayonet | Night', rarity: 'gold', price: 11000 },
  { name: '★ Karambit | Blue Steel', rarity: 'gold', price: 18500 },
  { name: '★ Butterfly Knife | Fade', rarity: 'gold', price: 65000 },
  { name: 'AWP | Dragon Lore', rarity: 'red', price: 120000 },
  { name: '★ Butterfly Knife | Doppler', rarity: 'gold', price: 78000 },
  { name: 'M4A4 | Howl', rarity: 'red', price: 8900 },
];

// Precompute chances for each case
CASES.forEach(c => {
  const totalWeight = c.items.reduce((s, it) => s + (RARITY[it.rarity]?.weight || 1), 0);
  c.items.forEach(it => {
    const w = RARITY[it.rarity]?.weight || 1;
    it.chance = ((w / totalWeight) * 100).toFixed(2);
    it.icon = iconFor(it.name);
  });
});

UPGRADE_TARGETS.forEach(t => {
  t.icon = iconFor(t.name);
});
