import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeGiSecondaryId = (n: number): string =>
  `osha_gi_secondary_${String(n).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_SECONDARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeGiSecondaryId(31),
    focus: FOCUS,
    shortTitle: 'Start-of-shift safety huddles',
    fullTitle:
      'Short Practice – Start-of-Shift Safety Huddles – OSHA General Industry',
    purpose:
      'Encourage short, focused safety huddles that align the crew on hazards and priorities before work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missed communication leads to conflicting work',
      body:
        'One team started maintenance inside a production cell while another team assumed normal operations would resume. Lack of a quick huddle led to confusion and a near-miss when power was nearly restarted.',
      lesson:
        'Two minutes of coordination can prevent hours of incident response.',
    },
    keyFactsAndReferences: [
      'Short pre-job huddles improve awareness of changes, hazards, and roles.',
      'Effective huddles are specific and brief, not generic lectures.',
      'Workers closest to the job often hold the most critical observations.',
    ],
    sections: [
      {
        id: 'key_elements',
        title: 'What a good huddle covers',
        bullets: [
          'Today’s work scope and any unusual tasks.',
          'Main hazards and how they are controlled.',
          'Who is doing what and who needs to be notified before changes.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Keep huddles focused and under 5 minutes when possible.',
          'Invite questions and corrections from anyone on the team.',
          'Update the plan mid-shift if work or conditions change significantly.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we use start-of-shift huddles consistently in your area?',
      'What would make these quick meetings more useful and less repetitive?',
    ],
    tags: ['Safety huddles', 'Communication', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(32),
    focus: FOCUS,
    shortTitle: 'New employee mentoring moments',
    fullTitle:
      'Toolbox Focus – New Employee Mentoring Moments – OSHA General Industry',
    purpose:
      'Encourage experienced workers to coach new employees on real-world hazards that do not show up in manuals.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'New hire steps into high-traffic aisle',
      body:
        'A new employee unfamiliar with PIT routes walked through a high-traffic aisle to save a few steps. No one had explained local traffic patterns during onboarding.',
      lesson:
        'New people do not know what “everyone knows.” Unless we coach them, they learn by trial and error.',
    },
    keyFactsAndReferences: [
      'Injury risk is often higher for new or transferred employees.',
      'Peer coaching and shadowing reduce surprises.',
      'Small daily tips build safe habits faster than long lectures.',
    ],
    sections: [
      {
        id: 'mentoring_spots',
        title: 'Where mentoring makes the biggest difference',
        bullets: [
          'Explaining traffic patterns, high-risk areas, and alarms.',
          'Demonstrating safe shortcuts versus unsafe ones.',
          'Showing how to pause and ask before entering unfamiliar spaces.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Experienced workers take a few minutes each day to coach newer teammates.',
          'New employees are encouraged to ask “why” and speak up when unsure.',
          'Supervisors pair new hires with positive role models, not shortcut-takers.',
        ],
      },
    ],
    crewDiscussion: [
      'If you’re experienced, what do you wish someone had told you on day one?',
      'If you’re newer, what is still unclear about our facility hazards?',
    ],
    tags: ['New employees', 'Mentoring', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(33),
    focus: FOCUS,
    shortTitle: 'Fatigue micro-breaks',
    fullTitle:
      'Micro-Strategy – Fatigue Micro-Breaks and Focus Checks – OSHA General Industry',
    purpose:
      'Reduce errors and incidents by recognizing fatigue and using short micro-breaks to reset focus.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Near-miss at end of long shift',
      body:
        'An operator mis-read a setting near the end of a long overtime shift, causing a near-miss product quality issue and a minor equipment jam.',
      lesson:
        'Fatigue makes smart people clumsy, distracted, and more likely to miss details.',
    },
    keyFactsAndReferences: [
      'Extended shifts and night work increase error rates.',
      'Short breaks restore attention and reduce microsleeps.',
      'Caffeine cannot fully overcome severe sleep debt.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs you are too fatigued for precision work',
        bullets: [
          'Re-reading instructions or labels multiple times.',
          'Forgetting simple steps or losing track mid-task.',
          'Feeling your eyes blur or head nod.',
        ],
      },
      {
        id: 'micro_breaks',
        title: 'Micro-break habits',
        bullets: [
          'Stand, stretch, and reset posture for 30–60 seconds each hour.',
          'Pause complex tasks for a brief focus check when you feel overloaded.',
          'Tell a supervisor if fatigue is affecting your ability to work safely.',
        ],
      },
    ],
    crewDiscussion: [
      'When do you feel most fatigued during your normal shift?',
      'What quick break habits help you reset without losing productivity?',
    ],
    tags: ['Fatigue', 'Human performance', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(34),
    focus: FOCUS,
    shortTitle: 'Micro near-miss storytelling',
    fullTitle:
      'Short Practice – Micro Near-Miss Storytelling – OSHA General Industry',
    purpose:
      'Normalize sharing near-miss stories in a short, non-blaming way so the whole team can learn.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Quiet near-miss never shared',
      body:
        'An employee almost slipped on a wet spot from a condenser drain. He caught himself, wiped it up, and never told anyone. Weeks later, someone else slipped in the same area.',
      lesson:
        'If a learning moment stays in one person’s head, the hazard stays in the facility.',
    },
    keyFactsAndReferences: [
      'Near-miss stories carry practical lessons that stick better than checklists.',
      'A no-blame approach encourages honest reporting.',
      'Short, frequent stories work better than long, rare ones.',
    ],
    sections: [
      {
        id: 'elements',
        title: 'Simple near-miss story template',
        bullets: [
          'What happened (or almost happened).',
          'What caused it or contributed.',
          'What we changed or should change next time.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Share at least one near-miss or good catch in team meetings.',
          'Focus on conditions and systems, not blaming individuals.',
          'Document key near-misses so we can track and trend them.',
        ],
      },
    ],
    crewDiscussion: [
      'What near-miss have you experienced that others could learn from?',
      'How can we make sharing these stories feel safe and useful?',
    ],
    tags: ['Near-miss', 'Reporting', 'Safety culture', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(35),
    focus: FOCUS,
    shortTitle: 'PPE quick self-check',
    fullTitle:
      'Micro-Check – Personal Protective Equipment Self-Inspection – OSHA General Industry',
    purpose:
      'Encourage a fast self-check of PPE condition and suitability at the start of each task.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Cracked face shield fails during grinding',
      body:
        'An employee used a face shield with a fine crack that had been ignored. During grinding, a fragment struck the shield and the crack spread, narrowly avoiding an eye injury.',
      lesson:
        'Old, damaged PPE can create a false sense of security. Looking the part is not the same as being protected.',
    },
    keyFactsAndReferences: [
      'PPE must be selected, worn, and maintained to work as intended.',
      'Scratched, cracked, or contaminated PPE may not provide full protection.',
      'Comfort and fit influence whether PPE is worn correctly.',
    ],
    sections: [
      {
        id: 'self_check',
        title: '30-second PPE self-check',
        bullets: [
          'Eyes: Are lenses clean, unscratched, and impact-rated?',
          'Head: Is your hard hat shell and suspension in good condition and properly adjusted?',
          'Hands: Are gloves intact, dry, and appropriate for the hazard?',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Replace damaged PPE immediately; do not “finish the job” with it.',
          'Ask for alternatives if PPE is not comfortable or does not fit well.',
          'Keep PPE clean and stored in a way that prevents damage.',
        ],
      },
    ],
    crewDiscussion: [
      'What piece of PPE do you notice people neglecting the most?',
      'Do you feel comfortable asking for replacement or different PPE when needed?',
    ],
    tags: ['PPE', 'Self-inspection', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(36),
    focus: FOCUS,
    shortTitle: 'Signs, tags, and floor markings',
    fullTitle:
      'Toolbox Focus – Reading and Respecting Signs, Tags, and Floor Markings – OSHA General Industry',
    purpose:
      'Reinforce that visual cues like signs and floor markings are active controls, not decorations.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Ignored “Do Not Enter” sign during maintenance',
      body:
        'A worker bypassed a “Do Not Enter – Maintenance in Progress” sign to quickly grab a tool. He entered just as a machine was being tested, leading to a near-miss.',
      lesson:
        'If people treat signs as suggestions, they stop working as controls.',
    },
    keyFactsAndReferences: [
      'Signs and floor markings convey critical hazard information at a glance.',
      'Tags on equipment often indicate special conditions (lockout, out-of-service).',
      'Consistency in color and wording helps people react correctly.',
    ],
    sections: [
      {
        id: 'types',
        title: 'Common visuals and what they mean here',
        bullets: [
          'Red or lockout tags: Do not operate or energize.',
          'Yellow lines and markings: Caution areas or aisles.',
          'Posted PPE, speed, or access requirements in certain zones.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Never remove or ignore tags or barricades put in place for safety.',
          'Keep floor markings visible by avoiding storage on top of them.',
          'Report damaged or confusing signs/markings for replacement.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see signs or markings that people tend to ignore?',
      'What markings or signs need improvement to be clearer or more visible?',
    ],
    tags: ['Signs', 'Tags', 'Visual management', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(37),
    focus: FOCUS,
    shortTitle: 'Noise “safe habits” in loud areas',
    fullTitle:
      'Short Focus – Noise “Safe Habits” in Loud Areas – OSHA General Industry',
    purpose:
      'Reinforce daily habits in hearing protection zones that support long-term hearing health.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Earplugs in pocket, not in ears',
      body:
        'A worker in a 95 dBA area kept earplugs in his pocket for quick conversations. Over years, his hearing gradually declined, and he struggled with normal conversations outside work.',
      lesson:
        'Hearing protection only works when it is in place and properly fitted, not nearby.',
    },
    keyFactsAndReferences: [
      'Intermittent use of hearing protection still allows damage over time.',
      'Proper insertion of foam plugs is essential for real attenuation.',
      'Double protection (earplugs + earmuffs) may be needed in very loud areas.',
    ],
    sections: [
      {
        id: 'habits',
        title: 'Noise-safe habits',
        bullets: [
          'Insert hearing protection before entering loud zones, not after.',
          'Use both hands to roll, insert, and hold foam plugs until they expand.',
          'Stay in designated quiet areas for conversations when possible.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Replace dirty or damaged earplugs and cushions promptly.',
          'Report changes in noise levels or ringing in your ears after work.',
          'Encourage coworkers to correct each other when protection is missing.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you consistently wear hearing protection in posted areas?',
      'What makes it hardest to keep hearing protection in place all shift?',
    ],
    tags: ['Noise', 'Hearing conservation', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(38),
    focus: FOCUS,
    shortTitle: 'Line-of-fire in maintenance tasks',
    fullTitle:
      'Toolbox Focus – Line-of-Fire Hazards in Maintenance Tasks – OSHA General Industry',
    purpose:
      'Reduce struck-by and caught-between incidents by re-checking body position before moving parts or tools.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Hand in wrong place during wrenching',
      body:
        'A mechanic pulled hard on a wrench while positioned directly in line with another component. When the fastener broke loose, his hand slammed into a sharp edge, causing a laceration.',
      lesson:
        'The line-of-fire is where force will go when something slips or breaks. If your body is in that line, it will take the hit.',
    },
    keyFactsAndReferences: [
      'Line-of-fire injuries happen when people place body parts where released energy travels.',
      'Maintenance tasks often involve high torque, stored pressure, or gravity.',
      'Small changes in stance or hand position can drastically reduce risk.',
    ],
    sections: [
      {
        id: 'examples',
        title: 'Typical line-of-fire situations',
        bullets: [
          'Pulling on wrenches or pry bars.',
          'Working under suspended or partially supported loads.',
          'Opening pressurized lines or systems.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Step back and ask, “If this slips, where does my hand or body go?”',
          'Use blocks, stands, and supports to control gravity.',
          'Slow down when torque or pressure is high; do not rush those steps.',
        ],
      },
    ],
    crewDiscussion: [
      'What maintenance or troubleshooting task puts you most in the line-of-fire?',
      'How can we change tooling or setup to move your body out of that line?',
    ],
    tags: ['Line-of-fire', 'Maintenance', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(39),
    focus: FOCUS,
    shortTitle: 'Static and bonding during transfers',
    fullTitle:
      'Short Focus – Static Electricity and Bonding During Liquid Transfers – OSHA General Industry',
    purpose:
      'Prevent fires and explosions by controlling static during flammable liquid transfers.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small vapor flash during drum transfer',
      body:
        'An employee poured solvent from one metal container to another without bonding or grounding. A static discharge ignited vapors at the fill point, causing a flash fire and minor burns.',
      lesson:
        'Static discharges are invisible but very real. Proper bonding and grounding keep them from becoming ignition sources.',
    },
    keyFactsAndReferences: [
      'Certain liquids and transfer speeds generate significant static charges.',
      'Bonding equalizes potential between containers; grounding sends charge to earth.',
      'Procedures and hardware must be used consistently, not just for large transfers.',
    ],
    sections: [
      {
        id: 'where',
        title: 'Where static risk shows up',
        bullets: [
          'Transferring flammable liquids between containers or tanks.',
          'Using flexible hoses or plastic funnels with combustible liquids.',
          'Filling non-conductive containers in certain operations.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use bonding clamps and grounding connections as specified in procedures.',
          'Do not defeat or skip clamps to “go faster.”',
          'Report damaged bonding/grounding equipment for repair.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you perform liquid transfers in your area?',
      'Are bonding and grounding steps easy to follow and clearly laid out?',
    ],
    tags: ['Static electricity', 'Bonding', 'Flammable liquids', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(40),
    focus: FOCUS,
    shortTitle: 'Seasonal heat and cold adjustments',
    fullTitle:
      'Toolbox Focus – Seasonal Heat and Cold Stress Adjustments – OSHA General Industry',
    purpose:
      'Adjust work practices and self-care to control heat and cold stress as seasons change.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker overheats on first hot week of the year',
      body:
        'A warehouse employee worked at his normal pace during the first hot week of summer with little water and no breaks. He developed heat exhaustion symptoms and required medical attention.',
      lesson:
        'Bodies need time to adapt to temperature extremes. The first hot or cold days of the season are often the most dangerous.',
    },
    keyFactsAndReferences: [
      'Heat stress and cold stress can affect indoor and outdoor work.',
      'Acclimatization takes several days of gradual exposure.',
      'Hydration, clothing, and pacing affect risk significantly.',
    ],
    sections: [
      {
        id: 'heat',
        title: 'Hot conditions – key actions',
        bullets: [
          'Drink water regularly; do not wait until you are very thirsty.',
          'Take short breaks in cooler areas as needed.',
          'Watch for early signs: headache, dizziness, confusion, or heavy sweating.',
        ],
      },
      {
        id: 'cold',
        title: 'Cold conditions – key actions',
        bullets: [
          'Layer clothing and protect extremities (hands, feet, head).',
          'Stay dry; moisture greatly increases heat loss.',
          'Watch for numbness, shivering, or slurred speech.',
        ],
      },
    ],
    crewDiscussion: [
      'How do temperature extremes affect your job tasks specifically?',
      'What adjustments to pace, breaks, or clothing help you stay safe?',
    ],
    tags: ['Heat stress', 'Cold stress', 'Seasonal', 'OSHA General Industry'],
  },
];
