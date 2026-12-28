import photoManifest from './equipment-photos.generated.json';

export type EquipmentCategory = 'mechanical' | 'electrical' | 'offshore';

export const equipmentCategories: { id: EquipmentCategory; label: string }[] = [
  { id: 'mechanical', label: 'Mechanical' },
  { id: 'electrical', label: 'Electrical' },
  { id: 'offshore', label: 'Offshore' },
];

/** One optimized photo, as written by scripts/optimize-equipment-photos.mjs. */
export interface EquipmentPhoto {
  /** Candidates for srcset, smallest first. */
  sources: { src: string; width: number }[];
  width: number;
  height: number;
}

export interface Equipment {
  category: EquipmentCategory;
  /**
   * Also the photo folder name: originals go in
   * content-source/equipment/<category>/<slug>/.
   */
  slug: string;
  name: string;
  scopes: string[];
  /** Manufacturer and model, e.g. 'Maker X100', of units GLS has worked on. Shown as pills in the open card. No client or rig names. */
  models?: string[];
  /** What the equipment does. Left out where GLS has yet to confirm the scope. */
  description?: string;
}

export interface EquipmentWithPhotos extends Equipment {
  photos: EquipmentPhoto[];
}

const CAT_III = 'CAT III';
const DI = 'D&I';
const OVERHAUL = 'Overhaul';

const equipmentList: Equipment[] = [
  // ---- Mechanical ----
  { category: 'mechanical', slug: 'mud-pump', name: 'Mud Pump', scopes: [CAT_III, DI], models: ['NOV 12-P-160', 'NOV 14-P-220', 'NOV A1700PT', 'Cameron W-2214'], description: "Mud pumps circulate drilling fluid down the drill string at high pressure. Worn fluid-end or power-end parts quickly show up as lost pressure and downtime." },
  { category: 'mechanical', slug: 'drawworks', name: 'Drawworks', scopes: [CAT_III, DI, OVERHAUL], models: ['NOV 1320UE', 'NOV 1625 DE', 'NOV 1625 UDBE', 'Cameron LDW1500K', 'NOV E2100'], description: "The drawworks is the rig's main hoist, raising and lowering the travelling block. Its drum, brakes and drive train carry the full hoisting load." },
  { category: 'mechanical', slug: 'top-drive', name: 'Top Drive', scopes: [CAT_III, DI], models: ['NOV TDS 4S', 'NOV TDS 3H', 'NOV TDS 8S'], description: "The top drive turns the drill string from the derrick, combining a heavily loaded gearbox and main shaft with electrical and hydraulic controls." },
  { category: 'mechanical', slug: 'crown-block', name: 'Crown Block', scopes: [CAT_III, DI], description: "The crown block is the fixed set of sheaves at the top of the derrick. Sheave grooves, bearings and structure all carry the hoisting load." },
  { category: 'mechanical', slug: 'travelling-block', name: 'Travelling Block', scopes: [CAT_III, DI], description: "The travelling block moves up and down the derrick on the drilling line, carrying the top drive or hook. Sheaves, bearings and load-bearing parts are the key wear points." },
  { category: 'mechanical', slug: 'iron-roughneck', name: 'Iron Roughneck', scopes: [CAT_III, DI, OVERHAUL], models: ['NOV ST80', 'NOV ST80C', 'NOV ST120'], description: "The iron roughneck makes up and breaks out drill pipe connections, keeping the crew's hands clear of the work. Accurate torque depends on sound jaws, dies and hydraulics." },
  { category: 'mechanical', slug: 'rotary-table', name: 'Rotary Table', scopes: [CAT_III, DI, OVERHAUL], description: "The rotary table sits in the drill floor, supporting and turning the drill string. Its main bearing, gears and locking parts are critical to safe operation." },
  { category: 'mechanical', slug: 'deadline-anchor', name: 'Deadline Anchor', scopes: [CAT_III, DI, OVERHAUL], models: ['NOV FRH160-CUR', 'NOV FRH220', 'NOV EB-120'], description: "The deadline anchor secures the fixed end of the drilling line and provides the hook-load reading, so its condition affects both safety and weight-indicator accuracy." },
  {
    category: 'mechanical',
    slug: 'rotary-transmission-gearbox',
    name: 'Rotary Transmission Gearbox',
    scopes: [CAT_III, DI, OVERHAUL],
    description: "This gearbox carries drive power to the rotary table. Gears, bearings, shafts and seals determine how smoothly and reliably it runs.",
  },
  { category: 'mechanical', slug: 'pipe-handler', name: 'Pipe Handler', scopes: [CAT_III, DI, OVERHAUL], description: "Pipe handlers move and position tubulars during drilling and tripping, reducing manual handling on the rig floor." },
  { category: 'mechanical', slug: 'pipe-spinner', name: 'Pipe Spinner', scopes: [CAT_III, DI, OVERHAUL], description: "Pipe spinners rapidly spin drill pipe in or out of a connection before final torque is applied or after it is broken." },
  { category: 'mechanical', slug: 'power-slip', name: 'Power Slip', scopes: [DI, OVERHAUL], description: "Power slips grip and hold the drill string at the rotary table, replacing manual slip handling with powered operation." },
  { category: 'mechanical', slug: 'crane-blocks', name: 'Crane Blocks', scopes: [CAT_III, DI, OVERHAUL], description: "Crane blocks carry the hook and load on the hoist rope. Sheaves, bearings, hook and swivel are all load-critical." },
  { category: 'mechanical', slug: 'water-maker', name: 'Water Maker', scopes: [DI, OVERHAUL], description: "Water makers produce fresh water from seawater for use on board offshore units." },

  // ---- Electrical ----
  { category: 'electrical', slug: 'ac-motors', name: 'AC Motors', scopes: [DI, OVERHAUL, 'Testing'], description: "AC motors power much of a rig's equipment, from main drives to pumps and fans. Windings, insulation and bearings govern their service life." },
  {
    category: 'electrical',
    slug: 'dc-motor-overhaul',
    name: 'DC Motor Overhaul',
    scopes: [DI, OVERHAUL, 'Testing'],
    description: "DC motors drive drawworks, mud pumps and rotary equipment on many rigs. Commutators, brushes, windings and bearings need regular attention.",
  },
  {
    category: 'electrical',
    slug: 'mlt-jacking-motor',
    name: 'MLT Jacking Motor',
    scopes: [DI, OVERHAUL, 'Testing'],
    description: "Jacking motors raise and lower a jack-up rig's hull on its legs. They work rarely, but must perform every time.",
  },
  { category: 'electrical', slug: 'mlt-brakes', name: 'MLT Brakes', scopes: [DI, OVERHAUL, 'Recertification'], description: "Jacking brakes hold the load when the jacking system is stopped, which makes their condition safety-critical." },
  { category: 'electrical', slug: 'mg-set', name: 'MG Set', scopes: [DI, OVERHAUL], description: "Motor-generator sets convert electrical power into the supply that rig equipment needs." },
  {
    category: 'electrical',
    slug: 'scr-panel',
    name: 'SCR Panel',
    scopes: [DI, OVERHAUL, 'Repair & Recertification'],
    description: "SCR panels convert the rig's AC supply into controlled DC power for the main drive motors.",
  },
  { category: 'electrical', slug: 'cit-kit', name: 'CIT Kit', scopes: ['Testing'], /* TODO: description, once GLS confirms the scope */ },
  {
    category: 'electrical',
    slug: 'scr-bridges',
    name: 'SCR Bridges',
    scopes: [DI, OVERHAUL, 'Repair & Recertification'],
    description: "SCR bridges are the power-conversion stage inside the SCR system, rectifying AC into variable DC for the drives.",
  },
  { category: 'electrical', slug: 'circuit-breakers', name: 'Circuit Breakers', scopes: [DI, OVERHAUL], description: "Circuit breakers protect generators, drives and distribution systems by interrupting faults. They have to operate correctly the first time." },
  { category: 'electrical', slug: 'contactors', name: 'Contactors', scopes: [], description: "Contactors switch motors and other heavy electrical loads. Worn contacts and coils are a common cause of nuisance faults." },
  { category: 'electrical', slug: 'relays-fuses', name: 'Relays & Fuses', scopes: [], description: "Relays and fuses detect faults and protect electrical circuits and equipment from damage." },

  // ---- Offshore ----
  {
    category: 'offshore',
    slug: 'cat-iii-inspection',
    name: 'CAT III Inspection',
    scopes: [
      'Mud Pump',
      'Drawworks',
      'Top Drive',
      'Crown Block',
      'Travelling Block',
      'Deadline Anchor',
      'Iron Roughneck',
      'Casing Stabbing Board',
      'Rotary Table',
      'Rotary Transmission Gearbox',
      'Engines',
      'Water Makers',
    ],
    description: "Detailed inspection of drilling equipment, carried out by our field teams on your rig.",
  },
  {
    category: 'offshore',
    slug: 'cat-iv-overhaul',
    name: 'CAT IV Overhaul',
    scopes: [
      'Mud Pump',
      'Drawworks',
      'Top Drive',
      'Crown Block',
      'Travelling Block',
      'Deadline Anchor',
      'Iron Roughneck',
      'Casing Stabbing Board',
      'Rotary Table',
      'Rotary Transmission Gearbox',
      'Water Makers',
    ],
    description: "The most thorough level of inspection, with equipment fully dismantled so that parts can be checked and worn items replaced.",
  },
  { category: 'offshore', slug: 'tfs-audit', name: 'TFS Audit', scopes: [], /* TODO: description, once GLS confirms the scope */ },
  { category: 'offshore', slug: 'ex-survey-remedials', name: 'Ex-Survey & Remedials', scopes: [], description: "Survey of electrical equipment installed in hazardous areas, and remedial work on the defects found." },
  { category: 'offshore', slug: 'cit-kit', name: 'CIT Kit', scopes: [], /* TODO: description, once GLS confirms the scope */ },
  { category: 'offshore', slug: 'electrical-audits', name: 'Electrical Audits', scopes: [], description: "A structured review of the condition of a rig's electrical systems and equipment." },
  { category: 'offshore', slug: 'preventive-maintenance', name: 'Preventive Maintenance', scopes: [], description: "Planned maintenance carried out on site, so faults are found before they stop operations." },
];

const photos = photoManifest as Record<string, EquipmentPhoto[]>;

export const equipment: EquipmentWithPhotos[] = equipmentList.map((item) => ({
  ...item,
  photos: photos[`${item.category}/${item.slug}`] ?? [],
}));
