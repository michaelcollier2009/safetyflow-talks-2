import type { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const makeId = (
  focus: SafetyFocus,
  kind: 'primary' | 'secondary',
  index: number,
): string => {
  const num = String(index + 1).padStart(2, '0');
  return `${focus.toLowerCase()}_${kind}_${num}`;
};

export const OSHA_CONSTRUCTION_SECONDARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 40),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Platform gates and chains',
    fullTitle: 'Quick Focus – Elevated Platform Gates and Chains',
    purpose:
      'Prevent falls from lifts and elevated platforms by enforcing gate and chain use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Chain left open on scissor lift',
      body:
        'A worker riding a scissor lift left the entrance chain unclipped for “quick up and down.” When the lift jolted over a joint, he stumbled toward the open side and barely caught himself.',
      lesson:
        'Gates and chains are part of the fall protection system. Leaving them open turns the guardrail into a trap.',
    },
    keyFactsAndReferences: [
      'Lift guardrails, midrails, and gates must be in place and closed while in use.',
      'Standing on midrails or climbing out defeats the system.',
    ],
    sections: [
      {
        id: 'gate_rules',
        title: 'Gate and chain rules',
        bullets: [
          'Close chains/gates before raising the platform.',
          'Do not ride with access points open.',
          'Report missing or damaged chains/gates immediately.',
        ],
      },
      {
        id: 'behavior',
        title: 'Behavior expectations',
        bullets: [
          'No climbing or sitting on guardrails.',
          'Do not lean far outside the platform to reach work.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you seen lifts used with gates or chains left open?',
      'What would you do if a gate or chain was missing on today’s job?',
    ],
    tags: ['Aerial lifts', 'Fall protection'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 41),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Nail gun safety snapshot',
    fullTitle: 'Toolbox – Nail Gun Safety Snapshot',
    purpose:
      'Reduce puncture and ricochet injuries by tightening how nail guns are handled.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Bump-fire sends nail through hand',
      body:
        'A carpenter used a nail gun in bump-fire mode while installing blocking. The gun bounced and fired a nail through his hand.',
      lesson:
        'Contact-trip modes and sloppy gun control can put nails where hands and bodies are.',
    },
    keyFactsAndReferences: [
      'Sequential-trip triggers reduce unintended discharges compared to bump-fire.',
      'Hands must be kept out of the line of fire behind nailing surfaces.',
    ],
    sections: [
      {
        id: 'setup',
        title: 'Setup and triggers',
        bullets: [
          'Use sequential triggers where possible for better control.',
          'Check guards, triggers, and hoses before use.',
          'Do not bypass or wedge safety devices.',
        ],
      },
      {
        id: 'use_rules',
        title: 'Use rules',
        bullets: [
          'Keep hands away from the back side of the work surface.',
          'Never point a nail gun at yourself or others.',
          'Disconnect air when clearing jams.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are nail guns being used today?',
      'Have you seen unsafe handling that should be corrected right now?',
    ],
    tags: ['Nail guns', 'Tool safety', 'Punctures'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 42),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Stair tower housekeeping',
    fullTitle: 'Quick Focus – Stair Tower Housekeeping',
    purpose:
      'Prevent trips and falls in stair towers by keeping treads and landings clear.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Trip on debris in stairwell',
      body:
        'Workers used a stair tower for material access. Banding, wrap, and small scraps collected on landings. A worker carrying a load tripped and fell down several steps.',
      lesson:
        'Stair towers are lifelines on multistory jobs. Trash and material on treads turns them into fall traps.',
    },
    keyFactsAndReferences: [
      'Stairs and landings must be kept clear of obstructions and debris.',
      'Handrails should be usable at all times, not blocked by stored material.',
    ],
    sections: [
      {
        id: 'no_storage',
        title: 'No-storage zones',
        bullets: [
          'No material or tools stored on treads and landings.',
          'Keep handrails clear for full hand contact.',
          'Assign ownership for stair cleaning each day.',
        ],
      },
      {
        id: 'quick_check',
        title: 'Quick stair check',
        bullets: [
          'Look for loose scraps, cords, and slippery spots.',
          'Remove hazards on the spot; do not step around them.',
        ],
      },
    ],
    crewDiscussion: [
      'What do your main stairs look like right now?',
      'Who owns keeping them clear on this project?',
    ],
    tags: ['Stairs', 'Housekeeping', 'Falls'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 43),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Crane hand signal refresh',
    fullTitle: 'Toolbox – Crane Hand Signal Refresh',
    purpose:
      'Sharpen communication between operator and signal person to prevent mis-moves.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Mixed signals cause sudden swing',
      body:
        'Two workers tried to signal a crane operator at the same time with different directions. The operator followed the wrong signal and slewed the load toward a scaffold.',
      lesson:
        'Cranes cannot read minds. One qualified signal person and clear signals keep everyone in sync.',
    },
    keyFactsAndReferences: [
      'A single, designated signal person avoids confusion.',
      'Standard hand signals should be known and used by both parties.',
    ],
    sections: [
      {
        id: 'roles',
        title: 'Signal person role',
        bullets: [
          'Only one person gives standard signals to the operator.',
          'Signals are clear, deliberate, and visible.',
          'Stop signal can come from anyone.',
        ],
      },
      {
        id: 'practice',
        title: 'Practice and expectations',
        bullets: [
          'Review key hand signals before critical picks.',
          'Use radios as backup, not as a replacement for clear signals.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is the designated signal person for today’s crane work?',
      'Do they and the operator agree on the signals being used?',
    ],
    tags: ['Cranes', 'Signaling', 'Communication'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 44),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Rigging hardware check',
    fullTitle: 'Quick Focus – Rigging Hardware Inspection',
    purpose:
      'Catch bad hooks, shackles, and slings before they go into a lift.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Cracked shackle found during pre-lift check',
      body:
        'Before a heavy pick, a rigger inspected the shackles and found a hairline crack near the pin. The shackle was removed from service and replaced.',
      lesson:
        'Small defects in rigging hardware can become big failures under load. Inspection is non-negotiable.',
    },
    keyFactsAndReferences: [
      'Hooks, shackles, and slings must be inspected before use.',
      'Bent, cracked, or deformed hardware must be removed from service.',
    ],
    sections: [
      {
        id: 'hardware',
        title: 'Hardware inspection points',
        bullets: [
          'Look for cracks, distortions, and bent components.',
          'Check latch function on hooks if required.',
          'Verify markings/ratings are legible where needed.',
        ],
      },
      {
        id: 'slings',
        title: 'Sling inspection',
        bullets: [
          'Inspect wire rope and synthetic slings for kinks, broken wires, cuts, or heat damage.',
          'Tag out slings with questionable damage; do not “try them once.”',
        ],
      },
    ],
    crewDiscussion: [
      'Who inspects rigging before each pick on this job?',
      'Where do tagged-out slings and hardware go?',
    ],
    tags: ['Rigging', 'Cranes', 'Lifting'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 45),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Backing alarms and radios',
    fullTitle: 'Toolbox – Backing Alarms and Radio Use',
    purpose:
      'Improve controls around backing vehicles and equipment to prevent run-overs.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Driver trusts alarm but misses spotter call',
      body:
        'A truck backed into a congested area using only its alarm. A spotter tried to shout over the noise but was not on the radio. The truck nearly struck stacked materials.',
      lesson:
        'Alarms attract attention, but real control comes from planned communication and spotters.',
    },
    keyFactsAndReferences: [
      'Backup alarms are one layer of protection, not the only control.',
      'Radios and spotters make backing movements more controlled.',
    ],
    sections: [
      {
        id: 'backing_plan',
        title: 'Backing plan basics',
        bullets: [
          'Use spotters in tight or congested areas.',
          'Agree on radio channel and plain-language commands.',
          'Stop backing if you lose contact or visibility.',
        ],
      },
      {
        id: 'crew_expectations',
        title: 'Crew expectations',
        bullets: [
          'Stay out of blind spots and behind vehicles when they are moving.',
          'Do not walk between a backing unit and a fixed object.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is backing most frequent on this project?',
      'How can we improve spotter/radio use in those areas today?',
    ],
    tags: ['Backing', 'Vehicles', 'Spotters'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 46),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Simple lockout/tagout case',
    fullTitle: 'Quick Focus – Simple Lockout/Tagout Case',
    purpose:
      'Remind crews that unexpected energy can still be deadly on “simple” tasks.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Circuit re-energized while work continued',
      body:
        'An electrician shut off a breaker but did not lock or tag it. Someone else, not knowing work was in progress, turned it back on. The worker received a shock.',
      lesson:
        'If something can be turned back on, it needs to be locked, tagged, and tested before touch.',
    },
    keyFactsAndReferences: [
      'Stored energy includes electrical, hydraulic, pneumatic, and mechanical sources.',
      'Lockout/tagout procedures prevent unexpected start-up.',
    ],
    sections: [
      {
        id: 'basics',
        title: 'Basic steps',
        bullets: [
          'Identify all energy sources for the equipment.',
          'Shut down, isolate, lock, and tag per procedure.',
          'Verify zero energy before contacting parts.',
        ],
      },
      {
        id: 'field_rules',
        title: 'Field rules',
        bullets: [
          'Do not remove someone else’s lock or tag.',
          'Stop work if you find equipment mid-repair but energized.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we working near live systems or equipment today?',
      'Who owns the lockout/tagout for those tasks?',
    ],
    tags: ['Lockout/tagout', 'Energy control', 'Electrical'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 47),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Chemical labels and SDS',
    fullTitle: 'Toolbox – Chemical Labels and SDS Basics',
    purpose:
      'Make sure workers know how to read a label and where to find safety data sheets.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Unknown cleaner causes skin burn',
      body:
        'A worker used an un-labeled container of “cleaner” to wash forms. The chemical caused skin irritation and burns. No one knew what it was or where the SDS was located.',
      lesson:
        'Without labels and SDS, you are guessing at hazards and first aid.',
    },
    keyFactsAndReferences: [
      'Globally Harmonized System (GHS) labels use standardized pictograms and hazard statements.',
      'SDS provide detailed information on hazards, PPE, and first aid.',
    ],
    sections: [
      {
        id: 'labels',
        title: 'Label basics',
        bullets: [
          'Do not use chemicals in un-labeled containers.',
          'Read pictograms and hazard statements before use.',
          'Keep labels clean and legible.',
        ],
      },
      {
        id: 'sds_access',
        title: 'SDS access',
        bullets: [
          'Know where SDS are stored or how to access them digitally.',
          'Review PPE and first aid sections for new products.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are SDS kept for this project?',
      'Do we have any un-labeled spray bottles or containers that need to be fixed today?',
    ],
    tags: ['Chemicals', 'SDS', 'HazCom'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 48),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'First aid and emergency drill',
    fullTitle: 'Quick Drill – First Aid and Emergency Contacts',
    purpose:
      'Make sure everyone knows what to do and who to call when something goes wrong.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Minutes lost looking for address',
      body:
        'After an injury, workers called 911 but did not know the exact address or gate to direct responders. Precious minutes were lost.',
      lesson:
        'In an emergency you will not have time to Google the job address. You must know it ahead of time.',
    },
    keyFactsAndReferences: [
      'Clear emergency information saves time when seconds matter.',
      'First aid kits and trained responders should be identified and accessible.',
    ],
    sections: [
      {
        id: 'info',
        title: 'Key information everyone should know',
        bullets: [
          'Site address and nearest cross street.',
          'Best gate or entrance for EMS to use.',
          'Who is first aid trained on this site.',
        ],
      },
      {
        id: 'kits',
        title: 'First aid kits',
        bullets: [
          'Know locations of first aid kits and AEDs if available.',
          'Report low supplies or missing items.',
        ],
      },
    ],
    crewDiscussion: [
      'If someone was hurt right now, who would call and what address would they give?',
      'Who on this crew has first aid/CPR training?',
    ],
    tags: ['First aid', 'Emergency response'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 49),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'New worker expectations',
    fullTitle: 'Toolbox – New Worker and Short-Service Worker Expectations',
    purpose:
      'Protect new or short-service workers by setting clear expectations and mentorship.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'New hire sent alone on high-risk task',
      body:
        'A new worker with one week on the job was sent alone to cut openings in a deck near an edge. He did not fully understand the fall protection plan and worked unprotected until stopped.',
      lesson:
        'New workers do not know your site rules or shortcuts yet. They need closer oversight.',
    },
    keyFactsAndReferences: [
      'Short-service workers have higher injury rates on many projects.',
      'Mentoring and pairing with experienced workers reduce that risk.',
    ],
    sections: [
      {
        id: 'expectations',
        title: 'Expectations for new workers',
        bullets: [
          'Ask questions if unsure – no penalty.',
          'Stop and get clarity before starting higher-risk tasks.',
          'Follow your mentor or foreman’s guidance on PPE and procedures.',
        ],
      },
      {
        id: 'crew_role',
        title: 'Crew role',
        bullets: [
          'Experienced workers watch out for new hires on their crew.',
          'Supervisors avoid sending new workers alone on high-risk tasks.',
        ],
      },
    ],
    crewDiscussion: [
      'Who on this crew is new to the company or site?',
      'What extra help or coaching do they need for today’s tasks?',
    ],
    tags: ['New workers', 'Training', 'Supervision'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 50),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Vehicle parking and chocking',
    fullTitle: 'Quick Focus – Vehicle Parking and Chocking',
    purpose:
      'Prevent roll-aways and surprise movement by tightening parking habits.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Truck slowly rolls during unloading',
      body:
        'A flatbed was parked on a slight grade without chocks. As material was off-loaded, the truck slowly rolled, pinching a worker between the bumper and a stack.',
      lesson:
        'Parking brakes sometimes need help. Chocks and wheel blocks are cheap insurance.',
    },
    keyFactsAndReferences: [
      'Parking on grades increases roll-away risk.',
      'Chocks or wheel blocks add redundancy to parking brakes.',
    ],
    sections: [
      {
        id: 'parking_rules',
        title: 'Parking rules',
        bullets: [
          'Set parking brakes every time.',
          'Use wheel chocks where there is a slope or loading/unloading.',
          'Do not park in front of doors, gates, or emergency access.',
        ],
      },
      {
        id: 'crew_actions',
        title: 'Crew actions',
        bullets: [
          'Stop work if a parked vehicle begins to move unexpectedly.',
          'Report recurring brake or roll issues for repair.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do trucks and trailers park for loading on this job?',
      'Do we have chocks available and are they actually used?',
    ],
    tags: ['Vehicles', 'Roll-away', 'Parking'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 51),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'After-hours and weekend work',
    fullTitle: 'Toolbox – After-Hours and Weekend Work Planning',
    purpose:
      'Address the extra risks when crews work with reduced staffing or support.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Weekend work without full support',
      body:
        'A small crew worked on a weekend to “catch up.” Key supervisors and safety staff were off site, and emergency contacts were not updated. When an injury occurred, there was confusion about who to call.',
      lesson:
        'Off-shift work can strip away normal layers of support. The plan must fill that gap before work starts.',
    },
    keyFactsAndReferences: [
      'Staffing, supervision, and emergency coverage may be different on off-hours.',
      'Pre-planning is required to maintain equivalent protection.',
    ],
    sections: [
      {
        id: 'planning',
        title: 'Planning questions',
        bullets: [
          'Who is in charge on site after hours?',
          'How will emergencies be handled (contacts, gate access)?',
          'What tasks should not be done without full support?',
        ],
      },
      {
        id: 'crew_rules',
        title: 'Crew rules',
        bullets: [
          'Do not start high-risk work without a clear after-hours plan.',
          'Communicate start/stop times and head counts to supervision.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any off-hours or weekend work coming up?',
      'What changes are needed to keep that work as safe as regular shifts?',
    ],
    tags: ['After-hours work', 'Planning', 'Supervision'],
  },
];
