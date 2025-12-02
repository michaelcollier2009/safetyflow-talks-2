import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_CONSTRUCTION';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OSHA_CONSTRUCTION_PRIMARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeId('primary', 11),
    focus: FOCUS,
    shortTitle: 'Aerial lifts and MEWPs',
    fullTitle: 'Aerial Lifts and MEWPs – OSHA Construction',
    purpose:
      'Prevent falls, tip-overs, and crush injuries when using boom and scissor lifts on construction sites.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Lift driven under overhead steel',
      body:
        'An operator drove a scissor lift while elevated and struck overhead steel, pinning a worker between the guardrail and a beam.',
      lesson:
        'Aerial lifts are powerful and unforgiving when operated in tight spaces without a spotter or plan.',
    },
    keyFactsAndReferences: [
      'OSHA treats aerial lifts as scaffolds and powered platforms with specific requirements.',
      'Manufacturer instructions are part of the standard – if they say “do not,” treat it as a rule.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common aerial lift hazards',
        bullets: [
          'Falls from platforms due to gates left open or climbing the rails.',
          'Tip-overs from soft ground, overreaching, or driving elevated.',
          'Crush hazards between guardrails and overhead structures.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use full-body harness and lanyard in booms; follow site rules for scissor lifts.',
          'Check ground conditions, slopes, and overhead obstructions before moving.',
          'Use spotters in congested areas and stay inside guardrails at all times.',
        ],
      },
    ],
    crewDiscussion: [
      'Where will we use lifts today and what is above and below them?',
      'Do we have any lift operation rules we need to tighten up on this project?',
    ],
    tags: ['OSHA Construction', 'Aerial lifts', 'MEWP', 'Falls'],
  },
  {
    id: makeId('primary', 12),
    focus: FOCUS,
    shortTitle: 'Cranes, swing radius, and signals',
    fullTitle: 'Cranes, Swing Radius, and Signals – OSHA Construction',
    purpose:
      'Keep people clear of crane swing and loads, and align operators and signal persons.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Worker struck in crane swing radius',
      body:
        'A worker stood in the blind side of a slewing crane to talk on a phone. The counterweight swung and pinned them against a structure.',
      lesson:
        'If the swing radius is not barricaded, people drift into it. Visual controls and discipline are mandatory.',
    },
    keyFactsAndReferences: [
      'OSHA 1926 Subpart CC covers cranes and derricks in construction.',
      'Only a qualified signal person should give crane signals, and only one at a time.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Crane hazard zones',
        bullets: [
          'Swing radius around the tail swing and counterweight.',
          'Under the load and in the landing zone.',
          'Near power lines or structures where clearances are tight.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Barricade swing radius and keep non-essential people out of load paths.',
          'Use standard hand signals and one dedicated signal person.',
          'Plan each lift – especially picks over personnel or structures.',
        ],
      },
    ],
    crewDiscussion: [
      'Are our crane swing and load paths clearly marked and respected?',
      'Who is the qualified signal person for today’s lifts?',
    ],
    tags: ['OSHA Construction', 'Cranes', 'Signals', 'Swing radius'],
  },
  {
    id: makeId('primary', 13),
    focus: FOCUS,
    shortTitle: 'Rigging basics and load control',
    fullTitle: 'Rigging Basics and Load Control – OSHA Construction',
    purpose:
      'Prevent dropped loads and rigging failures by focusing on capacities, angles, and communication.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Underrated sling in basket hitch',
      body:
        'A sling was used at a sharp angle and effectively overloaded due to poor calculation, causing a near-miss when fibers started to fail.',
      lesson:
        'Ignoring angles and tag ratings turns a strong sling into a weak one.',
    },
    keyFactsAndReferences: [
      'Tag capacities and angle factors determine what a sling can safely carry.',
      'Sharp edges and pinch points can cut slings even below rated loads.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Rigging failure points',
        bullets: [
          'Using damaged or untagged slings.',
          'Ignoring sling angles or hitch type.',
          'Choking around sharp edges without padding.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Inspect slings and hardware before each use and remove damaged gear.',
          'Know or confirm the weight of the load and use correct hitch and angle.',
          'Use edge protection and tag lines to control load swing.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any slings or hardware today that should be removed from service?',
      'Who checks load weight and sling capacity before we rig?',
    ],
    tags: ['OSHA Construction', 'Rigging', 'Lifting', 'Cranes'],
  },
  {
    id: makeId('primary', 14),
    focus: FOCUS,
    shortTitle: 'Electrical – overhead and buried',
    fullTitle: 'Electrical – Overhead and Buried Hazards – OSHA Construction',
    purpose:
      'Prevent electrocutions from overhead lines and underground utilities during construction work.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Boom contacted overhead line',
      body:
        'An equipment boom contacted an overhead line while placing materials, energising the machine and the ground around it.',
      lesson:
        'If you work near lines without clear limits and a plan, you are gambling with lives.',
    },
    keyFactsAndReferences: [
      'Minimum approach distances depend on line voltage and equipment.',
      'Underground utilities require locating and marking before excavation.',
    ],
    sections: [
      {
        id: 'overhead',
        title: 'Overhead line controls',
        bullets: [
          'Identify and mark approach boundaries before work.',
          'Use a spotter dedicated to watching line clearance when operating booms.',
        ],
      },
      {
        id: 'underground',
        title: 'Buried utility controls',
        bullets: [
          'Call for locates and respect marked zones.',
          'Use hand digging or vacuum excavation near marked lines.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we close to overhead or buried utilities today?',
      'Do we need additional barriers, flags, or observers in those areas?',
    ],
    tags: ['OSHA Construction', 'Electrical', 'Overhead lines', 'Underground utilities'],
  },
  {
    id: makeId('primary', 15),
    focus: FOCUS,
    shortTitle: 'Formwork, shoring, and reshoring',
    fullTitle: 'Formwork, Shoring, and Reshoring – OSHA Construction',
    purpose:
      'Prevent formwork collapses by making sure shoring and reshoring are installed, inspected, and removed according to design.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Deck stripped too early',
      body:
        'Shoring was removed before concrete gained required strength, causing a deck deflection and partial collapse.',
      lesson:
        'Calendar dates are not enough; you must know the design requirements for stripping and reshoring.',
    },
    keyFactsAndReferences: [
      'Formwork and shoring must support all loads, including wet concrete and construction loads.',
      'Engineered plans specify shores, reshoring, and stripping sequences.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Formwork hazard areas',
        bullets: [
          'Loading decks with materials before design strength is reached.',
          'Modifying or removing shores without engineering approval.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow the engineer’s drawings and notes for shoring and reshoring.',
          'Inspect for damaged or out-of-plumb shores and bracing.',
          'Do not alter formwork layouts without written approval.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we clearly understand the stripping and reshoring plan for this project?',
      'Who has authority to approve any changes in formwork or shoring?',
    ],
    tags: ['OSHA Construction', 'Formwork', 'Shoring', 'Concrete'],
  },
  {
    id: makeId('primary', 16),
    focus: FOCUS,
    shortTitle: 'Hot work and fire watch',
    fullTitle: 'Hot Work and Fire Watch – OSHA Construction',
    purpose:
      'Prevent fires from welding, cutting, and grinding by controlling combustible materials and providing effective fire watch.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Hidden smolder after hot work',
      body:
        'Sparks from hot work ignited combustible materials in a wall cavity. Fire broke out after the crew left.',
      lesson:
        'If you cannot see where your sparks land, you may be starting a fire you discover hours later.',
    },
    keyFactsAndReferences: [
      'Hot work permits and fire watches are standard controls in many construction settings.',
      'Fire watch should continue after work ends to catch smoldering spots.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Hot work hazard factors',
        bullets: [
          'Combustibles within 35 feet or hidden behind walls and ceilings.',
          'Dust, vapors, or flammables stored in the work area.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use hot work permits where required and follow all steps.',
          'Remove or shield combustibles and have extinguishers ready.',
          'Assign trained fire watch during work and for a hold time after.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we performing hot work this week?',
      'Do we have a clear fire watch plan and equipped people for each hot work task?',
    ],
    tags: ['OSHA Construction', 'Hot work', 'Fire watch'],
  },
  {
    id: makeId('primary', 17),
    focus: FOCUS,
    shortTitle: 'Silica dust and control methods',
    fullTitle: 'Silica Dust and Control Methods – OSHA Construction',
    purpose:
      'Protect workers from respirable crystalline silica when cutting, drilling, or grinding concrete, block, and stone.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Dry cutting without controls',
      body:
        'Workers dry-cut concrete indoors without water or vacuum systems, creating thick visible dust and long-term lung risk.',
      lesson:
        'If you can see a cloud, you may be massively overexposed to silica.',
    },
    keyFactsAndReferences: [
      'OSHA’s silica standard for construction lists specified control methods for common tasks.',
      'Water, local exhaust, and respirators are key tools.',
    ],
    sections: [
      {
        id: 'tasks',
        title: 'Silica-producing tasks',
        bullets: [
          'Sawing, drilling, chipping, or grinding concrete and masonry.',
          'Dry sweeping or using compressed air on dusty concrete surfaces.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use water or on-tool vacuums as specified in the silica control plan.',
          'Use required respirators and keep them clean and maintained.',
          'Never dry cut or grind silica materials without controls.',
        ],
      },
    ],
    crewDiscussion: [
      'What silica-generating tasks do we have planned this week?',
      'Do we have the right tools and attachments on site for those tasks?',
    ],
    tags: ['OSHA Construction', 'Silica', 'Dust control'],
  },
  {
    id: makeId('primary', 18),
    focus: FOCUS,
    shortTitle: 'Construction confined spaces',
    fullTitle: 'Construction Confined Spaces – OSHA Construction',
    purpose:
      'Help crews recognise and control confined space hazards on construction projects.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Unplanned entry into manhole',
      body:
        'A worker climbed into a manhole to check a connection without testing or ventilation. Oxygen levels were low.',
      lesson:
        'Many construction spaces are temporary but still deadly. If it looks like a confined space, treat it like one.',
    },
    keyFactsAndReferences: [
      'Construction confined space rules recognise evolving conditions as work progresses.',
      'Atmospheric testing, ventilation, and permits are critical where serious hazards exist.',
    ],
    sections: [
      {
        id: 'recognition',
        title: 'Recognising confined spaces',
        bullets: [
          'Limited entry or exit, not designed for continuous occupancy, large enough to enter.',
          'Examples: manholes, tanks, vaults, certain excavations and ducts.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Do not enter until the space has been evaluated by a competent person.',
          'Use testing, ventilation, and permits where required.',
          'Never attempt an impulsive rescue without proper equipment and plan.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any potential confined spaces on this project right now?',
      'Are our roles and rescue plans clear for those spaces?',
    ],
    tags: ['OSHA Construction', 'Confined spaces'],
  },
  {
    id: makeId('primary', 19),
    focus: FOCUS,
    shortTitle: 'Work zone traffic control',
    fullTitle: 'Work Zone Traffic Control – OSHA Construction',
    purpose:
      'Protect workers from public and site traffic around road and utility work zones.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Vehicle entered work zone',
      body:
        'A driver followed another car into a lane that had just been closed, driving through the taper and narrowly missing workers.',
      lesson:
        'If traffic control is confusing, drivers will make bad decisions.',
    },
    keyFactsAndReferences: [
      'The Manual on Uniform Traffic Control Devices (MUTCD) guides work zone setups.',
      'Visibility, tapers, and buffer spaces are essential.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Work zone hazards',
        bullets: [
          'Impatient or distracted drivers.',
          'Poor sight lines at curves, hills, or intersections.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Set up signs, cones, and tapers according to approved plans.',
          'Use high-visibility garments and lighting at night.',
          'Keep non-essential workers out of live traffic lanes.',
        ],
      },
    ],
    crewDiscussion: [
      'Does our current work zone meet the plan and feel obvious to drivers?',
      'Where are workers most exposed to live traffic today?',
    ],
    tags: ['OSHA Construction', 'Work zones', 'Traffic control'],
  },
  {
    id: makeId('primary', 20),
    focus: FOCUS,
    shortTitle: 'Incident and near-miss learning',
    fullTitle: 'Incident and Near-Miss Learning – OSHA Construction',
    purpose:
      'Use incidents and near-misses to improve systems instead of simply assigning blame.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Repeat near-miss at same location',
      body:
        'A near-miss from falling materials in a stair tower was reported but nothing changed. Weeks later, a similar event injured a worker.',
      lesson:
        'If you do not fix the conditions after a near-miss, the next one may not be a near-miss.',
    },
    keyFactsAndReferences: [
      'Near-misses often involve the same weaknesses that cause serious injuries.',
      'Workers closest to the job usually know why a system failed.',
    ],
    sections: [
      {
        id: 'reporting',
        title: 'Reporting and sharing',
        bullets: [
          'Encourage short, simple near-miss reports from the field.',
          'Share key lessons with everyone affected, not just supervisors.',
        ],
      },
      {
        id: 'improvement',
        title: 'Turning events into improvements',
        bullets: [
          'Look at procedures, layout, tools, and training, not just worker behavior.',
          'Track corrective actions and verify they are working.',
        ],
      },
    ],
    crewDiscussion: [
      'Do people feel safe bringing up near-misses here?',
      'What is one recent incident or near-miss we should learn from today?',
    ],
    tags: ['OSHA Construction', 'Incidents', 'Near-miss', 'Learning'],
  },
];
