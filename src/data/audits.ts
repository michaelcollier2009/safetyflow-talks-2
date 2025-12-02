export type AuditStatus = 'PASS' | 'FIX' | 'NA';

export interface AuditItemTemplate {
  id: string;
  label: string;
  description?: string | null;
  hint?: string | null;
  oshaRef?: string | null;
  oshaUrl?: string | null;
}

export interface AuditCategoryTemplate {
  id: string;
  title: string;
  description?: string | null;
  items: AuditItemTemplate[];
}

export type AuditTemplateByFocus = Record<string, AuditCategoryTemplate[]>;

/**
 * OSHA CONSTRUCTION – weekly field audit
 * Focused on high-impact Subpart M / L / P / electrical / PPE issues.
 */
const OSHA_CONSTRUCTION_TEMPLATE: AuditCategoryTemplate[] = [
  {
    id: 'housekeeping_access',
    title: 'Housekeeping & access',
    description:
      'Walkways, stairs, and work areas kept clear with clean access to all work faces.',
    items: [
      {
        id: 'hk_walkways_clear',
        label: 'Walkways / stairs clear of debris, cords, and trip hazards',
        description:
          'No loose material, trash, or cords blocking primary paths or stair towers.',
        hint: 'Keep main walk paths “one trip away from an injury” standard.',
      },
      {
        id: 'hk_materials_stacked',
        label: 'Materials stacked stable; banding, nails, and strapping controlled',
        description:
          'No unstable stacks; nails bent/removed; banding/strapping not left as trip or cut hazards.',
      },
      {
        id: 'hk_exits_accessible',
        label: 'Exit routes and emergency access kept clear',
        description: 'No stored materials blocking exit doors or designated exit paths.',
      },
      {
        id: 'hk_lighting',
        label: 'Adequate lighting in work and travel areas',
        description:
          'Dark stairwells, laydown, and work faces illuminated enough to see footing and hazards.',
      },
    ],
  },
  {
    id: 'falls_edges_openings',
    title: 'Fall protection – leading edges & openings (Subpart M)',
    description:
      'Leading edges, open sides, and floor openings protected per OSHA fall protection rules.',
    items: [
      {
        id: 'fp_edges_protected',
        label: 'Leading edges protected with guardrails or compliant systems',
        description:
          'At or above 6 ft – guardrails, PFAS, safety nets, or equivalent used.',
        hint: 'Leading edge ≥ 6 ft above lower level must be protected.',
        oshaRef: '1926.501(b)(1)',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.501',
      },
      {
        id: 'fp_openings_covered',
        label: 'Floor openings covered, labeled, and secured against movement',
        description:
          'Covers support intended load, secured, and clearly marked “HOLE” or similar.',
        oshaRef: '1926.502(i)',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.502',
      },
      {
        id: 'fp_pf_used',
        label: 'Harness, lanyard, and anchors used correctly where required',
        description:
          'Anchors rated; workers remain tied off; no tying to guardrails or non-rated members.',
      },
      {
        id: 'fp_rescue_plan',
        label: 'Rescue plan in place for workers using fall arrest systems',
        description:
          'Site-specific plan for prompt rescue of any worker suspended by PFAS.',
      },
    ],
  },
  {
    id: 'access_ladders_scaffolds',
    title: 'Access, ladders, and scaffolds',
    description:
      'Safe access provided; ladders, platforms, and scaffolds inspected and controlled.',
    items: [
      {
        id: 'ac_ladders_condition',
        label: 'Ladders in good condition, set up correctly, and secured',
        description:
          '4:1 angle where applicable; top secured; no broken rungs or improvised ladders.',
        oshaRef: '1926.1053',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1053',
      },
      {
        id: 'ac_ladders_top_step',
        label: 'No standing on top step / top cap of stepladders',
        description:
          'Stepladders fully open and locked; workers stay below top cap.',
      },
      {
        id: 'ac_scaffolds_tagged',
        label: 'Scaffolds fully decked, guardrailed, and tagged (green/yellow/red)',
        description:
          'Access provided; platforms fully planked; guardrails and toe boards in place where needed.',
        oshaRef: '1926.451',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.451',
      },
      {
        id: 'ac_scaffold_inspections',
        label: 'Scaffold inspections documented and current',
        description:
          'Competent person inspections up to date; damaged pieces removed from service.',
      },
    ],
  },
  {
    id: 'equipment_vehicles_cranes',
    title: 'Equipment, vehicles, and cranes',
    description:
      'Mobile equipment, delivery vehicles, and cranes inspected and operated safely.',
    items: [
      {
        id: 'eq_pretrip_inspections',
        label: 'Daily pre-use inspections completed and documented',
        description:
          'Checklists or logs for forklifts, aerial lifts, earthmoving equipment, and cranes.',
      },
      {
        id: 'eq_spotters_used',
        label: 'Spotters used where required; no workers in blind spots',
        description:
          'Spotters trained; clear signals or radios; pedestrian exclusion zones enforced.',
      },
      {
        id: 'eq_parking_safe',
        label: 'Equipment parked safely with implements lowered and keys secured',
        description:
          'Parking brakes set; booms/buckets lowered; keys removed or lock-out used.',
      },
      {
        id: 'cr_signal_person',
        label: 'Designated crane signal person and qualified rigger in use',
        description:
          'Only one signal person at a time; rigging hardware rated and inspected.',
        oshaRef: '1926.1428',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1428',
      },
      {
        id: 'cr_load_charts',
        label: 'Load charts, radius, and configuration verified for lifts',
        description:
          'Operator knows boom length/radius; lifts kept within chart limits with margin.',
      },
    ],
  },
  {
    id: 'excavations_trenching',
    title: 'Excavations & trenching (Subpart P)',
    description:
      'Soil, protection, access, and utility locates verified for all excavations.',
    items: [
      {
        id: 'ex_soil_class',
        label: 'Soil classified to determine slope/bench/box requirements',
        description:
          'Competent person classifies soil and communicates requirements to crew.',
        oshaRef: '1926.652(a)',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.652',
      },
      {
        id: 'ex_protection_method',
        label: 'Protective system in place for required trench depths',
        description:
          'Workers never in unprotected trenches where cave-in hazard exists.',
      },
      {
        id: 'ex_utility_locates',
        label: 'All known utilities located and marked before digging',
        description:
          '811 or local system used; markings visible; hand-dig around critical lines.',
      },
      {
        id: 'ex_egress',
        label: 'Ladders / egress within 25 ft of workers in trench',
        description:
          'Safe ladders or ramps provided; ladder extends above top of trench.',
      },
      {
        id: 'ex_spoil_placement',
        label: 'Spoil piles and equipment kept back from trench edge',
        description:
          'Spoil/material usually ≥ 2 ft back, or otherwise protected, to avoid surcharge loads.',
      },
    ],
  },
  {
    id: 'electrical_temp_power',
    title: 'Electrical & temporary power',
    description:
      'Temporary power, cords, and panels protected from damage and moisture.',
    items: [
      {
        id: 'el_gfci_in_use',
        label: 'All temporary receptacles and cords protected by GFCI',
        description:
          'GFCI outlets, inline GFCI, or GFCI-protected panels used in damp/wet locations.',
        oshaRef: '1926.404(b)(1)',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.404',
      },
      {
        id: 'el_cords_routed',
        label: 'Cords routed to avoid trip, pinch, and vehicle damage',
        description:
          'No cords through doorways or under wheels without protection.',
      },
      {
        id: 'el_panels_closed',
        label: 'Panels and boxes closed; no exposed live conductors',
        description:
          'All covers in place; breakers labeled; no exposed energized parts.',
      },
      {
        id: 'el_temp_lighting',
        label: 'Temporary lighting protected from breakage and weather',
        description:
          'Guards on bulbs; cords supported; appropriate fixtures in damp/wet areas.',
      },
    ],
  },
  {
    id: 'fire_hot_work',
    title: 'Fire protection & hot work',
    description:
      'Extinguishers, hot work permits, and control of combustibles near ignition sources.',
    items: [
      {
        id: 'fw_extinguishers',
        label:
          'Fire extinguishers present, accessible, and monthly inspection tags current',
        description:
          'Correct type and size for hazards; not blocked or missing.',
      },
      {
        id: 'fw_hot_work_permit',
        label: 'Hot work permits in use where required',
        description:
          'Permits used for welding / cutting in combustible areas or as policy requires.',
      },
      {
        id: 'fw_sparks_controlled',
        label: 'Sparks and slag controlled away from combustibles',
        description:
          'Screens, fire blankets, or clearance around hot work area.',
      },
      {
        id: 'fw_fire_watch',
        label:
          'Fire watch assigned during and after hot work operations where needed',
        description:
          'Fire watch remains in place for required post-work time (e.g., 30 minutes).',
      },
    ],
  },
  {
    id: 'ppe_and_docs',
    title: 'PPE, JSAs, and safety documents',
    description:
      'Basic PPE enforced in the field and required safety documents available and accurate.',
    items: [
      {
        id: 'ppe_required_worn',
        label: 'Hard hats, eye protection, and hi-viz worn where required',
        description:
          'Basic PPE visible and appropriate for tasks in active work zones.',
        oshaRef: '1926.28 / 1926 Subpart E',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.28',
      },
      {
        id: 'ppe_task_specific',
        label: 'Task-specific PPE (hearing, gloves, respirators) in use',
        description:
          'Grinding, impact, noise, and chemical tasks have correct extra PPE.',
      },
      {
        id: 'docs_sds_jsa',
        label: 'SDS, JSAs, and permits on-site and match work being done',
        description:
          'Job hazard analyses reflect actual field tasks and controls, not generic copy-paste.',
      },
      {
        id: 'docs_training_orientation',
        label: 'Orientation and training records available for crew on site',
        description:
          'New hires and subs have proof of orientation and required safety training.',
      },
    ],
  },
];

/**
 * OSHA GENERAL INDUSTRY – plant / warehouse environment
 */
const OSHA_GENERAL_INDUSTRY_TEMPLATE: AuditCategoryTemplate[] = [
  {
    id: 'gi_housekeeping',
    title: 'Housekeeping & walking-working surfaces',
    description: 'Floors, aisles, and exits kept clear; spills controlled promptly.',
    items: [
      {
        id: 'gi_aisles_clear',
        label: 'Aisles, exits, and walkways free of clutter / obstruction',
        description:
          'No pallets, cords, or product blocking marked aisles, exits, or fire doors.',
        oshaRef: '1910.22',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.22',
      },
      {
        id: 'gi_spills_controlled',
        label: 'Spills cleaned promptly; wet floor signage used',
        description:
          'Slip hazards controlled with absorbent, mats, or pads; signage visible.',
      },
      {
        id: 'gi_storage_stable',
        label: 'Racks and storage managed to prevent collapse or tip-over',
        description:
          'No overhanging loads; damaged racking repaired; nothing stored against sprinklers.',
      },
    ],
  },
  {
    id: 'gi_machine_guarding',
    title: 'Machine guarding',
    description: 'Moving parts guarded; safety devices in place and functional.',
    items: [
      {
        id: 'mg_guards_in_place',
        label: 'Belts, pulleys, blades, and pinch points guarded',
        description:
          'No barrier guards removed; no easy reach into in-running nip points.',
        oshaRef: '1910.212',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.212',
      },
      {
        id: 'mg_safety_devices',
        label: 'E-stops, light curtains, and safety devices operational',
        description:
          'Devices tested periodically; no taped or bypassed interlocks.',
      },
      {
        id: 'mg_no_bypass',
        label: 'No defeated guards or bypassed interlocks observed',
        description:
          'No jumpers, magnets, or undocumented overrides used to defeat safety.',
      },
    ],
  },
  {
    id: 'gi_loto',
    title: 'Lockout / Tagout (LOTO)',
    description: 'Energy control procedures in use when servicing equipment.',
    items: [
      {
        id: 'loto_procedures_available',
        label: 'Written LOTO procedures available where required',
        description:
          'Procedures match actual equipment; accessible to authorized employees.',
        oshaRef: '1910.147',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147',
      },
      {
        id: 'loto_devices_used',
        label:
          'Locks/tags applied and equipment verified de-energized before work',
        description:
          'Isolation points locked, stored energy relieved, and zero-energy verified.',
      },
      {
        id: 'loto_training_current',
        label: 'Authorized employees trained and identified',
        description:
          'Authorized vs affected employees clear; refresher training current.',
      },
    ],
  },
  {
    id: 'gi_ppe_respiratory',
    title: 'PPE & respiratory protection',
    description: 'PPE and respirators appropriate for hazards and worn correctly.',
    items: [
      {
        id: 'gi_ppe_basic',
        label: 'Eye, head, hand, and foot protection used as required',
        description:
          'Safety glasses, bump caps or hard hats, gloves, and shoes used based on task/hazard.',
      },
      {
        id: 'gi_respirator_program',
        label: 'Respirator use, fit, and storage per written program',
        description:
          'Fit tests current; correct cartridges; clean storage; facial hair under control.',
        oshaRef: '1910.134',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.134',
      },
      {
        id: 'gi_ppe_signage',
        label: 'Areas requiring PPE clearly posted',
        description:
          'Entrances labeled with required PPE (hearing protection, eye protection, etc.).',
      },
    ],
  },
  {
    id: 'gi_chemicals_sds',
    title: 'Chemicals & HazCom / SDS',
    description: 'Hazard communication and SDS system maintained and current.',
    items: [
      {
        id: 'chem_labels',
        label: 'All containers labeled with product and hazard info',
        description:
          'No secondary containers without labels; GHS pictograms where required.',
        oshaRef: '1910.1200',
        oshaUrl:
          'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200',
      },
      {
        id: 'chem_sds_available',
        label: 'Up-to-date SDS available and accessible on all shifts',
        description:
          'SDS binder or digital access available where employees can actually use it.',
      },
      {
        id: 'chem_storage',
        label: 'Incompatible materials separated and stored correctly',
        description:
          'Acids vs caustics; oxidizers vs organics; flammables in approved cabinets.',
      },
    ],
  },
];

/**
 * MSHA – surface mining / quarry basic weekly audit
 */
const MSHA_TEMPLATE: AuditCategoryTemplate[] = [
  {
    id: 'msha_ground_control',
    title: 'Ground control & highwalls',
    description: 'Benches, highwalls, and slopes inspected and stable.',
    items: [
      {
        id: 'gc_highwalls_examined',
        label: 'Highwalls examined; loose material scaled or controlled',
        description:
          'No working directly beneath loose rock or unstable faces.',
      },
      {
        id: 'gc_benches_berms',
        label: 'Benches and berms maintained to control rockfall and traffic',
        description:
          'Bench widths adequate; berms maintained along haul roads and dump points.',
      },
      {
        id: 'gc_travelways',
        label: 'Travelways and ramps in good condition with proper berms',
        description:
          'No major potholes, ruts, or drop-offs; berm height meets site/MSHA guidance.',
      },
    ],
  },
  {
    id: 'msha_mobile_equipment',
    title: 'Mobile equipment & haul roads',
    description: 'Haul trucks, loaders, and light vehicles operated safely.',
    items: [
      {
        id: 'haul_preop_inspections',
        label: 'Pre-operational inspections completed and documented',
        description:
          'Defects reported and corrected; unsafe units tagged out.',
      },
      {
        id: 'haul_traffic_control',
        label: 'Traffic patterns, signage, and radio procedures followed',
        description:
          'Radios in use; posted haul patterns; right-of-way rules followed.',
      },
      {
        id: 'haul_dump_points',
        label: 'Dump points protected and visually checked before dumping',
        description:
          'Adequate berms; spotters where needed; dump area stable.',
      },
    ],
  },
  {
    id: 'msha_conveyors',
    title: 'Conveyors & guarding',
    description: 'Conveyors guarded with accessible emergency stop devices.',
    items: [
      {
        id: 'conv_guards_in_place',
        label: 'Guards at pulleys, drives, and pinch points in place',
        description:
          'No exposed nip points; guards secure and not bypassed.',
      },
      {
        id: 'conv_pull_cords',
        label: 'Pull-cords / emergency stops accessible and functional',
        description:
          'E-stop cords continuous along walkway; tested periodically.',
      },
      {
        id: 'conv_spillage_controlled',
        label: 'Spillage controlled to avoid tripping / entanglement hazards',
        description:
          'No material buildup causing slip/trip or buried guards.',
      },
    ],
  },
  {
    id: 'msha_training_records',
    title: 'Training & records',
    description: 'Mandatory training completed and site paperwork maintained.',
    items: [
      {
        id: 'tr_newminer_training',
        label: 'New miner / experienced miner training current',
        description:
          'Part 46/48 training documented and available for inspection.',
      },
      {
        id: 'tr_task_training',
        label: 'Task training documented for specific equipment / tasks',
        description:
          'Task training records on file for equipment operators and critical tasks.',
      },
      {
        id: 'tr_inspections_records',
        label: 'Required inspections and workplace exams documented',
        description:
          'Workplace and equipment exam records complete, signed, and readily available.',
      },
    ],
  },
];

/**
 * OTHER / fallback – generic quick-hit safety audit
 */
const OTHER_TEMPLATE: AuditCategoryTemplate[] = [
  {
    id: 'other_housekeeping',
    title: 'Housekeeping & access',
    description: 'General housekeeping, access, and exits.',
    items: [
      {
        id: 'other_hk_clear_paths',
        label: 'Clear access paths and exits',
      },
      {
        id: 'other_hk_no_slip',
        label: 'No standing water or obvious slip hazards',
      },
    ],
  },
  {
    id: 'other_ppe',
    title: 'PPE & basic protection',
    description: 'Basic PPE visible and appropriate for the work.',
    items: [
      {
        id: 'other_ppe_in_use',
        label: 'Required PPE in use (eye, head, hands, etc.)',
      },
      {
        id: 'other_ppe_available',
        label: 'Spare PPE available for visitors / new workers',
      },
    ],
  },
];

export const AUDIT_TEMPLATES: AuditTemplateByFocus = {
  OSHA_CONSTRUCTION: OSHA_CONSTRUCTION_TEMPLATE,
  CONSTRUCTION: OSHA_CONSTRUCTION_TEMPLATE,
  'OSHA – Construction': OSHA_CONSTRUCTION_TEMPLATE,

  OSHA_GENERAL_INDUSTRY: OSHA_GENERAL_INDUSTRY_TEMPLATE,
  GENERAL_INDUSTRY: OSHA_GENERAL_INDUSTRY_TEMPLATE,
  'OSHA – General Industry': OSHA_GENERAL_INDUSTRY_TEMPLATE,

  MSHA: MSHA_TEMPLATE,
  MINING: MSHA_TEMPLATE,

  OTHER: OTHER_TEMPLATE,
};
