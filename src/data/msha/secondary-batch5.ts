import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const MSHA_SECONDARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeId('secondary', 41),
    focus: FOCUS,
    shortTitle: 'Quick drill – finding escapeways on the map',
    fullTitle: 'Quick Drill – Finding Escapeways on the Map – MSHA',
    purpose:
      'Reinforce familiarity with primary and alternate escapeways using maps and discussion.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Crew unsure which escapeway to use during drill',
      body:
        'During a scheduled evacuation drill, several miners argued briefly over which direction was “technically” the alternate escapeway before following others. The delay showed gaps in map awareness.',
      lesson:
        'Map knowledge should be muscle memory. Crews must know routes before smoke or panic.',
    },
    keyFactsAndReferences: [
      'Escapeway maps must be accurate and posted where miners can review them.',
      'Primary and alternate escapeways should be reviewed in pre-shift talks.',
    ],
    sections: [
      {
        id: 'exercise',
        title: 'Today’s drill',
        bullets: [
          'Locate your current position on the mine map.',
          'Trace the primary escapeway from here to the surface or fresh air base.',
          'Trace the alternate escapeway and note any key landmarks.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Be able to explain both routes without relying on someone else.',
          'Speak up if any map does not match current conditions underground.',
        ],
      },
    ],
    crewDiscussion: [
      'What parts of our escapeway routes are most confusing or hard to remember?',
      'How could we make maps and lifeline markings clearer for everyone?',
    ],
    tags: ['MSHA', 'Escapeways', 'Drill'],
  },
  {
    id: makeId('secondary', 42),
    focus: FOCUS,
    shortTitle: 'SCSR inspection spot-check',
    fullTitle: 'Short Task – SCSR Inspection Spot-Check – MSHA',
    purpose:
      'Make quick SCSR inspections part of the daily routine.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Damaged case found during casual check',
      body:
        'A miner noticed a deep crack in an SCSR case while walking past a storage rack. The damage had gone unnoticed for weeks until someone took a closer look.',
      lesson:
        'Small, frequent checks catch defects before an emergency reveals them.',
    },
    keyFactsAndReferences: [
      'SCSRs must be maintained in serviceable condition with intact seals and cases.',
      'Everyone who might use an SCSR shares responsibility for noticing defects.',
    ],
    sections: [
      {
        id: 'checklist',
        title: 'What to look at today',
        bullets: [
          'Case integrity – no cracks, holes, or severe damage.',
          'Indicators or seals – not broken, missing, or activated.',
          'Mounting brackets – secure and accessible, not buried in clutter.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Report any suspect SCSR immediately and request a replacement.',
          'Treat SCSRs as life-saving devices, not just belt weight.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are SCSRs stored or worn in your work area?',
      'What would keep you from reporting a questionable SCSR right away?',
    ],
    tags: ['MSHA', 'SCSR', 'Inspection'],
  },
  {
    id: makeId('secondary', 43),
    focus: FOCUS,
    shortTitle: '5-minute equipment leak check',
    fullTitle: '5-Minute Equipment Leak Check – MSHA',
    purpose:
      'Reinforce quick visual and smell checks for leaks during equipment inspections.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small fuel leak caught before night shift',
      body:
        'A mechanic noticed a faint fuel odor during a quick walk-around and found a loose fitting. Tightening it prevented a larger leak and possible fire later in the shift.',
      lesson:
        'Short focused checks prevent big problems. Leaks rarely fix themselves.',
    },
    keyFactsAndReferences: [
      'Leaks of fuel, oil, and hydraulic fluid are both fire and environmental hazards.',
      'MSHA requires mobile equipment to be maintained in safe operating condition.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Today’s 5-minute check',
        bullets: [
          'Walk around the machine looking for drips, wet spots, and stains.',
          'Check under the machine where it is usually parked.',
          'Use smell and sound – fuel, exhaust, or hydraulic whine that seems off.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Tag and report leaks; do not “run it anyway” on a known leak.',
          'Document findings on pre-op or inspection forms.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do leaks most often show up on our fleet?',
      'What stops leaks from being tagged out when people are in a hurry?',
    ],
    tags: ['MSHA', 'Equipment', 'Leaks', 'Inspection'],
  },
  {
    id: makeId('secondary', 44),
    focus: FOCUS,
    shortTitle: 'Spotter communication refresher',
    fullTitle: 'Spotter Communication Refresher – MSHA',
    purpose:
      'Sharpen spotter and operator communication to prevent struck-by incidents.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Hand signals misunderstood near stockpile',
      body:
        'A spotter signaled a loader to back up, but the operator thought he meant to raise the bucket. The confusion resulted in a near-miss with a light vehicle.',
      lesson:
        'Signals must be standard and confirmed. Guessing at hand movements is not acceptable.',
    },
    keyFactsAndReferences: [
      'MSHA stresses the importance of clear communication between equipment operators and spotters.',
      'Standardized signals reduce confusion between crews and contractors.',
    ],
    sections: [
      {
        id: 'standards',
        title: 'Signal basics',
        bullets: [
          'Use agreed standard hand signals or radios, not improvised gestures.',
          'Maintain eye contact when possible and confirm understanding.',
          'Stop equipment if communication is lost or unclear.',
        ],
      },
      {
        id: 'practice',
        title: 'Quick practice',
        bullets: [
          'Review start, stop, left, right, and emergency stop signals.',
          'Discuss how to handle radio failure or interference.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we rely most on spotters at this site?',
      'What can we do to avoid mixed signals between crews?',
    ],
    tags: ['MSHA', 'Spotters', 'Communication', 'Struck-by'],
  },
  {
    id: makeId('secondary', 45),
    focus: FOCUS,
    shortTitle: 'Dump point edge awareness',
    fullTitle: 'Dump Point Edge Awareness – Short Focus – MSHA',
    purpose:
      'Keep dump point edges and berm conditions at the front of operators’ minds.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Soft edge discovered during routine check',
      body:
        'During a quick walk of a dump point, a supervisor found a soft spot near the berm where a truck could have broken through on the next load.',
      lesson:
        'Edges can change quickly. Frequent checks prevent trucks from finding weak spots the hard way.',
    },
    keyFactsAndReferences: [
      'Dump points and berms must be inspected frequently for integrity.',
      'Berms should be high and wide enough to prevent overtravel.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'What to look for',
        bullets: [
          'Cracks, slumps, or fresh breaks near the edge.',
          'Low berm height or gaps where trucks turn.',
          'Soft or wet spots from drainage or recent dumping.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Report any questionable edge conditions before dumping.',
          'Use designated approach angles and dumping procedures.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our highest-risk dump points today?',
      'How can operators get quick feedback on berm problems?',
    ],
    tags: ['MSHA', 'Dump points', 'Berms', 'Ground control'],
  },
  {
    id: makeId('secondary', 46),
    focus: FOCUS,
    shortTitle: 'Housekeeping at fueling and lube areas',
    fullTitle: 'Housekeeping at Fueling and Lube Areas – MSHA',
    purpose:
      'Prevent slips, trips, and fires around fueling and lubrication stations.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Slip in diesel spill near fuel island',
      body:
        'A miner slipped on a thin film of diesel near the fuel island, injuring his knee when he fell.',
      lesson:
        'Fuel and oil on walking surfaces are both a slip hazard and a fire risk. Cleanup cannot wait.',
    },
    keyFactsAndReferences: [
      'Spill control and housekeeping are required at fueling locations.',
      'Absorbents and cleanup tools must be available and used promptly.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Today’s focus areas',
        bullets: [
          'Fuel islands, lube trucks, and bulk tank areas.',
          'Hose reels and connection points where drips occur.',
          'Drainage paths where spills can migrate.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Use drip pans and shut-off valves correctly.',
          'Clean up spills immediately and dispose of waste properly.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we most often see small spills here?',
      'Do we have enough absorbent and tools at fueling points?',
    ],
    tags: ['MSHA', 'Housekeeping', 'Fueling', 'Spills'],
  },
  {
    id: makeId('secondary', 47),
    focus: FOCUS,
    shortTitle: 'Quick check – emergency eyewash and showers',
    fullTitle: 'Quick Check – Emergency Eyewash and Showers – MSHA',
    purpose:
      'Verify that emergency eyewash and showers are accessible, tested, and known to all.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker wastes time finding eyewash station',
      body:
        'After a minor chemical splash, a worker lost valuable seconds searching for the nearest eyewash, which was blocked by stored materials.',
      lesson:
        'In an emergency, access and location must be obvious. Clutter and poor signage add unnecessary harm.',
    },
    keyFactsAndReferences: [
      'Emergency eyewash and showers must be accessible and maintained per applicable standards.',
      'Workers in areas with chemical splash risk must know locations and operation.',
    ],
    sections: [
      {
        id: 'inspection',
        title: 'Today’s verification',
        bullets: [
          'Confirm paths to eyewash and showers are clear.',
          'Check signage visibility and lighting.',
          'Review testing tags or records where applicable.',
        ],
      },
      {
        id: 'knowledge',
        title: 'Knowledge check',
        bullets: [
          'Ask each crew member to point out their nearest eyewash.',
          'Review how long to flush after an exposure.',
        ],
      },
    ],
    crewDiscussion: [
      'Would everyone here know exactly where to go for eyewash right now?',
      'What tends to block or hide our emergency equipment?',
    ],
    tags: ['MSHA', 'Eyewash', 'Chemicals', 'Emergency'],
  },
  {
    id: makeId('secondary', 48),
    focus: FOCUS,
    shortTitle: 'Radio discipline in emergencies',
    fullTitle: 'Radio Discipline in Emergencies – MSHA',
    purpose:
      'Improve radio discipline so critical messages are heard clearly during incidents.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Non-essential chatter blocks mayday call',
      body:
        'During a minor equipment fire, a mayday call was delayed because several operators were talking casually on the same channel.',
      lesson:
        'Radios are lifelines. During emergencies, discipline and silence for command traffic are critical.',
    },
    keyFactsAndReferences: [
      'Clear radio protocols reduce confusion and response time.',
      'Non-essential traffic can mask distress calls.',
    ],
    sections: [
      {
        id: 'protocols',
        title: 'Key radio rules',
        bullets: [
          'Keep routine conversation brief and professional.',
          'If an emergency is declared, stop non-essential traffic immediately.',
          'Repeat back critical instructions to confirm understanding.',
        ],
      },
      {
        id: 'practice',
        title: 'Short practice',
        bullets: [
          'Review the phrase used to declare an emergency on this site.',
          'Discuss which channel(s) command will use during an event.',
        ],
      },
    ],
    crewDiscussion: [
      'What radio habits cause the most frustration or confusion here?',
      'How do we quickly clear a channel when something serious happens?',
    ],
    tags: ['MSHA', 'Radios', 'Communication', 'Emergency'],
  },
  {
    id: makeId('secondary', 49),
    focus: FOCUS,
    shortTitle: 'PPE spot-check – hearing and dust protection',
    fullTitle: 'PPE Spot-Check – Hearing and Dust Protection – MSHA',
    purpose:
      'Reinforce consistent use of hearing and dust protection in high-exposure areas.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“Just a minute” without plugs becomes habit',
      body:
        'A worker routinely skipped hearing protection when walking briefly through a loud crusher area. Over time, “just a minute” became normal, contributing to hearing loss.',
      lesson:
        'Short exposures add up. In high-noise or high-dust zones, PPE must go on every time.',
    },
    keyFactsAndReferences: [
      'MSHA requires hearing conservation programs where noise exceeds limits.',
      'Respirable dust exposure must be controlled with engineering and PPE.',
    ],
    sections: [
      {
        id: 'zones',
        title: 'Today’s focus zones',
        bullets: [
          'Crushers, screens, and mills.',
          'Drilling, blasting preparation, and haul roads.',
          'Any area with posted hearing or dust protection requirements.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Wear required PPE for the entire time you are in the zone.',
          'Replace damaged or ineffective PPE immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Which areas are most commonly entered without full PPE here?',
      'What makes it hard to comply 100 percent of the time?',
    ],
    tags: ['MSHA', 'PPE', 'Hearing protection', 'Dust'],
  },
  {
    id: makeId('secondary', 50),
    focus: FOCUS,
    shortTitle: 'Near-miss quick share',
    fullTitle: 'Near-Miss Quick Share – MSHA',
    purpose:
      'Encourage crews to briefly share and learn from recent near-misses.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Haul truck near-miss on wet ramp',
      body:
        'An operator slid slightly on a wet ramp and had to steer hard to avoid a berm strike. The event was not written up but mentioned informally at lunch.',
      lesson:
        'Near-misses are early warnings. If they stay informal, patterns are missed.',
    },
    keyFactsAndReferences: [
      'Near-miss reporting supports proactive hazard control.',
      'Blame-free sharing encourages honesty and learning.',
    ],
    sections: [
      {
        id: 'sharing',
        title: 'Short crew exercise',
        bullets: [
          'Invite volunteers to briefly describe a recent near-miss.',
          'Focus on conditions and controls, not blaming individuals.',
        ],
      },
      {
        id: 'followup',
        title: 'Follow-up',
        bullets: [
          'Identify one concrete improvement from each example.',
          'Ensure serious patterns are shared with supervision.',
        ],
      },
    ],
    crewDiscussion: [
      'What keeps near-misses from being reported formally?',
      'How can we make sharing these events feel safer and more useful?',
    ],
    tags: ['MSHA', 'Near-miss', 'Reporting', 'Safety culture'],
  },
  {
    id: makeId('secondary', 51),
    focus: FOCUS,
    shortTitle: 'Accountability drill – where would you muster?',
    fullTitle: 'Accountability Drill – Where Would You Muster? – MSHA',
    purpose:
      'Make sure everyone knows their primary and alternate assembly points.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Two miners choose different muster points',
      body:
        'During a site drill, two miners from the same crew ended up at different assembly points because they misunderstood recent changes to the plan.',
      lesson:
        'Muster points must be clearly communicated and reinforced, especially after changes.',
    },
    keyFactsAndReferences: [
      'Emergency plans must include clear assembly points and accountability procedures.',
      'Updates to plans must be communicated to all affected crews.',
    ],
    sections: [
      {
        id: 'review',
        title: 'Review today',
        bullets: [
          'Identify your primary muster point for this shift.',
          'Identify your alternate muster point if the primary is unsafe.',
          'Confirm how headcounts are done and who reports them.',
        ],
      },
      {
        id: 'clarify',
        title: 'Clarify',
        bullets: [
          'Discuss any confusion about locations or routes.',
          'Note any signage or map updates needed.',
        ],
      },
    ],
    crewDiscussion: [
      'Would everyone on our crew choose the same muster point today?',
      'What changes to our assembly signage or maps would help?',
    ],
    tags: ['MSHA', 'Accountability', 'Emergency', 'Muster'],
  },
  {
    id: makeId('secondary', 52),
    focus: FOCUS,
    shortTitle: 'One small improvement commitment',
    fullTitle: 'One Small Safety Improvement Commitment – MSHA',
    purpose:
      'Have each crew member choose one specific, small improvement to make this week.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Simple habit change eliminates recurring issue',
      body:
        'A loader operator committed to always cleaning steps before each shift. Within weeks, slips on that machine dropped to zero.',
      lesson:
        'Small, consistent actions by individuals add up to big safety gains across the operation.',
    },
    keyFactsAndReferences: [
      'Behavior change is most effective when specific, realistic, and owned by the worker.',
      'Crew-level commitments can shift culture over time.',
    ],
    sections: [
      {
        id: 'exercise',
        title: 'Today’s exercise',
        bullets: [
          'Each person identifies one small, concrete safety habit to improve.',
          'Write it down or add it to a personal checklist.',
        ],
      },
      {
        id: 'followup',
        title: 'Follow-up',
        bullets: [
          'Check in next week to see who kept their commitment.',
          'Share what worked and what barriers came up.',
        ],
      },
    ],
    crewDiscussion: [
      'What simple improvements could make your job safer this week?',
      'How can the crew support each other in keeping these commitments?',
    ],
    tags: ['MSHA', 'Safety culture', 'Habits', 'Behavior'],
  },
];
