export interface ServicePackage {
  id: string;
  name: string;
  price: number;
  priceFormatted: string;
  optionLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'air-duct-cleaning',
    name: 'Air Duct Cleaning',
    price: 249,
    priceFormatted: '$249',
    optionLabel: 'Air Duct Cleaning — $249',
    tagline: 'Whole-Home Supply & Return Trunk Extraction',
    description:
      'Deep negative-air HEPA vacuuming and soft rotary brush agitation across your supply registers, return drops, and main duct trunks to clear trapped dust, pet dander, and debris.',
    highlights: [
      'HEPA negative-air vacuum containment',
      'Supply & return vent agitation',
      'Register grille wipe-down & reinstall',
    ],
  },
  {
    id: 'dryer-vent-cleaning',
    name: 'Dryer Vent Cleaning',
    price: 199,
    priceFormatted: '$199',
    optionLabel: 'Dryer Vent Cleaning — $199',
    tagline: 'Full Exhaust Path Lint & Airflow Restoration',
    description:
      'High-velocity lint removal from the laundry transition hose through the full interior wall or roof exhaust run to restore proper airflow, shorten drying cycles, and reduce lint buildup.',
    highlights: [
      'Full-length rotary lint extraction',
      'Exterior exhaust hood & damper check',
      'Post-service airflow verification',
    ],
  },
  {
    id: 'chimney-cleaning',
    name: 'Chimney Cleaning',
    price: 249,
    priceFormatted: '$249',
    optionLabel: 'Chimney Cleaning — $249',
    tagline: 'Flue Sweeping & Firebox Soot Removal',
    description:
      'Contained chimney sweeping to clear creosote, soot accumulation, and loose obstructions from the flue liner, smoke shelf, damper assembly, and firebox with protected floor drop cloths.',
    highlights: [
      'Rotary flue & smoke chamber sweep',
      'HEPA ash & soot dust containment',
      'Visual damper & cap check',
    ],
  },
  {
    id: 'hvac-cleaning',
    name: 'HVAC Cleaning',
    price: 299,
    priceFormatted: '$299',
    optionLabel: 'HVAC Cleaning — $299',
    tagline: 'Air Handler, Blower Wheel & Coil Detailing',
    description:
      'Precision interior cleaning of your furnace or air-handler cabinet, blower assembly, evaporator coil housing, and condensate drain pan to support cleaner circulation and smooth mechanical operation.',
    highlights: [
      'Blower wheel & housing degreasing',
      'Evaporator coil surface detailing',
      'Condensate pan & drain line flush',
    ],
  },
];
