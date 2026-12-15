// The ten difference slots every scene hides, in scene coordinates (560x470).
// Each scene painter honours the same slots with its own props, so a marker
// always lands on the thing that changed: a recoloured sun, a missing cloud,
// a sign whose word changed, and so on. Later scenes shrink the click radius
// and make the colour swaps closer, which is where the difficulty comes from.
export const SLOTS = [
  { id: 'sky-orb',    x: 486, y: 62,  r: 40, label: 'the sky orb changed colour' },
  { id: 'cloud',      x: 118, y: 58,  r: 42, label: 'a cloud vanished' },
  { id: 'sign',       x: 280, y: 118, r: 52, label: 'the sign says something else' },
  { id: 'windows',    x: 84,  y: 216, r: 44, label: 'the lit windows changed' },
  { id: 'tree-fruit', x: 478, y: 238, r: 44, label: 'the fruit count changed' },
  { id: 'hat',        x: 176, y: 332, r: 40, label: 'a hat changed colour' },
  { id: 'crate',      x: 386, y: 392, r: 44, label: 'a crate went missing' },
  { id: 'bunting',    x: 322, y: 164, r: 42, label: 'one flag changed colour' },
  { id: 'bird',       x: 420, y: 104, r: 38, label: 'an extra bird appeared' },
  { id: 'flowers',    x: 238, y: 436, r: 46, label: 'the flower row changed' },
];

export const SCENES = [
  {
    name: 'Harbor Morning', place: 'Pier 9', signA: 'FRESH FISH', signB: 'FRESH F1SH',
    time: 150, hints: 3, radiusScale: 1.0,
    sky: ['#8fd3f4', '#dff4ff'], ground: '#2e7fa8', groundBand: '#256b8f',
    far: '#5b8fb9', near: '#f2e3c6', roof: '#c65b4e', accent: '#e8a13a', accentB: '#3a9e8f',
    orbA: '#ffd94d', orbB: '#ff9d4d', flagA: '#e2543e', flagB: '#3e7fe2', hatA: '#e2543e', hatB: '#7b4fd0',
    center: 'boat', tree: 'palm', person: '#2b5ea7', crate: '#b07a3f', flower: '#ff7fa5', flowerB: '#ffd94d',
    blurb: 'Gulls, crates and one very suspicious fish sign.',
  },
  {
    name: 'Bakery Window', place: 'Crumb Lane', signA: 'WARM BUNS', signB: 'WARM BUN5',
    time: 140, hints: 3, radiusScale: 0.94,
    sky: ['#ffd9a0', '#fff1d6'], ground: '#c98d5f', groundBand: '#b57a4e',
    far: '#d9a06b', near: '#fff3e0', roof: '#a84a3a', accent: '#d97b36', accentB: '#8a5a2b',
    orbA: '#ffb347', orbB: '#ff8a5c', flagA: '#d97b36', flagB: '#5f9e4d', hatA: '#fff3e0', hatB: '#d97b36',
    center: 'bakery', tree: 'round', person: '#a84a3a', crate: '#8a5a2b', flower: '#e2543e', flowerB: '#f2b8c6',
    blurb: 'Croissants in the window, clues on the awning.',
  },
  {
    name: 'Night Market', place: 'Lantern Row', signA: 'NOODLES', signB: 'NOODLEZ',
    time: 130, hints: 3, radiusScale: 0.88,
    sky: ['#1d2a52', '#3a2a5e'], ground: '#3d3157', groundBand: '#322847',
    far: '#2c3a6b', near: '#5e4470', roof: '#8e3b5e', accent: '#ffb347', accentB: '#ff5c7a',
    orbA: '#f4f1de', orbB: '#ffd9a0', flagA: '#ff5c7a', flagB: '#ffb347', hatA: '#ffb347', hatB: '#4dd0c4',
    center: 'stall', tree: 'lantern', person: '#4dd0c4', crate: '#7a4a2b', flower: '#ff5c7a', flowerB: '#b388ff',
    blurb: 'Lanterns everywhere — perfect cover for a swap.',
  },
  {
    name: 'The Greenhouse', place: 'Glasshouse 4', signA: 'FERNS', signB: 'F3RNS',
    time: 120, hints: 2, radiusScale: 0.82,
    sky: ['#b8e6c9', '#eafaf0'], ground: '#5f9e4d', groundBand: '#4d8a3e',
    far: '#7fbf8f', near: '#e8f5e0', roof: '#3e7a5e', accent: '#e2543e', accentB: '#f2c14e',
    orbA: '#fff3b0', orbB: '#ffd94d', flagA: '#5f9e4d', flagB: '#e2543e', hatA: '#f2c14e', hatB: '#5f9e4d',
    center: 'dome', tree: 'tall', person: '#3e7a5e', crate: '#a8763e', flower: '#ff7fa5', flowerB: '#ffffff',
    blurb: 'Sixty leaves, ten lies. Mind the watering cans.',
  },
  {
    name: 'Train Platform', place: 'Platform 2', signA: 'DEPARTURES', signB: 'DEPARTURE5',
    time: 110, hints: 2, radiusScale: 0.76,
    sky: ['#a8c8e8', '#e8f0fa'], ground: '#7a7f8a', groundBand: '#666b76',
    far: '#6b7f9e', near: '#e8e0d0', roof: '#4a5a7a', accent: '#c63a3a', accentB: '#2b5ea7',
    orbA: '#ffd94d', orbB: '#f2c14e', flagA: '#2b5ea7', flagB: '#c63a3a', hatA: '#2b5ea7', hatB: '#333a45',
    center: 'train', tree: 'round', person: '#333a45', crate: '#8a6a45', flower: '#f2c14e', flowerB: '#e2543e',
    blurb: 'The 9:15 to Elsewhere waits for no detective.',
  },
  {
    name: 'Snowy Village', place: 'Frost Hollow', signA: 'HOT COCOA', signB: 'HOT COCO4',
    time: 100, hints: 2, radiusScale: 0.7,
    sky: ['#7fa8d9', '#dcecfb'], ground: '#eef4fb', groundBand: '#dbe7f5',
    far: '#9db8d9', near: '#f7e8d0', roof: '#8e4a3a', accent: '#c63a3a', accentB: '#2e7a5e',
    orbA: '#fff3b0', orbB: '#ffe08a', flagA: '#c63a3a', flagB: '#2e7a5e', hatA: '#c63a3a', hatB: '#2b5ea7',
    center: 'houses', tree: 'pine', person: '#8e4a3a', crate: '#7a5a3a', flower: '#c63a3a', flowerB: '#7fb8e8',
    blurb: 'Every rooftop white, every footprint a clue.',
  },
];

export const TOTAL_DIFFERENCES = SCENES.length * SLOTS.length;
