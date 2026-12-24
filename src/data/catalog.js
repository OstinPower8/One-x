/**
 * Sable Press - Drop 04: Field Edition Catalog & Scroll Choreography Data
 * All 6 apparel/object photographs are bundled locally from /src/assets/images/.
 * Secondary hardware & woven patch plates are bundled from /src/assets/plates/.
 */

import heroTeeImg from '../assets/images/hero_field_tee_1798094639086.jpg';
import heavyHoodieImg from '../assets/images/apparel_heavy_hoodie_1798094639561.jpg';
import carbonOvershirtImg from '../assets/images/apparel_carbon_overshirt_1798094640966.jpg';
import crewSocksImg from '../assets/images/apparel_crew_socks_1798094641733.jpg';
import waxedToteImg from '../assets/images/object_waxed_tote_1798094643260.jpg';
import steelFlaskImg from '../assets/images/object_steel_flask_1798094640955.jpg';

import pinPlinthSvg from '../assets/plates/pin_plinth.svg';
import pinAngleSvg from '../assets/plates/pin_angle.svg';
import pinMacroSvg from '../assets/plates/pin_macro.svg';
import patchSheetSvg from '../assets/plates/patch_sheet.svg';
import patchCanvasSvg from '../assets/plates/patch_canvas.svg';
import patchLabelSvg from '../assets/plates/patch_label.svg';
import patchTwillSvg from '../assets/plates/patch_twill.svg';

const ASSET_MAP = {
  // 01 Boxy Heavyweight Hoodie
  '01_a_hoodie_full': heavyHoodieImg,
  '01_b_hoodie_torso': heavyHoodieImg,
  '01_c_hoodie_chest_macro': heavyHoodieImg,
  '01_d_hoodie_drape': heavyHoodieImg,

  // 02 Field Print Heavy Tee
  '02_a_tee_front': heroTeeImg,
  '02_b_tee_chest_macro': heroTeeImg,
  '02_c_tee_collar': heroTeeImg,

  // 03 Waxed Utility Tote
  '03_a_tote_curb': waxedToteImg,
  '03_b_tote_front': waxedToteImg,
  '03_c_tote_reverse': waxedToteImg,
  '03_d_tote_detail': waxedToteImg,

  // 04 Merino Rib Crew Socks
  '04_a_socks_full': crewSocksImg,
  '04_b_socks_stride': crewSocksImg,
  '04_c_socks_ankle': crewSocksImg,

  // 05 Enamel Studio Pin
  '05_a_pin_plinth': pinPlinthSvg,
  '05_b_pin_angle': pinAngleSvg,
  '05_c_pin_macro': pinMacroSvg,

  // 06 Washed Carbon Overshirt
  '06_a_overshirt_full': carbonOvershirtImg,
  '06_b_overshirt_upper': carbonOvershirtImg,
  '06_c_overshirt_pocket': carbonOvershirtImg,
  '06_d_overshirt_low': carbonOvershirtImg,

  // 07 Anodized Steel Flask
  '07_a_flask_pan': steelFlaskImg,
  '07_b_flask_rim': steelFlaskImg,
  '07_c_flask_monolith': steelFlaskImg,

  // 08 Archive Woven Patch Set
  '08_a_patches_sheet': patchSheetSvg,
  '08_b_patches_canvas': patchCanvasSvg,
  '08_c_patches_label': patchLabelSvg,
  '08_d_patches_twill': patchTwillSvg,
};

export function webPhoto(stem) {
  return ASSET_MAP[stem] || heroTeeImg;
}

export function hiResPhoto(stem) {
  return ASSET_MAP[stem] || heroTeeImg;
}

export const PRODUCTS = [
  {
    id: '01',
    category: 'Apparel',
    title: 'Boxy Heavyweight Hoodie',
    priceCents: 16800,
    priceFormatted: '$168.00',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    spec: '520 GSM Loopback Cotton Fleece. Ash Taupe. Vermilion Embroidered Diamond Mark.',
    specGrid: [
      { key: 'FABRIC', value: '520 GSM Loopback Fleece' },
      { key: 'TONE', value: 'Ash Taupe' },
      { key: 'CHEST', value: 'Vermilion Diamond Stitch' },
      { key: 'FIT', value: 'Dropped Boxy Silhouette' },
    ],
    outboundUrl: '#act-5',
    cardPrimaryShot: '01_a_hoodie_full',
    cardHoverShot: '01_c_hoodie_chest_macro',
    stageShots: [
      { stem: '01_a_hoodie_full', label: 'Full Silhouette', aspect: 3 / 4 },
      { stem: '01_b_hoodie_torso', label: 'Three-Quarter', aspect: 3 / 4 },
      { stem: '01_c_hoodie_chest_macro', label: 'Chest Mark', aspect: 3 / 4 },
      { stem: '01_d_hoodie_drape', label: 'Sleeve & Pocket', aspect: 3 / 4 },
    ],
  },
  {
    id: '02',
    category: 'Apparel',
    title: 'Field Print Heavy Tee',
    priceCents: 6800,
    priceFormatted: '$68.00',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    spec: '290 GSM Dry-Hand Cotton Jersey. Washed Bone. Vermilion Diamond & Collar Stamp.',
    specGrid: [
      { key: 'FABRIC', value: '290 GSM Dry Jersey' },
      { key: 'TONE', value: 'Washed Bone' },
      { key: 'FRONT', value: 'Vermilion Diamond Print' },
      { key: 'COLLAR', value: 'Heavy Ribbed Neckband' },
    ],
    outboundUrl: '#act-5',
    cardPrimaryShot: '02_a_tee_front',
    cardHoverShot: '02_b_tee_chest_macro',
    stageShots: [
      { stem: '02_a_tee_front', label: 'Front Fit', aspect: 3 / 4 },
      { stem: '02_b_tee_chest_macro', label: 'Chest Print', aspect: 3 / 4 },
      { stem: '02_c_tee_collar', label: 'Collar Detail', aspect: 3 / 4 },
    ],
  },
  {
    id: '03',
    category: 'Objects',
    title: 'Waxed Utility Tote',
    priceCents: 9400,
    priceFormatted: '$94.00',
    sizes: ['ONE SIZE'],
    defaultSize: 'ONE SIZE',
    spec: '18oz Dry-Waxed Cotton Duck Canvas. Unbleached Ecru. Matte Black Webbing & Red Tab.',
    specGrid: [
      { key: 'CANVAS', value: '18oz Dry-Waxed Duck' },
      { key: 'STRAPS', value: 'Heavy Black Webbing' },
      { key: 'DETAIL', value: 'Vermilion Corner Tab' },
      { key: 'BASE', value: 'Double-Layered Gusset' },
    ],
    outboundUrl: '#act-5',
    cardPrimaryShot: '03_b_tote_front',
    cardHoverShot: '03_d_tote_detail',
    stageShots: [
      { stem: '03_b_tote_front', label: 'Curb Study', aspect: 3 / 4 },
      { stem: '03_c_tote_reverse', label: 'Canvas Texture', aspect: 3 / 4 },
      { stem: '03_d_tote_detail', label: 'Woven Tab', aspect: 3 / 4 },
      { stem: '03_a_tote_curb', label: 'Full Carry', aspect: 3 / 4 },
    ],
  },
  {
    id: '04',
    category: 'Apparel',
    title: 'Merino Rib Crew Socks',
    priceCents: 2800,
    priceFormatted: '$28.00',
    sizes: ['S/M', 'L/XL'],
    defaultSize: 'L/XL',
    spec: 'Italian Merino Wool Blend Rib. Natural Chalk. Vermilion Ankle Stripe & Diamond.',
    specGrid: [
      { key: 'KNIT', value: 'Merino Ribbed Crew' },
      { key: 'TONE', value: 'Natural Chalk' },
      { key: 'DETAIL', value: 'Vermilion Bar & Mark' },
      { key: 'SOLE', value: 'Cushioned Terry Footbed' },
    ],
    outboundUrl: '#act-5',
    cardPrimaryShot: '04_a_socks_full',
    cardHoverShot: '04_c_socks_ankle',
    stageShots: [
      { stem: '04_a_socks_full', label: 'Street Study', aspect: 3 / 4 },
      { stem: '04_b_socks_stride', label: 'Pavement Profile', aspect: 3 / 4 },
      { stem: '04_c_socks_ankle', label: 'Ankle Stitch', aspect: 3 / 4 },
    ],
  },
  {
    id: '05',
    category: 'Objects',
    title: 'Enamel Studio Pin',
    priceCents: 1800,
    priceFormatted: '$18.00',
    sizes: ['ONE SIZE'],
    defaultSize: 'ONE SIZE',
    spec: 'Die-Struck Hard Enamel & Brushed Nickel Bevel. Kiln Vermilion. Butterfly Clutch.',
    specGrid: [
      { key: 'BODY', value: 'Die-Struck Hard Enamel' },
      { key: 'BEVEL', value: 'Brushed Nickel Alloy' },
      { key: 'SCALE', value: '32mm × 24mm' },
      { key: 'CLUTCH', value: 'Rear Butterfly Pin' },
    ],
    outboundUrl: '#act-5',
    cardPrimaryShot: '05_a_pin_plinth',
    cardHoverShot: '05_c_pin_macro',
    stageShots: [
      { stem: '05_a_pin_plinth', label: 'Front Face', aspect: 4 / 5 },
      { stem: '05_b_pin_angle', label: 'Technical Profile', aspect: 4 / 5 },
      { stem: '05_c_pin_macro', label: 'Enamel Macro', aspect: 4 / 5 },
    ],
  },
  {
    id: '06',
    category: 'Apparel',
    title: 'Washed Carbon Overshirt',
    priceCents: 14500,
    priceFormatted: '$145.00',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    spec: '11oz Garment-Dyed Cotton Twill. Washed Carbon. Matte Snaps & Crimson Bar-Tacks.',
    specGrid: [
      { key: 'SHELL', value: '11oz Dyed Cotton Twill' },
      { key: 'TONE', value: 'Washed Carbon' },
      { key: 'HARDWARE', value: 'Matte Alloy Snaps' },
      { key: 'STITCH', value: 'Crimson Bar-Tacks' },
    ],
    outboundUrl: '#act-5',
    cardPrimaryShot: '06_a_overshirt_full',
    cardHoverShot: '06_c_overshirt_pocket',
    stageShots: [
      { stem: '06_a_overshirt_full', label: 'Full Silhouette', aspect: 3 / 4 },
      { stem: '06_b_overshirt_upper', label: 'Collar & Snaps', aspect: 3 / 4 },
      { stem: '06_c_overshirt_pocket', label: 'Pocket Bar-Tack', aspect: 3 / 4 },
      { stem: '06_d_overshirt_low', label: 'Hem Study', aspect: 3 / 4 },
    ],
  },
  {
    id: '07',
    category: 'Objects',
    title: 'Anodized Steel Flask',
    priceCents: 4800,
    priceFormatted: '$48.00',
    sizes: ['500 ML'],
    defaultSize: '500 ML',
    spec: 'Double-Wall Vacuum Stainless Steel. Matte Obsidian Coat & Vermilion Cap Ring.',
    specGrid: [
      { key: 'BODY', value: 'Vacuum Stainless Steel' },
      { key: 'FINISH', value: 'Matte Obsidian Powder' },
      { key: 'RING', value: 'Brushed Vermilion Alloy' },
      { key: 'VOLUME', value: '500 ML Insulated' },
    ],
    outboundUrl: '#act-5',
    cardPrimaryShot: '07_c_flask_monolith',
    cardHoverShot: '07_b_flask_rim',
    stageShots: [
      { stem: '07_c_flask_monolith', label: 'Basalt Plinth', aspect: 3 / 4 },
      { stem: '07_b_flask_rim', label: 'Cap Collar', aspect: 3 / 4 },
      { stem: '07_a_flask_pan', label: 'Studio Profile', aspect: 3 / 4 },
    ],
  },
  {
    id: '08',
    category: 'Objects',
    title: 'Archive Woven Patch Set',
    priceCents: 2200,
    priceFormatted: '$22.00',
    sizes: ['6 PATCHES'],
    defaultSize: '6 PATCHES',
    spec: 'High-Density Twill Weave with Merrowed Overlock Borders. Iron-On or Sew Backing.',
    specGrid: [
      { key: 'MATERIAL', value: 'Woven Cotton Twill' },
      { key: 'EDGE', value: 'Merrowed Overlock' },
      { key: 'COUNT', value: '6 Numbered Marks' },
      { key: 'MOUNT', value: 'Heat-Seal or Sew-On' },
    ],
    outboundUrl: '#act-5',
    cardPrimaryShot: '08_a_patches_sheet',
    cardHoverShot: '08_b_patches_canvas',
    stageShots: [
      { stem: '08_a_patches_sheet', label: 'Full Sheet', aspect: 4 / 5 },
      { stem: '08_b_patches_canvas', label: 'Waxed Canvas', aspect: 4 / 5 },
      { stem: '08_c_patches_label', label: 'Backing Card', aspect: 4 / 5 },
      { stem: '08_d_patches_twill', label: 'Overlock Macro', aspect: 4 / 5 },
    ],
  },
];

export const PRODUCTS_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

// Row 1 = 4 Apparel pieces, Row 2 = 4 Objects
export const CATALOG_DISPLAY_ORDER = ['02', '01', '06', '04', '03', '07', '05', '08'];

// 1. Hero Showcase (02 Field Print Heavy Tee): Night flash sequence emerging from Diamond Aperture
export const ACT1_HERO_PRODUCT_ID = '02';
export const ACT1_HERO_FRAMES = [
  {
    stem: '02_a_tee_front',
    aspect: 3 / 4,
    focalX: 0.50,
    focalY: 0.36,
  },
  {
    stem: '02_b_tee_chest_macro',
    aspect: 3 / 4,
    focalX: 0.49,
    focalY: 0.56,
  },
  {
    stem: '02_c_tee_collar',
    aspect: 3 / 4,
    focalX: 0.58,
    focalY: 0.42,
  },
];

// 2. Hoodie Showcase (01): Vermilion 62/38 Architectural Shutter Monolith
export const SWEATSHIRT_SHOWCASE = {
  productId: '01',
  anchorStem: '01_a_hoodie_full',
  shutterStems: [
    '01_b_hoodie_torso',
    '01_c_hoodie_chest_macro',
    '01_d_hoodie_drape',
  ],
  shutterCrops: [
    { position: '50% 28%', scale: 1.04 },
    { position: '50% 34%', scale: 1.72 },
    { position: '50% 56%', scale: 1.38 },
  ],
};

// 3. Overshirt Showcase (06): 4-Blade Kinetic Architectural Accordion + Vermilion Spotlight
export const BLACK_TEE_FRAMES = [
  { stem: '06_a_overshirt_full', objectPosition: '50% 22%', baseScale: 1.0 },
  { stem: '06_b_overshirt_upper', objectPosition: '50% 26%', baseScale: 1.24 },
  { stem: '06_c_overshirt_pocket', objectPosition: '60% 44%', baseScale: 1.56 },
  { stem: '06_d_overshirt_low', objectPosition: '48% 68%', baseScale: 1.28 },
];

// 4. Merino Socks Showcase (04): Slate Stepped Diagonal Triptych
export const SOCKS_TRIPTYCH = [
  { stem: '04_a_socks_full', alt: 'Merino Rib Crew Socks street profile', objectPosition: '50% 48%', scale: 1.0 },
  { stem: '04_b_socks_stride', alt: 'Merino Rib Crew Socks pavement stance', objectPosition: '46% 72%', scale: 1.22 },
  { stem: '04_c_socks_ankle', alt: 'Merino Rib Crew Socks vermilion ankle stitch', objectPosition: '36% 36%', scale: 1.62 },
];

// 5. Waxed Tote Showcase (03): 180-Deg Y-Axis Dual-Sided Canvas Flip
export const TOTE_SHOWCASE = {
  productId: '03',
  frontStem: '03_b_tote_front',
  backStem: '03_c_tote_reverse',
  flankLeftStem: '03_a_tote_curb',
  flankRightStem: '03_d_tote_detail',
};

// 6. Anodized Flask Showcase (07): High-Velocity Camera-Pan Arrest
export const BOTTLE_FRAMES = [
  { stem: '07_a_flask_pan', alt: 'Anodized Steel Flask studio profile', objectPosition: '50% 42%', scale: 1.18 },
  { stem: '07_b_flask_rim', alt: 'Anodized Steel Flask brushed vermilion cap ring', objectPosition: '50% 26%', scale: 1.68 },
  { stem: '07_c_flask_monolith', alt: 'Anodized Steel Flask resting on black basalt', objectPosition: '50% 50%', scale: 1.0 },
];

// 7. Enamel Studio Pin Showcase (05): Vermilion Continuous Focal Macro Zoom
export const PIN_ZOOM_STAGES = [
  { stem: '05_a_pin_plinth', originX: '50%', originY: '49%' },
  { stem: '05_b_pin_angle', originX: '50%', originY: '36%' },
  { stem: '05_c_pin_macro', originX: '50%', originY: '50%' },
];

// 8. Woven Patch Set Showcase (08): Horizontal 4-Surface Rail
export const STICKER_SURFACES = [
  { stem: '08_a_patches_sheet', alt: 'Archive Woven Patch Set full sheet' },
  { stem: '08_b_patches_canvas', alt: 'Archive Woven Patch Set on waxed canvas' },
  { stem: '08_c_patches_label', alt: 'Archive Woven Patch Set vermilion backing card' },
  { stem: '08_d_patches_twill', alt: 'Archive Woven Patch Set merrowed edge macro' },
];

// Curated 4-Piece Complete Set (Asymmetric Editorial Spread)
export const ACT4_SPREAD_ITEMS = [
  {
    marker: '(a)',
    productId: '01',
    shortName: 'Boxy Heavyweight Hoodie',
    priceFormatted: '$168.00',
    priceCents: 16800,
    primaryStem: '01_a_hoodie_full',
    hoverStem: '01_c_hoodie_chest_macro',
    aspect: '3 / 4',
    parallaxY: -28,
    slotClass: 'spread-frame-a',
  },
  {
    marker: '(b)',
    productId: '03',
    shortName: 'Waxed Utility Tote',
    priceFormatted: '$94.00',
    priceCents: 9400,
    primaryStem: '03_b_tote_front',
    hoverStem: '03_d_tote_detail',
    aspect: '4 / 5',
    parallaxY: 22,
    slotClass: 'spread-frame-b',
  },
  {
    marker: '(c)',
    productId: '08',
    shortName: 'Archive Woven Patch Set',
    priceFormatted: '$22.00',
    priceCents: 2200,
    primaryStem: '08_a_patches_sheet',
    hoverStem: '08_b_patches_canvas',
    aspect: '4 / 5',
    parallaxY: -18,
    slotClass: 'spread-frame-c',
  },
  {
    marker: '(d)',
    productId: '05',
    shortName: 'Enamel Studio Pin',
    priceFormatted: '$18.00',
    priceCents: 1800,
    primaryStem: '05_a_pin_plinth',
    hoverStem: '05_c_pin_macro',
    aspect: '1 / 1',
    parallaxY: 16,
    slotClass: 'spread-frame-d',
  },
];

// Item sum: $168 + $94 + $22 + $18 = $302.00 -> bundle price $275.00
export const ACT4_SET_RAW_TOTAL_CENTS = ACT4_SPREAD_ITEMS.reduce(
  (sum, item) => sum + item.priceCents,
  0
);
export const ACT4_SET_TOTAL_CENTS = 27500;
export const ACT4_SET_TOTAL_FORMATTED = `$${(ACT4_SET_TOTAL_CENTS / 100).toFixed(2)}`;
export const OFFICIAL_BRAND_STORE_URL = '#act-5';
