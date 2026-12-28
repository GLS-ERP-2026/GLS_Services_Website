export interface ServiceSummary {
  slug: string;
  title: string;
  homeBlurb: string;
  /** What falls under this service, revealed when its home page card is opened. */
  items: string[];
  image: string;
}

export const services: ServiceSummary[] = [
  {
    slug: 'drilling-equipment-mro',
    title: 'Drilling Equipment',
    items: ['Drawworks', 'Mud Pumps', 'Top Drives', 'Rig Floor Equipment'],
    homeBlurb:
      'Inspection, repair & overhaul for drawworks, mud pumps, top drives, crown & travelling blocks, rotary tables and more.',
    image: '/assets/images/services/drawworks.jpg',
  },
  {
    slug: 'jacking-skidding',
    title: 'Jacking & Skidding',
    items: ['Jacking System', 'Skidding System'],
    homeBlurb:
      'Inspection, repair and complete overhaul of jacking systems, plus electrical rack & pinion and hydraulic skidding systems.',
    image: '/assets/images/services/jacking-gear.jpg',
  },
  {
    slug: 'cranes',
    title: 'Cranes',
    items: ['Inspection', 'Repair & Overhaul'],
    homeBlurb: 'Annual and five-year special survey inspections, plus repair & overhaul for electrical and diesel-hydraulic cranes.',
    image: '/assets/images/services/crane.jpg',
  },
  {
    slug: 'used-equipment-supply',
    title: 'Used Equipment Supply',
    items: ['Marine Machinery', 'Spare Parts', 'Global Network', 'Quality Assessed'],
    homeBlurb: 'Reusable, reconditioned marine machinery and spare parts sourced through a global network of ship-breaking yards.',
    image: '/assets/images/services/used-equipment.jpg',
  },
];
