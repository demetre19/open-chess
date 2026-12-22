// Generates the bot portraits in src/assets/bots/: one SVG per bot and mood.
// People use DiceBear's Open Peeps (Pablo Stanley, CC0 1.0). Stockfish's portrait is
// a photo instead (resources/stockfish-cod.jpg, NOAA, public domain), cropped into
// src/assets/bots/stockfish-*.webp by hand. See README.
// Run with `npm run data:avatars` after changing a look.
import { createAvatar } from '@dicebear/core'
import * as openPeeps from '@dicebear/open-peeps'
import { mkdirSync, writeFileSync } from 'node:fs'

const SKIN = { light: 'ffdbb4', fair: 'edb98a', tan: 'd08b5b', brown: 'ae5d29', dark: '694d3d' }

/** Each bot's look; `face` is their resting expression. */
const LOOKS = {
  pip: { skin: SKIN.light, head: 'short5', hair: 'a55728', clothes: 'f97316', face: 'cute' },
  lola: { skin: SKIN.fair, head: 'longCurly', hair: 'c93305', clothes: 'ec4899', face: 'cheeky' },
  teo: { skin: SKIN.tan, head: 'short2', hair: '4a312c', clothes: '3b82f6', face: 'smile' },
  marga: { skin: SKIN.light, head: 'grayBun', hair: 'e8e1e1', clothes: '22a05a', face: 'calm', accessory: 'glasses2' },
  ivan: { skin: SKIN.fair, head: 'mohawk', hair: '2c1b18', clothes: 'dc2626', face: 'driven' },
  noa: { skin: SKIN.brown, head: 'bangs', hair: '2c1b18', clothes: 'eab308', face: 'explaining', accessory: 'glasses' },
  rafa: { skin: SKIN.tan, head: 'short3', hair: '724133', clothes: '64748b', face: 'serious', facialHair: 'goatee1' },
  kira: { skin: SKIN.light, head: 'long', hair: '2c1b18', clothes: '1f2937', face: 'calm' },
  oscar: { skin: SKIN.fair, head: 'pomp', hair: '724133', clothes: '1d4ed8', face: 'suspicious', facialHair: 'moustache2' },
  vera: { skin: SKIN.dark, head: 'bun2', hair: '2c1b18', clothes: '7c3aed', face: 'solemn' },
  boris: { skin: SKIN.light, head: 'grayShort', hair: 'e8e1e1', clothes: '57534e', face: 'old', facialHair: 'full3' },
  elena: { skin: SKIN.light, head: 'mediumStraight', hair: '724133', clothes: '111827', face: 'serious', accessory: 'glasses4' },
}


/** The celebrity clones' looks, tuned per player against their Wikipedia portrait: hair,
 *  skin, glasses, beard and resting face after the photo. Open Peeps' medium and long hair
 *  reads female, so men wear the short male cuts — likeness comes from colour, glasses and beard.
 *  Cartoon portraits, not likenesses — Open Peeps is CC0. */
const CELEB_LOOKS = {
  carlsen: { skin: SKIN.light, head: 'short4', hair: '9a7b4f', clothes: '1f2937', face: 'calm', facialHair: 'chin' },
  nakamura: { skin: SKIN.fair, head: 'short4', hair: '1c1310', clothes: '7c2d12', face: 'cheeky', facialHair: 'full' },
  caruana: { skin: SKIN.light, head: 'short4', hair: '2c1b18', clothes: '1e3a5f', face: 'serious', accessory: 'glasses3' },
  firouzja: { skin: SKIN.fair, head: 'short3', hair: '1c1310', clothes: '111827', face: 'driven', accessory: 'glasses3' },
  gukesh: { skin: SKIN.brown, head: 'short2', hair: '1c1310', clothes: '7f1d1d', face: 'calm' },
  pragg: { skin: SKIN.brown, head: 'short2', hair: '1c1310', clothes: '0f766e', face: 'smile', accessory: 'glasses3' },
  nepo: { skin: SKIN.light, head: 'short2', hair: '2c1b18', clothes: '374151', face: 'driven', facialHair: 'goatee2' },
  ding: { skin: SKIN.fair, head: 'short1', hair: '1c1310', clothes: '1f2937', face: 'smile' },
  sindarov: { skin: SKIN.fair, head: 'short2', hair: '1c1310', clothes: '1d4ed8', face: 'smile' },
  giri: { skin: SKIN.tan, head: 'short3', hair: '1c1310', clothes: '4b5563', face: 'cheeky', accessory: 'glasses3' },
  so: { skin: SKIN.tan, head: 'short1', hair: '1c1310', clothes: '1e3a5f', face: 'calm', accessory: 'glasses2' },
  aronian: { skin: SKIN.tan, head: 'short4', hair: '2c1b18', clothes: '7c3aed', face: 'smileBig', accessory: 'glasses2' },
  erigaisi: { skin: SKIN.brown, head: 'short2', hair: '1c1310', clothes: '111827', face: 'smile' },
  kasparov: { skin: SKIN.fair, head: 'short1', hair: 'cfccc7', clothes: '111827', face: 'driven' },
  karpov: { skin: SKIN.light, head: 'grayShort', hair: 'c9c2bb', clothes: '334155', face: 'serious' },
  fischer: { skin: SKIN.fair, head: 'short1', hair: '724133', clothes: '1f2937', face: 'smile' },
  tal: { skin: SKIN.fair, head: 'short2', hair: '1c1310', clothes: '450a0a', face: 'cheeky' },
  capablanca: { skin: SKIN.tan, head: 'pomp', hair: '1c1310', clothes: '1c1917', face: 'calm' },
  alekhine: { skin: SKIN.fair, head: 'pomp', hair: '6b4f35', clothes: '292524', face: 'suspicious' },
  anand: { skin: SKIN.dark, head: 'short2', hair: '1c1310', clothes: '78350f', face: 'smile', facialHair: 'moustache1' },
  kramnik: { skin: SKIN.light, head: 'short2', hair: 'b58143', clothes: '1f2937', face: 'serious', accessory: 'glasses2' },
  polgar: { skin: SKIN.light, head: 'mediumStraight', hair: '8a5a2b', clothes: '9f1239', face: 'smile' },
  morphy: { skin: SKIN.light, head: 'short4', hair: '2c1b18', clothes: '292524', face: 'cute' },
  erdogmus: { skin: SKIN.light, head: 'short2', hair: '2c1b18', clothes: '0e7490', face: 'smile', accessory: 'glasses3' },
  gurel: { skin: SKIN.light, head: 'short4', hair: '1c1310', clothes: '166534', face: 'driven' },
}

const MOODS = {
  neutral: (l) => l.face,
  happy: () => 'smileLOL',
  sad: () => 'solemn',
}

const out = 'src/assets/bots'
mkdirSync(out, { recursive: true })

for (const [id, l] of Object.entries({ ...LOOKS, ...CELEB_LOOKS })) {
  for (const [mood, face] of Object.entries(MOODS)) {
    const svg = createAvatar(openPeeps, {
      seed: id,
      skinColor: [l.skin],
      head: [l.head],
      headContrastColor: [l.hair],
      clothingColor: [l.clothes],
      face: [face(l)],
      facialHair: l.facialHair ? [l.facialHair] : undefined,
      facialHairProbability: l.facialHair ? 100 : 0,
      accessories: l.accessory ? [l.accessory] : undefined,
      accessoriesProbability: l.accessory ? 100 : 0,
      maskProbability: 0,
      // a little smaller and lower, so the shoulders sit on the tile's bottom edge
      scale: 90,
      translateY: 4,
    }).toString()
    writeFileSync(`${out}/${id}-${mood}.svg`, svg)
  }
}

// League rivals: generated players, so DiceBear picks the look from the seed; only the
// expression is fixed per mood. league.ts picks one by RIVAL_PORTRAITS.
const RIVAL_FACES = ['calm', 'smile', 'serious', 'cheeky', 'driven', 'suspicious', 'explaining', 'calm', 'smile', 'serious', 'cheeky', 'driven']
const SKINS = Object.values(SKIN)
RIVAL_FACES.forEach((face, i) => {
  for (const [mood, f] of Object.entries({ neutral: face, happy: 'smileLOL', sad: 'solemn' })) {
    const svg = createAvatar(openPeeps, {
      seed: `rival-${i}`,
      skinColor: [SKINS[i % SKINS.length]],
      face: [f],
      maskProbability: 0,
      scale: 90,
      translateY: 4,
    }).toString()
    writeFileSync(`${out}/rival-${i}-${mood}.svg`, svg)
  }
})

console.log('avatars written to', out)
