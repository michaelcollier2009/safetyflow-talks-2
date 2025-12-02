import type { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const makeId = (
  focus: SafetyFocus,
  kind: 'primary' | 'secondary',
  index: number,
): string => {
  const num = String(index + 1).padStart(2, '0');
  return `${focus.toLowerCase()}_${kind}_${num}`;
};

export const OSHA_CONSTRUCTION_SECONDARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 30),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Hand protection quick check',
    fullTitle: 'Toolbox – Hand Protection Quick Check',
    purpose:
      'Reduce cuts, pinches, and punctures by matching gloves to tasks and tightening rules around hand placement.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Glove wrong for task, blade wins',
      body:
        'A worker used thin cloth gloves while cutting banding off a pallet. The banding snapped and the knife slipped, slicing through the glove and into his hand. The gloves were not cut-resistant and there was no pre-task talk about blade direction.',
      lesson:
        'Wrong glove plus bad cutting line equals injury. Hands must be protected and kept out of the line of fire.',
    },
    keyFactsAndReferences: [
      'Cut-resistant gloves are needed around sharp edges, knives, and metal banding.',
      'Gloves do not replace good knife and hand positioning habits.',
    ],
    sections: [
      {
        id: 'match_glove',
        title: 'Match the glove to the job',
        bullets: [
          'Use cut-resistant gloves for knives, banding, and sharp metal.',
          'Use impact or padded gloves around pinch, hammer, and vibration hazards.',
          'Remove loose, torn, or oil-soaked gloves from service.',
        ],
      },
      {
        id: 'hand_rules',
        title: 'Hand placement rules',
        bullets: [
          'Keep hands out of the line of fire of blades and pinch points.',
          'Never pull a blade toward your body.',
          'Slow down and re-position if your hand feels “a little too close.”',
        ],
      },
    ],
    crewDiscussion: [
      'Where are hands most at risk on this project today?',
      'Do we have the right glove types on site and at the point of work?',
    ],
    tags: ['Hand protection', 'PPE', 'Cuts'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 31),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Noise and hearing snapshot',
    fullTitle: 'Quick Focus – Noise and Hearing Conservation Snapshot',
    purpose:
      'Remind crews where hearing protection is required and why ringing ears are an early warning sign.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“Temporary” ringing becomes permanent',
      body:
        'A carpenter worked several weeks near concrete saws and impact tools without consistent hearing protection. The ringing in his ears that used to fade at night gradually became permanent. He was later diagnosed with noise-induced hearing loss.',
      lesson:
        'When the ringing does not go away, the damage is already done. Ears cannot be rebuilt.',
    },
    keyFactsAndReferences: [
      'High-noise activities can permanently damage hearing even over short periods.',
      'Foam earplugs and earmuffs must be worn correctly to be effective.',
    ],
    sections: [
      {
        id: 'where_loud',
        title: 'Where noise is highest today',
        bullets: [
          'Concrete cutting, chipping, and demo work.',
          'Impact tools, jackhammers, and nail guns.',
          'Generator, compressor, and pump areas.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Have hearing protection at the work area, not back in the truck.',
          'Insert foam plugs fully and correctly; replace dirty or damaged plugs.',
          'Supervisors correct missing hearing protection on the spot.',
        ],
      },
    ],
    crewDiscussion: [
      'Where on this project do your ears ring after just a few minutes?',
      'Do we have hearing protection staged at those locations?',
    ],
    tags: ['Hearing protection', 'Noise', 'PPE'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 32),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Dust and silica quick reminder',
    fullTitle: 'Toolbox – Dust and Respirable Silica Quick Reminder',
    purpose:
      'Reduce lung exposure by refreshing controls around cutting, drilling, and grinding concrete or masonry.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Dry cutting turns room into a cloud',
      body:
        'A worker dry-cut masonry block inside a partially enclosed room without ventilation or a vacuum attachment. By the end of the task the air was thick with dust. Several workers coughed for hours afterward.',
      lesson:
        'If you can see the dust cloud, it is already in your lungs. Controls must be in place before the first cut.',
    },
    keyFactsAndReferences: [
      'Respirable silica dust can cause silicosis and other serious lung disease.',
      'Wet methods, shrouds, and vacuums are key engineering controls.',
    ],
    sections: [
      {
        id: 'high_risk_tasks',
        title: 'High-risk dust tasks',
        bullets: [
          'Cutting, grinding, or drilling concrete, block, brick, or stone.',
          'Jackhammering or chipping concrete.',
          'Dry sweeping or blowing down dusty areas.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Use wet cutting, shrouds, and vacuums where provided.',
          'Wear appropriate respiratory protection if controls alone are not enough.',
          'Do not dry-cut inside without a plan and proper controls.',
        ],
      },
    ],
    crewDiscussion: [
      'Where will we create dust today, and what controls are planned?',
      'Do we have working vacuums, water, and filters ready before we start?',
    ],
    tags: ['Silica', 'Dust', 'Respiratory protection'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 33),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Confined space spot-check',
    fullTitle: 'Short Task – Confined Space Spot-Check',
    purpose:
      'Refresh what counts as a confined space and the basic entry expectations.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker climbs into vault without testing',
      body:
        'A worker entered an underground utility vault to retrieve dropped material. The space had not been tested or ventilated. He quickly became dizzy and had to be helped out. Later testing showed low oxygen levels.',
      lesson:
        'If a space can trap you and air is not guaranteed, you cannot treat it like open air.',
    },
    keyFactsAndReferences: [
      'A confined space has limited entry/exit, is large enough to enter, and not designed for continuous occupancy.',
      'Hazardous atmospheres can be invisible and odorless.',
    ],
    sections: [
      {
        id: 'identify',
        title: 'Identify potential confined spaces',
        bullets: [
          'Underground vaults, tanks, pits, and some large piping.',
          'Boiler rooms, crawl spaces, and some mechanical chases.',
          'Any space where air may not freely move.',
        ],
      },
      {
        id: 'basic_rules',
        title: 'Basic rules',
        bullets: [
          'Do not enter suspected confined spaces on your own.',
          'Follow your company’s confined space program and permit process.',
          'Stop work and call supervision if in doubt.',
        ],
      },
    ],
    crewDiscussion: [
      'Where on this job could we have confined spaces or questionable air?',
      'What is your first step if someone suggests “just jumping in” to grab something?',
    ],
    tags: ['Confined space', 'Atmospheric hazards'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 34),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Trench and excavation glance',
    fullTitle: 'Quick Focus – Trench and Excavation Glance',
    purpose:
      'Drive a quick visual check on trench depth, protection, and access before anyone enters.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker steps into unprotected cut “just for a minute”',
      body:
        'A laborer stepped into a 7-foot deep trench to grab a shovel, assuming he would be there for seconds. The wall sloughed, partially burying his legs. He was rescued but suffered serious injuries.',
      lesson:
        'Soil does not care how long you plan to be in the cut. Depth and protection rules still apply.',
    },
    keyFactsAndReferences: [
      'Trenches 5 feet or deeper typically require protective systems unless rock solid.',
      'Safe access/egress and spoils placement are key controls.',
    ],
    sections: [
      {
        id: 'visual_check',
        title: 'Visual check before entry',
        bullets: [
          'Check depth and slope; look for cracks or water.',
          'Verify shields, shoring, or sloping are in place where required.',
          'Confirm ladder or safe access within required distance.',
        ],
      },
      {
        id: 'crew_rules',
        title: 'Crew rules',
        bullets: [
          'No one enters a trench over allowable depth without protection.',
          'Spoil piles and equipment are kept back from the edge.',
        ],
      },
    ],
    crewDiscussion: [
      'What trenches or excavations are open on this site today?',
      'Do they have protection and access that you would trust with your own family?',
    ],
    tags: ['Trenching', 'Excavation', 'Caught-in'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 35),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Temporary lighting and cords',
    fullTitle: 'Toolbox – Temporary Lighting and Cord Management',
    purpose:
      'Reduce trips, shocks, and dark work areas by tightening temp lighting and cord layout.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker falls in dark area after bulb removed',
      body:
        'A temporary light string was partially taken down for a ceiling install and not re-hung. Later that night a worker walked through the dark area, tripped over material, and fell into a stud wall.',
      lesson:
        'When lighting is removed, the hazard does not disappear. Darkness hides trip and impalement risks.',
    },
    keyFactsAndReferences: [
      'Adequate lighting is required in active work areas, stairs, and access routes.',
      'Cords and light strings should be routed to minimize trip hazards.',
    ],
    sections: [
      {
        id: 'lighting',
        title: 'Lighting expectations',
        bullets: [
          'Keep stairs, corridors, and main paths illuminated.',
          'Re-hang or replace lights quickly after work changes.',
          'Report burned-out bulbs or broken guards.',
        ],
      },
      {
        id: 'cord_layout',
        title: 'Cord layout',
        bullets: [
          'Do not lay cords across main walk paths when avoidable.',
          'Use cord covers, overhead runs, or reroute to reduce trips.',
          'Remove abandoned cords from the deck.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you walk through marginal or poor lighting on this job?',
      'What cords or light strings should be cleaned up or re-run today?',
    ],
    tags: ['Lighting', 'Housekeeping', 'Trips'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 36),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Material stacking and storage',
    fullTitle: 'Toolbox – Material Stacking and Storage Safety',
    purpose:
      'Prevent collapses and roll-offs by tightening how materials are stacked and stored.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Sheet goods slide from leaning stack',
      body:
        'Several sheets of plywood were leaned against a wall without chocks or restraint. A worker bumped the stack and multiple sheets slid, striking his legs and knocking him down.',
      lesson:
        'Materials that can roll, slide, or tip must be restrained, not just “set against the wall.”',
    },
    keyFactsAndReferences: [
      'Improperly stacked materials can shift suddenly and strike workers.',
      'Stable bases, chocks, and banding reduce movement.',
    ],
    sections: [
      {
        id: 'good_stacks',
        title: 'What good stacking looks like',
        bullets: [
          'Flat, level base under pallets and bundles.',
          'Chocks under pipe, round stock, and conduit.',
          'Banding or blocking for sheet goods that must stand vertical.',
        ],
      },
      {
        id: 'field_rules',
        title: 'Field rules',
        bullets: [
          'Do not climb or walk on unstable stacks.',
          'Restack leaning or shifted material instead of stepping around it.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our worst material stacks on site right now?',
      'What simple fix (chock, re-stack, band) should we do immediately?',
    ],
    tags: ['Material storage', 'Struck-by', 'Housekeeping'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 37),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Weather – heat and cold snapshot',
    fullTitle: 'Quick Focus – Weather, Heat Stress, and Cold Exposure',
    purpose:
      'Tune the crew into today’s weather risks and basic self-care expectations.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker ignores heat stress symptoms',
      body:
        'On a hot, humid day a laborer felt light-headed and nauseous but pushed through to “get it done.” He eventually collapsed and was treated for heat exhaustion.',
      lesson:
        'Heat and cold injuries usually give early warning signs. Listening to your body is a safety control.',
    },
    keyFactsAndReferences: [
      'Heat stress, dehydration, and cold exposure can all be serious medical emergencies.',
      'Water, rest, shade, and proper clothing are basic controls.',
    ],
    sections: [
      {
        id: 'today_risk',
        title: 'Today’s weather risk',
        bullets: [
          'Check temperature, humidity, wind, and any advisories.',
          'Identify tasks with highest exposure (roof, open deck, excavation).',
          'Plan extra breaks and shade or warm-up areas as needed.',
        ],
      },
      {
        id: 'self_care',
        title: 'Self-care and buddy checks',
        bullets: [
          'Drink water regularly; avoid energy drink overload.',
          'Watch for confusion, slurred speech, shivering, or stop-sweating.',
          'Speak up early; supervisors take symptoms seriously.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is most exposed to weather extremes on today’s schedule?',
      'What changes should we make to breaks, shade, or warm-up plans?',
    ],
    tags: ['Heat stress', 'Cold stress', 'Weather'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 38),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Site access and visitor control',
    fullTitle: 'Toolbox – Site Access and Visitor Control',
    purpose:
      'Reduce surprises and exposures by tightening how people enter, exit, and move through the jobsite.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Visitor walks under active load',
      body:
        'A delivery driver unfamiliar with the site walked through an active crane pick area to find someone to sign paperwork. He passed directly under a suspended load before anyone could stop him.',
      lesson:
        'Visitors do not know your hazards or rules. The site must control who goes where.',
    },
    keyFactsAndReferences: [
      'Controlled access points help keep untrained people out of danger zones.',
      'Signage and escorts are basic tools for visitor safety.',
    ],
    sections: [
      {
        id: 'access',
        title: 'Access expectations',
        bullets: [
          'Use designated gates and sign-in points.',
          'Keep perimeter fences and doors secure where required.',
          'Do not prop open access points to “make it easier.”',
        ],
      },
      {
        id: 'visitors',
        title: 'Visitor handling',
        bullets: [
          'Visitors and inspectors get basic orientation to active hazards.',
          'Provide escorts in high-risk areas.',
          'Stop and redirect anyone wandering into danger zones.',
        ],
      },
    ],
    crewDiscussion: [
      'Where can people currently walk into this job without being challenged?',
      'What change would make visitor control tighter and more obvious?',
    ],
    tags: ['Access control', 'Visitors', 'Site security'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 39),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Pre-task plan micro-huddle',
    fullTitle: 'Crew Huddle – Pre-Task Plan Micro-Huddle',
    purpose:
      'Build a fast habit of talking through the next task’s hazards and controls before starting.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Quick huddle prevents ladder shortcut',
      body:
        'Before starting a change-order task, a small crew spent two minutes reviewing hazards. One worker suggested grabbing a nearby short ladder. Another pointed out the reach issue and they switched to a proper platform instead.',
      lesson:
        'Two minutes of planning can kill a shortcut before it becomes an incident.',
    },
    keyFactsAndReferences: [
      'Short, focused pre-task talks improve hazard awareness and crew coordination.',
      'Front-line workers often see the best controls if given a chance to speak.',
    ],
    sections: [
      {
        id: 'three_questions',
        title: 'Three simple questions',
        bullets: [
          'What exactly are we doing?',
          'What can hurt us or damage equipment?',
          'What are we going to do about those hazards?',
        ],
      },
      {
        id: 'field_rules',
        title: 'Field rules for micro-huddles',
        bullets: [
          'Keep it short, specific, and in plain language.',
          'Let everyone speak up if something feels off or rushed.',
        ],
      },
    ],
    crewDiscussion: [
      'What is the very next task your crew is doing after this talk?',
      'Name one hazard and one control for that task right now.',
    ],
    tags: ['Pre-task planning', 'Communication', 'Crew coordination'],
  },
];
