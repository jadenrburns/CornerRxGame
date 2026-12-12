/* ---------- Pharmacy shop: items the player can buy with cash (see the Shop tab on the Character screen) ----------
   Each list is plain data. Ids are saved in S.store, so never rename an id once it has shipped. */
/* wall paint: [id, name, back wall colour, side wall colour, price]; the first entry is the free default */
const SHOP_WALLS = [
  ['w0', 'Seafoam', '#A5D6D0', '#8FC9C3', 0],
  ['w1', 'Butter yellow', '#F3E3A0', '#E4D088', 150],
  ['w2', 'Blush pink', '#F1C4D2', '#E3AEC0', 150],
  ['w3', 'Sky blue', '#B5D5F2', '#9DC2E6', 200],
  ['w4', 'Lavender', '#CFC4F0', '#BBAEE3', 200],
  ['w5', 'Sage green', '#B7D3A6', '#A2C28F', 250],
  ['w6', 'Terracotta', '#E5A98D', '#D4937A', 300],
  ['w7', 'Midnight navy', '#46587E', '#3A4A6C', 400],
  ['w8', 'Charcoal', '#5A6168', '#4A5057', 400]
];
/* floor tiles: [id, name, tile A, tile B, price] */
const SHOP_FLOORS = [
  ['f0', 'Classic white', '#E4F1F0', '#D2E7E5', 0],
  ['f1', 'Warm wood', '#D8B58A', '#C9A175', 200],
  ['f2', 'Pink tile', '#F8DCE5', '#F1C6D4', 200],
  ['f3', 'Mint tile', '#CFEFDF', '#B8E3CE', 250],
  ['f4', 'Slate grey', '#9AA5AE', '#8995A0', 300],
  ['f5', 'Black and white', '#F4F4F4', '#2B2F36', 450],
  ['f6', 'Navy tile', '#41567A', '#374A6A', 450]
];
/* technician uniforms: [id, name, shirt, pants, hat, buff, price, blurb]. buff = { tech: x } adds x to tech tip income, { pay: x } adds x to every answer payout.
   Only one uniform is worn at a time, by every technician. The buff works once you have hired at least one technician. */
const SHOP_UNI = [
  ['u1', 'Mint scrubs', '#BFEBDD', '#2E7D6B', '', { tech: 0.05 }, 400, 'Cool and calm. Techs earn a little more.'],
  ['u2', 'Navy scrubs', '#3C5A8F', '#1F2F4F', '', { tech: 0.08 }, 900, 'Sharp and professional.'],
  ['u3', 'Crisp lab coats', '#FFFFFF', '#27384F', '', { pay: 0.02 }, 1500, 'Customers trust a pressed coat.'],
  ['u4', 'Chef whites', '#FFFFFF', '#2B2B33', 'chef', { pay: 0.04 }, 2200, 'Cooking up prescriptions, hat and all.'],
  ['u5', 'Space suits', '#E8EEF7', '#7B8BA8', '', { tech: 0.06, pay: 0.03 }, 3500, 'Goggles on. Mission control energy.'],
  ['u6', 'Gold executive', '#F2C94C', '#3B2F12', 'tophat', { tech: 0.10, pay: 0.05 }, 6000, 'Top hats for the top team.']
];
/* decorations: [id, name, price, blurb, emoji] */
const SHOP_DECOR = [
  ['rug', 'Welcome rug', 150, 'A plush rug leading to the counseling room.', '🟫'],
  ['bell', 'Service bell', 120, 'Ding! On the counter.', '🔔'],
  ['cactus', 'Desk cactus', 150, 'Low maintenance, high attitude.', '🌵'],
  ['lava', 'Lava lamp', 250, 'Glows on the counter.', '🪔'],
  ['fish', 'Fish tank', 450, 'Soothing for waiting patients.', '🐠'],
  ['cooler', 'Water cooler', 500, 'Hydration station by the counter.', '🚰'],
  ['photo', 'Framed photo', 220, 'A sunny landscape for the side wall.', '🖼️'],
  ['poster', 'Health poster', 260, 'Ask your pharmacist. Goes on the side wall.', '📋'],
  ['clock', 'Wall clock', 320, 'Keeps real time. Goes on the side wall.', '🕒'],
  ['vend', 'Vending machine', 900, 'Snacks by the counter.', '🥤'],
  ['radio', 'Tape radio', 350, 'A little cassette radio for the counter. Plays lofi tapes. Tap it to switch tape.', '📻'],
  // pack models (props.js / propdata.js), placed by SHOP_PROP below
  ['fernpot', 'Potted fern', 300, 'A big leafy fern in a clay pot. Goes on the floor.', '🪴'],
  ['flowerpot', 'Flower pot', 260, 'Little orange flowers in a wide pot.', '🌼'],
  ['stock', 'Stock boxes', 200, 'A stack of delivery boxes. Looks busy.', '📦'],
  ['rack', 'Supply rack', 450, 'A metal shelving rack for the side wall.', '🗄️'],
  ['medkit', 'First aid kit', 180, 'A red first aid case for the counter.', '🧰'],
  ['flask', 'Apothecary flask', 220, 'An old-school tonic bottle with a cork. Counter.', '🧪'],
  ['teddy', 'Teddy bear', 240, 'A soft bear with a red bow for the counter.', '🧸'],
  ['roses', 'Roses in a vase', 280, 'Three red roses on the counter.', '🌹'],
  ['choco', 'Box of chocolates', 160, 'A heart-shaped box. Counter.', '🍫'],
  ['lights', 'String lights', 320, 'Colorful bulbs that glow. Goes on the side wall.', '💡'],
  ['gnwiz', 'Wizard gnome', 400, 'A garden gnome in a starry wizard hat.', '🧙'],
  ['gntheo', 'Tinfoil gnome', 400, 'Wears a colander hat. Knows things.', '👽'],
  ['gndwarf', 'Dwarf gnome', 400, 'A gnome in a golden helmet with braids.', '⛏️'],
  ['gnbeach', 'Beach gnome', 400, 'Sun hat, shades and flip flops.', '🏖️']
];
/* how the pack-model decorations are built and placed: prop parts (prop id, height in m, offset [x, y, z]), mode (floor, counter, wall),
   default position [x, y, z], rotation y, and a floor obstacle half size [hx, hz] so patients walk around it. Never rename a shipped id. */
const SHOP_PROP = {
  fernpot: { parts: [['pot_03', 0.62], ['fern_01', 0.95, [0, 0.5, 0]]], mode: 'floor', pos: [8.9, 0, -3.5], ob: [0.4, 0.4] },
  flowerpot: { parts: [['pot_05', 0.42], ['flowers_03', 0.5, [0, 0.28, 0]]], mode: 'floor', pos: [-5.6, 0, 6.2], ob: [0.4, 0.4] },
  stock: { parts: [['cardboard_box_preset_01', 1.05]], mode: 'floor', pos: [8.6, 0, -0.8], ry: -0.3, ob: [0.55, 0.55] },
  rack: { parts: [['shelf_03', 2.3]], mode: 'floor', pos: [-7.4, 0, -6.6], ob: [1.0, 0.35] },
  medkit: { parts: [['medkit_01', 0.22]], mode: 'counter', pos: [-4.4, 1.26, 0.5], ry: 0.2 },
  flask: { parts: [['potion_01', 0.4]], mode: 'counter', pos: [-5.6, 1.26, 0.55] },
  teddy: { parts: [['teddy_01', 0.5]], mode: 'counter', pos: [2.2, 1.26, 0.55], ry: -0.3 },
  roses: { parts: [['pot_02', 0.34], ['rose_bunch_01', 0.5, [0, 0.22, 0]]], mode: 'counter', pos: [-2.3, 1.26, 0.55] },
  choco: { parts: [['chocolatebox_01', 0.08]], mode: 'counter', pos: [1.6, 1.26, 0.6], ry: 0.3 },
  lights: { parts: [['wall_lights_string_01', 0.35]], mode: 'wall', pos: [-9.55, 4.9, -2.2] },
  gnwiz: { parts: [['gnome_wizard_01', 0.95]], mode: 'floor', pos: [9.1, 0, 5.5], ry: -2.2, ob: [0.35, 0.35] },
  gntheo: { parts: [['gnome_theorist_01', 0.85]], mode: 'floor', pos: [5.0, 0, 0.5], ry: -0.6, ob: [0.3, 0.3] },
  gndwarf: { parts: [['gnome_dwarf_01', 0.8]], mode: 'floor', pos: [5.6, 0, 6.2], ry: Math.PI, ob: [0.3, 0.3] },
  gnbeach: { parts: [['gnome_beach_01', 0.85]], mode: 'floor', pos: [-7.6, 0, 6.2], ry: Math.PI, ob: [0.3, 0.3] }
};
/* radio tapes: [id, name, price, blurb]. The music for each lives in ext.js (MUS_TAPES). Tape t1 comes with the radio. Never rename a shipped id. */
const SHOP_TAPES = [
  ['t1', 'Rainy Window', 0, 'Soft keys and a slow beat. Comes with the radio.'],
  ['t2', 'Night Shift', 250, 'Minor chords with a rolling arpeggio. For the late hours.'],
  ['t3', 'Corner Cafe', 400, 'Jazzy chords with swing and little piano stabs.'],
  ['t4', 'Warm Light', 500, 'A hummed vocal melody over warm, slow chords.'],
  ['t5', 'Sunday Morning', 650, 'Bright and easy, a bit faster.'],
  ['t6', 'Midnight Study', 0, 'Slow and dreamy. Quest reward.', 1],
  ['t7', 'Golden Hour', 0, 'Warm, bright and a little quicker. Quest reward.', 1]
];
/* extra pharmacist hairstyles: [id, name, style number in world.js, price] */
const SHOP_HAIR = [
  ['hmo', 'Mohawk', 9, 250],
  ['haf', 'Afro', 10, 300],
  ['hpo', 'Ponytail', 11, 250],
  ['hpm', 'Pompadour', 12, 400],
  ['hsb', 'Space buns', 13, 400]
];
/* cyborg parts for the pharmacist: [slot, id, name, emoji, price]. They live in the "Cyborg" row of the Character screen. */
const SHOP_CYBER = [
  ['cyber', 'cyeye', 'Cyber eye', '🤖', 700],
  ['cyber', 'cyant', 'Antenna', '📡', 600],
  ['cyber', 'cyarm', 'Mech arm', '🦾', 1200],
  ['cyber', 'cyjet', 'Jetpack', '🚀', 1500],
  ['cyber', 'cykit', 'Full cyborg kit', '🦿', 3000]
];
