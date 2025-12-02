import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_CONSTRUCTION';

export const OSHA_CONSTRUCTION_PRIMARY_BATCH1: TrainingTemplate[] = [
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_001',
    focus: FOCUS,
    shortTitle: 'OSHA roles, rights & reporting',
    fullTitle:
      'OSHA roles, worker rights, and how to report unsafe conditions',
    purpose: `Set the foundation for every crew member to understand OSHA's role, basic worker rights, employer responsibilities, and how to speak up or report hazards without fear of retaliation.`,
    openingStory: {
      heading: 'Case file – “Nothing changes if no one speaks up.”',
      caseTitle: 'Crew ignored repeated complaints about missing guardrails',
      body: `On a commercial build, a carpenter noticed that guardrails were missing along a mezzanine opening. He mentioned it to his foreman twice but nothing changed. One week later, a laborer stepped back while carrying materials and fell 10 feet, fracturing his back. During the OSHA investigation, it came out that workers did not know they could directly call OSHA or use the company safety hotline when issues weren’t fixed.`,
      lesson:
        'Everyone on site has the right and responsibility to speak up. If a hazard is not corrected through normal channels, workers still have protections and options to report unsafe conditions.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 – Safety and Health Regulations for Construction',
      'Workers have the right to a workplace free from recognized hazards.',
      'Employees may report hazards or injuries without retaliation.',
      'Employers must provide training, PPE, and a way to report concerns.',
      'OSHA inspections can be triggered by serious incidents or complaints.',
    ],
    sections: [
      {
        id: 'OC_PB1_T1_S1',
        title: 'Who is OSHA and what do they do?',
        bullets: [
          'OSHA sets and enforces safety standards for construction work.',
          'They perform inspections, investigate incidents, and issue citations.',
          'Their goal is prevention – keeping workers from being killed or injured.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_001',
        title: 'Worker rights on every job',
        bullets: [
          'To receive training in a language and vocabulary you understand.',
          'To see written safety programs, SDS, and injury/illness records.',
          'To refuse work that is immediately dangerous to life or health.',
          'To report hazards or injuries without fear of losing your job.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_002',
        title: 'Employer responsibilities',
        bullets: [
          'Provide a workplace free from recognized hazards (“General Duty Clause”).',
          'Follow OSHA standards and correct hazards promptly.',
          'Provide required PPE at no cost where standards require it.',
          'Record and report serious injuries, hospitalizations, and fatalities.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_003',
        title: 'How to report unsafe conditions',
        bullets: [
          'Start with your foreman or supervisor and document what you reported.',
          'Use company safety hotlines or reporting apps when available.',
          'If serious hazards are ignored, workers can contact OSHA directly.',
          'Retaliation for reporting safety concerns is illegal.',
        ],
      },
    ],
    crewDiscussion: [
      'If you saw a serious hazard today and your foreman ignored it, what would you realistically do next?',
      'Does everyone here know how to report a concern inside our company?',
      'What are signs that a jobsite “doesn’t want to hear” about safety – and how do we push past that?',
      'How can supervisors make it easier, not harder, for workers to speak up?',
    ],
    tags: ['OSHA basics', 'Worker rights', 'Reporting', 'Leadership'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_002',
    focus: FOCUS,
    shortTitle: 'PPE fundamentals',
    fullTitle:
      'Personal protective equipment (PPE) – selection, use, and enforcement',
    purpose: `Reinforce that PPE is the last line of defense, not the first, and ensure crews consistently select, wear, and maintain the right protection for eyes, head, hands, feet, and hearing on every task.`,
    openingStory: {
      heading: 'Case file – Eye injury from “just one quick cut”',
      caseTitle: 'Worker skips safety glasses for a fast grinder cut',
      body: `A carpenter grabbed a handheld grinder to “clean up one quick edge” and didn’t bother to put on his safety glasses. A fragment of metal went directly into his eye. He required emergency surgery and missed months of work. The incident report listed “PPE not worn” – but the real issue was a culture where skipping PPE for quick tasks was tolerated.`,
      lesson:
        'Most serious PPE injuries happen on “quick tasks.” PPE must be non-negotiable and built into habits, not optional or based on convenience.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart E – Personal Protective and Life Saving Equipment',
      'PPE does not remove the hazard – it lessens the impact when controls fail.',
      'Common missing PPE: eye protection, cut-resistant gloves, hearing protection.',
      'Employers must provide most required PPE at no cost to workers.',
    ],
    sections: [
      {
        id: 'OC_PB1_T2_S1',
        title: 'Hierarchy of controls – PPE is last',
        bullets: [
          'First: eliminate or substitute the hazard where possible.',
          'Second: use engineering and administrative controls (guards, scheduling, training).',
          'Finally: PPE protects when other controls cannot fully remove the risk.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_004',
        title: 'Core PPE on construction sites',
        bullets: [
          'ANSI-approved hard hat worn brim forward and not modified.',
          'Safety glasses with side shields; face shields over glasses for grinding.',
          'High-visibility vest or shirt when working around equipment or traffic.',
          'Work boots with slip-resistant soles; toe protection where required.',
          'Task-appropriate gloves – cut-resistant, chemical-resistant, impact, etc.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_005',
        title: 'Fit, condition, and enforcement',
        bullets: [
          'PPE that is dirty, scratched, torn, or poorly fitting will not protect properly.',
          'Supervisors must enforce PPE rules consistently – no favorites, no exceptions.',
          'Workers should inspect PPE at the start of each shift and request replacements early.',
          'Store PPE in clean, dry locations to extend life and keep it ready.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_006',
        title: 'Hearing protection and long-term damage',
        bullets: [
          'Hearing loss is permanent and often painless as it develops.',
          'Use earplugs or earmuffs when tools or equipment make it hard to talk at arm’s length.',
          'Fit earplugs correctly – rolled, inserted, and held in place to seal.',
        ],
      },
    ],
    crewDiscussion: [
      'What PPE do we tend to “skip” on this crew when we’re in a hurry?',
      'Where can we store extra PPE so it’s always within reach when tasks change?',
      'How should we handle it if we see a coworker repeatedly ignoring PPE rules?',
    ],
    tags: ['PPE', 'Eyes', 'Hands', 'Hearing', 'Culture'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_003',
    focus: FOCUS,
    shortTitle: 'Housekeeping & material storage',
    fullTitle:
      'Housekeeping, material storage, and slip/trip hazard prevention',
    purpose: `Prevent slip, trip, and struck-by injuries by keeping walkways, work areas, and material storage organized, stable, and clear.`,
    openingStory: {
      heading: 'Case file – Trip over off-cut leads to fractured wrist',
      caseTitle: 'Small debris in walkway becomes a big injury',
      body: `On a multi-story renovation, electricians were running conduit in a corridor. Short PVC and EMT off-cuts were left scattered in the walkway. A laborer carrying a box of tile stepped on an off-cut, slipped, and fell forward onto his outstretched hands, fracturing his wrist. The incident cost the project three days of shutdown and multiple OSHA recordables in the same area.`,
      lesson:
        'Poor housekeeping sends a message that risk is acceptable. Small debris creates real injuries, especially when combined with carrying loads or working at heights.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.25 – Housekeeping',
      'Slips, trips, and falls are a leading cause of lost-time injuries on jobsites.',
      'Cluttered work areas also slow down production and emergency response.',
    ],
    sections: [
      {
        id: 'OC_PB1_T3_S1',
        title: 'Daily housekeeping expectations',
        bullets: [
          'Keep main access paths, stairs, and exits clear at all times.',
          'Clean as you go – don’t wait for the end of shift.',
          'Use debris boxes or carts instead of throwing scraps on the floor.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_007',
        title: 'Material staging and stacking',
        bullets: [
          'Stack materials stable, no leaning bundles into walkways.',
          'Band or shrink-wrap loose products when possible.',
          'Keep heavy items low and close to the work area to reduce manual lifting.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_008',
        title: 'Weather, lighting, and temporary surfaces',
        bullets: [
          'Wet, muddy, or icy surfaces increase slip risk – address them, don’t walk through.',
          'Provide lighting in all travel paths and stairways – dark areas hide hazards.',
          'Use traction mats or grating for high-traffic muddy zones.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_009',
        title: 'Ownership and accountability',
        bullets: [
          'Each trade is responsible for their own mess – but everyone can pick up trash.',
          'Supervisors should walk paths several times per day and correct issues immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our worst housekeeping trouble spots on this project?',
      'What quick fixes (cans, carts, mats) can we add this week to improve them?',
      'How will we hold each other accountable for “clean as you go”?',
    ],
    tags: ['Housekeeping', 'Trips', 'Material storage'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_004',
    focus: FOCUS,
    shortTitle: 'Ladders – setup & use',
    fullTitle:
      'Portable ladders – inspection, setup, and safe climbing practices',
    purpose: `Reduce falls and over-reach incidents from portable ladders by reinforcing inspection, angle, tie-off, and three-point contact requirements.`,
    openingStory: {
      heading: 'Case file – Ladder slides out on smooth floor',
      caseTitle: 'Painter rides ladder down and fractures ankle',
      body: `A painter set a 10-ft extension ladder on a smooth concrete slab to cut in around ductwork. The bottom was not secured and no one was footing the ladder. As he reached sideways to the last bit of wall, the feet slid out and he rode the ladder down, fracturing his ankle and bruising his ribs.`,
      lesson:
        'Most ladder falls are from 6–10 feet and often involve incorrect setup or over-reach, not just height work.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.1053 – Ladders',
      'Maintain 3-point contact (two hands and a foot, or two feet and a hand).',
      'Set extension ladders at 4:1 angle and extend 3 feet above landing.',
      'Never stand on the top cap or top step of a step ladder.',
    ],
    sections: [
      {
        id: 'OC_PB1_T4_S1',
        title: 'Pre-use inspection',
        bullets: [
          'Check side rails, rungs, feet, and hardware for damage.',
          'Look for oil, mud, or slippery buildup on rungs.',
          'Remove damaged ladders from service – tag and report them.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_010',
        title: 'Proper setup and angle',
        bullets: [
          'Use the 4:1 rule: 1 foot out for every 4 feet up.',
          'Set feet on a firm, level surface – no bricks, buckets, or loose fill.',
          'Tie off the top when possible; have a helper foot the base in high-risk areas.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_011',
        title: 'Climbing and working from ladders',
        bullets: [
          'Face the ladder and keep your belt buckle between the side rails.',
          'Use tool belts or hoist tools – never carry heavy or bulky loads in your hands.',
          'Do not move or “walk” a ladder while you are on it.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_012',
        title: 'When a ladder is the wrong choice',
        bullets: [
          'Long-duration work in one spot – use a platform or scaffold instead.',
          'Tasks requiring heavy tools or awkward body positions.',
          'Areas with high pedestrian or equipment traffic.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see the most ladder shortcuts on this project?',
      'What are examples of tasks we should move from ladders to platforms or lifts?',
      'Who has the authority to tag a ladder out of service if it looks unsafe?',
    ],
    tags: ['Ladders', 'Falls', 'Access equipment'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_005',
    focus: FOCUS,
    shortTitle: 'Scaffolds & mobile platforms',
    fullTitle:
      'Basic scaffold and mobile platform safety – access, decking, and guardrails',
    purpose: `Prevent falls and collapses from scaffolds and rolling towers by focusing on planking, guardrails, access, and movement rules.`,
    openingStory: {
      heading: 'Case file – Missing mid-rail leads to serious fall',
      caseTitle: 'Worker steps back into open side of interior scaffold',
      body: `During an interior build-out, a drywall finisher was taping above a door frame on a rolling scaffold. The top rail was installed but the mid-rail had been removed to hoist materials and never replaced. As he stepped back to look at his work, his foot slipped under the top rail and he fell through the gap, landing on the slab and suffering multiple fractures.`,
      lesson:
        'Guardrails must be complete and continuous – missing components turn safe platforms into fall hazards.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart L – Scaffolds',
      'Platforms 10 ft or more above a lower level generally require guardrails or fall protection.',
      'Decking must be fully planked with no large gaps.',
      'Only trained workers may erect, modify, or dismantle scaffolds.',
    ],
    sections: [
      {
        id: 'OC_PB1_T5_S1',
        title: 'Platform and guardrail requirements',
        bullets: [
          'Fully deck all working levels; no missing planks or big gaps.',
          'Top rail, mid-rail, and toe-board where required by height and exposure.',
          'Do not climb cross-braces; use built-in ladders or stair units.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_013',
        title: 'Rolling scaffold rules',
        bullets: [
          'Lock casters before climbing or working.',
          'Do not move the scaffold with workers or materials on the platform.',
          'Watch overhead obstructions and power lines before moving.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_014',
        title: 'Inspection and modification',
        bullets: [
          'Inspect connections, pins, planks, and casters daily.',
          'Only competent persons may alter scaffold height, components, or ties.',
          'Tag systems (“green/yellow/red”) help communicate scaffold status.',
        ],
      },
    ],
    crewDiscussion: [
      'What scaffold shortcuts have we seen that “almost” led to falls?',
      'Who is our competent person for scaffold changes on this project?',
      'How can we make it easier to keep guardrails and planks in place instead of removing them?',
    ],
    tags: ['Scaffolds', 'Guardrails', 'Falls'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_006',
    focus: FOCUS,
    shortTitle: 'Fall protection essentials',
    fullTitle:
      'Fall protection on roofs, edges, openings, and leading edges',
    purpose: `Reinforce the 6-foot rule for falls in construction and identify practical controls: guardrails, covers, PFAS, and safe access.`,
    openingStory: {
      heading: 'Case file – Fall through unmarked floor opening',
      caseTitle: 'Laborer backs into uncovered shaft opening',
      body: `On a multi-story structure, a small floor opening had been cut for future mechanical penetrations. The cover was removed to stage material and never replaced. No guardrails, warning lines, or markings were present. A laborer backing a loaded cart stepped into the opening and fell more than 12 feet onto the floor below.`,
      lesson:
        'Every opening or edge must be guarded, covered, or controlled. People naturally back up, step aside, and lose track of where openings are.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart M – Fall Protection',
      'In most construction situations, fall protection is required at 6 ft or more.',
      'Common controls: guardrails, hole covers, personal fall arrest systems (PFAS).',
      'Hole covers must be secure and labeled “HOLE” or “COVER.”',
    ],
    sections: [
      {
        id: 'OC_PB1_T6_S1',
        title: 'Where fall protection is required',
        bullets: [
          'Unprotected sides and edges at or above 6 ft.',
          'Floor holes, roof openings, elevator shafts, and skylights.',
          'Leading edges where new slabs or roofs are being poured.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_015',
        title: 'Types of protection and how we use them',
        bullets: [
          'Guardrails with top, mid, and toe-board where needed.',
          'PFAS: full-body harness, lanyard or SRL, anchored to approved point.',
          'Covers that support twice the expected load and are secured from movement.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_016',
        title: 'Harness fit and inspection basics',
        bullets: [
          'Inspect webbing, stitching, D-rings, and labels before each use.',
          'Adjust straps snug – chest, legs, and shoulders must be secure.',
          'Remove any harness involved in a fall from service immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our highest fall-risk areas on this project right now?',
      'Do we have clear rules for who must be tied off and when?',
      'What usually gets in the way of using fall protection correctly – and how do we fix that?',
    ],
    tags: ['Fall protection', 'Edges', 'Openings', 'PFAS'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_007',
    focus: FOCUS,
    shortTitle: 'Trenching & excavation basics',
    fullTitle:
      'Trenching and excavation – soil, sloping, shielding, and access',
    purpose: `Prevent cave-ins, struck-by incidents, and utility hits in excavations and trenches by highlighting soil, protective systems, access, and inspections.`,
    openingStory: {
      heading: 'Case file – Partial cave-in buries worker up to his chest',
      caseTitle: 'Spoil pile and bucket parked too close to trench edge',
      body: `A crew was installing utilities in an 8-ft trench. Spoil piles and an excavator bucket were kept within a couple of feet of the edge. The competent person had not checked soil conditions after overnight rain. As a worker was placing pipe in the trench, the wall gave way, burying him up to his chest and pinning his legs. He survived but with permanent injuries.`,
      lesson:
        'Soil conditions can change in hours. Protective systems, access, and spoil placement must be reevaluated daily and after weather changes.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart P – Excavations',
      'Cave-ins are a leading cause of fatalities in trenching work.',
      'Protective system generally required at 5 ft depth or more unless stable rock.',
      'A competent person must inspect excavations daily and after weather events.',
    ],
    sections: [
      {
        id: 'OC_PB1_T7_S1',
        title: 'Hazards in and around trenches',
        bullets: [
          'Cave-ins and engulfment from unstable soil.',
          'Struck-by from equipment operating near edges.',
          'Falls into open excavations.',
          'Underground utility strikes (gas, electric, communications).',
        ],
      },
      {
        id: 'OC_PB1X_SEC_017',
        title: 'Protective systems',
        bullets: [
          'Sloping or benching according to soil type.',
          'Shoring or trench boxes installed and used as designed.',
          'No one beneath suspended loads or buckets.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_018',
        title: 'Access, egress, and spoil control',
        bullets: [
          'Ladders located so workers never travel more than 25 ft to exit.',
          'Spoil piles and equipment kept at least 2 ft back from the edge.',
          'Barricades or covers around trenches in public or high-traffic areas.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is our competent person for trenching on this job?',
      'How do we handle pressures to “just jump in and get it done” when protection is not ready?',
      'What are the rules for ladders and spoil piles on our sites?',
    ],
    tags: ['Excavation', 'Trenching', 'Cave-in', 'Underground utilities'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_008',
    focus: FOCUS,
    shortTitle: 'Electrical & cords',
    fullTitle:
      'Temporary electrical, cords, and GFCI protection on jobsites',
    purpose: `Prevent shocks, burns, and fires from damaged cords, improper connections, and missing GFCI protection in wet or rough construction environments.`,
    openingStory: {
      heading: 'Case file – Shock from damaged extension cord',
      caseTitle: 'Wet extension cord with missing ground prong',
      body: `A laborer using a corded drill stood on damp ground outside a structure. The extension cord had the ground prong broken off and outer insulation nicked. When the drill triggered, he felt a strong shock and dropped to his knees. He was lucky – the next worker might not be.`,
      lesson:
        'Damaged cords and missing GFCI protection turn ordinary tools into deadly equipment, especially around moisture and metal.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart K – Electrical',
      'Use GFCI protection or an assured equipment grounding conductor program.',
      'Inspect all cords, plugs, and tools daily.',
      'Never defeat ground pins or use “cheater” plugs.',
    ],
    sections: [
      {
        id: 'OC_PB1_T8_S1',
        title: 'Daily cord and tool inspection',
        bullets: [
          'Check insulation for cuts, nicks, or exposed conductors.',
          'Ensure ground prongs are intact and plugs are not loose or cracked.',
          'Tag and remove damaged cords and tools from service immediately.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_019',
        title: 'GFCI protection',
        bullets: [
          'Use GFCI receptacles or in-line GFCI devices for all 120-V circuits in damp or outdoor locations.',
          'Test GFCIs before use using the built-in test button.',
          'Do not bypass GFCIs because they “trip too much” – find and fix the cause.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_020',
        title: 'Routing cords and temporary power',
        bullets: [
          'Keep cords out of water, traffic paths, and pinch points.',
          'Hang cords when possible instead of running across floors.',
          'Use rated cord size for the load and distance to prevent overheating.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see the worst cord problems on this project?',
      'Do we know where our GFCI-protected outlets are on every level?',
      'How should we mark or store damaged cords so they cannot be reused?',
    ],
    tags: ['Electrical', 'Cords', 'GFCI', 'Shock'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_009',
    focus: FOCUS,
    shortTitle: 'Struck-by & caught-between',
    fullTitle:
      'Struck-by and caught-between hazards from vehicles, loads, and equipment',
    purpose: `Reduce struck-by and caught-between injuries around mobile equipment, swinging loads, and tight work areas.`,
    openingStory: {
      heading: 'Case file – Backing truck pins worker against column',
      caseTitle: 'No spotter in congested delivery area',
      body: `A flatbed truck was backing into a tight loading space. Multiple trades were working in the same corridor. Without a spotter, the driver lost sight of a laborer carrying materials. The truck backed the worker into a column, crushing his pelvis.`,
      lesson:
        'Equipment and people cannot safely share tight spaces without planning, spotters, and clear communication.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart O – Motor Vehicles, Mechanized Equipment',
      'Four major struck-by types: flying, falling, swinging, and rolling objects.',
      'Spotters must be trained, dedicated, and in clear view of the operator.',
    ],
    sections: [
      {
        id: 'OC_PB1_T9_S1',
        title: 'Common struck-by scenarios on our sites',
        bullets: [
          'Backing trucks or equipment with limited visibility.',
          'Loads swinging from cranes, forklifts, or telehandlers.',
          'Falling materials from elevated work areas or forklifts.',
          'Tools or debris dropped from scaffolds or roofs.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_021',
        title: 'Traffic control and exclusion zones',
        bullets: [
          'Use barricades, cones, or tape to separate people from equipment routes.',
          'Establish and respect “no-go” zones under loads and around equipment swing radius.',
          'Spotters should use agreed-upon hand signals and stay in operator’s line of sight.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_022',
        title: 'Caught-between prevention',
        bullets: [
          'Keep body out of pinch points between equipment and fixed objects.',
          'Never work between a backing vehicle and a wall or column.',
          'Block or crib raised loads before working underneath.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our most dangerous vehicle or equipment pinch points?',
      'How do we assign and identify spotters during busy deliveries?',
      'What habits do we need to change to stop walking behind or beside moving equipment?',
    ],
    tags: ['Struck-by', 'Caught-between', 'Equipment', 'Traffic control'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_010',
    focus: FOCUS,
    shortTitle: 'Hand & power tool safety',
    fullTitle:
      'Hand and power tools – guards, triggers, and safe handling',
    purpose: `Prevent lacerations, amputations, eye injuries, and kickback incidents by focusing on guards, triggers, and basic tool discipline.`,
    openingStory: {
      heading: 'Case file – Finger amputation on unguarded saw',
      caseTitle: 'Blade guard tied back for “better visibility”',
      body: `On a framing crew, a circular saw’s lower blade guard had been wired back because it “kept catching on the wood.” While ripping a board, the saw kicked back and the worker’s hand slid forward into the exposed blade, amputating two fingers. The guard had been tied back for weeks without correction.`,
      lesson:
        'Guards and safety devices are there because someone was killed or injured before. Bypassing them transfers that risk to you and your crew.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart I & Subpart K – Hand and Power Tools',
      'Never remove or bypass guards, deadman switches, or safety devices.',
      'Inspect tools daily; damaged tools must be tagged and removed.',
      'Use the right tool and blade/wheel for the material and RPM rating.',
    ],
    sections: [
      {
        id: 'OC_PB1_T10_S1',
        title: 'Pre-use inspection and setup',
        bullets: [
          'Check housing, cord, switches, and guards before use.',
          'Confirm blades, bits, and wheels are rated for the tool’s RPM.',
          'Secure workpieces with clamps or vises; don’t hold small pieces near blades.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_023',
        title: 'Using guards and safety devices',
        bullets: [
          'Keep lower guards on circular saws moving freely – clean and lubricate, don’t tie back.',
          'Never tape or block deadman switches in the “on” position.',
          'Use two-handed grips where tools are designed for it.',
        ],
      },
      {
        id: 'OC_PB1X_SEC_024',
        title: 'Kickback and line-of-fire',
        bullets: [
          'Stand to the side of the cut line, not directly behind tools that may kick back.',
          'Do not twist blades in the kerf or force dull tools through material.',
          'Let tools come to a complete stop before setting them down.',
        ],
      },
    ],
    crewDiscussion: [
      'What tool modifications or shortcuts have we seen (guards tied back, taped switches, etc.)?',
      'Where can we store spare blades, wheels, and guards so there’s no excuse to run damaged tools?',
      'How do we make it normal to tag out a tool instead of “just using it one more time”?',
    ],
    tags: ['Hand tools', 'Power tools', 'Guards', 'Amputation'],
  },
  {
    id: 'OSHA_CONSTRUCTION_PRIMARY_WELDING_HOT_WORK',
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Welding, cutting & hot work safety',
    fullTitle:
      'Welding, cutting & hot work – permits, fire watch, and fume control',
    purpose:
      'To prevent fires, explosions, burns, and toxic fume exposure during welding, cutting, and grinding operations by enforcing safe work practices and permits per OSHA 29 CFR 1926 Subpart J and NFPA 51B: Standard for Fire Prevention During Welding, Cutting, and Other Hot Work.',
    openingStory: {
      heading: 'Real case file – fatal hot work fire, New Orleans LA (2021)',
      caseTitle: 'Barge hot work explosion – two workers fatally burned',
      body:
        'Two workers were performing oxy-acetylene torch cutting inside a barge compartment that had not been properly tested for flammable vapors. Residual fuel vapors ignited during cutting, causing an explosion and flash fire. The fire watch had no gas monitor and was not trained on confined hot work hazards. OSHA cited the employer for multiple serious violations, including failure to ventilate, lack of a hot work permit, and inadequate fire protection.',
      lesson:
        'Always test, ventilate, and permit hot work – invisible vapors and sparks do not give second chances.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.351–1926.354 – Welding, cutting, and heating.',
      'NFPA 51B – Hot work permits, fire watch, and fire prevention requirements.',
      'Major hazards: fire and explosion, toxic fumes (zinc, lead, solvents), burns and eye injuries, oxygen displacement in confined or enclosed areas.',
      'Hot work includes welding, cutting, grinding, brazing, soldering, and torch heating.',
    ],
    sections: [
      {
        id: 'hotwork-prework',
        title: 'Section 1 – Pre-work requirements',
        bullets: [
          'Obtain a written hot work permit before beginning any welding, cutting, or grinding.',
          'Identify fire hazards within at least a 35 ft radius – combustibles, vapors, dust, insulation, and hidden voids.',
          'Move, cover, or shield all flammable and combustible materials in the hot work area and below.',
          'Assign a trained fire watch with a suitable extinguisher and a clear way to call for help.',
          'Test the atmosphere with a calibrated 4-gas monitor in enclosed or confined spaces before starting work.',
          'Ventilate using fans or ducts to keep flammable vapor levels below 10% LEL and maintain safe oxygen levels.',
        ],
      },
      {
        id: 'hotwork-ppe-equipment',
        title: 'Section 2 – PPE and equipment safety',
        bullets: [
          'Wear flame-resistant clothing (FR cotton, leather, or wool) that covers arms, legs, and torso.',
          'Use ANSI Z87.1-compliant welding shields with proper shade lenses for the process and amperage.',
          'Wear leather gloves, sleeves, and spats to protect from sparks, slag, and UV burns.',
          'Inspect hoses, regulators, and torches before use – no cuts, burns, or damaged fittings.',
          'Check for gas leaks with soapy water – never with an open flame.',
          'Install flashback arrestors on all torch setups to prevent flame from traveling into hoses and cylinders.',
        ],
      },
      {
        id: 'hotwork-cylinders-storage',
        title: 'Section 3 – Oxygen and fuel gas storage',
        bullets: [
          'Store cylinders upright, capped, and secured to prevent tipping or damage.',
          'Keep oxygen and fuel gas cylinders at least 20 ft apart or separated by a 5-ft noncombustible wall.',
          'Label and color-code hoses; do not swap oxygen and fuel gas hoses.',
          'Close cylinder valves and bleed lines after each use – never leave pressure in unused hoses.',
          'Keep oil and grease away from oxygen regulators and fittings – they can ignite violently.',
          'Protect cylinders from heat, sparks, slag, and physical impact at all times.',
        ],
      },
      {
        id: 'hotwork-firewatch-area',
        title: 'Section 4 – Fire watch and hot work area control',
        bullets: [
          'Use a dedicated fire watch whenever hot work is near combustibles or sparks can travel more than a few feet.',
          'Fire watch remains in place during work and for at least 30 minutes after hot work is completed.',
          'Keep at least one 10 lb ABC extinguisher immediately accessible in the hot work area.',
          'Use welding curtains, screens, or shields to protect nearby workers and equipment from sparks and arc flash.',
          'Control access to the hot work area with barricades or signage where needed.',
        ],
      },
      {
        id: 'hotwork-ventilation-fumes',
        title: 'Section 5 – Ventilation and fume control',
        bullets: [
          'Use local exhaust or portable fans to pull fumes away from the breathing zone.',
          'Avoid welding or cutting coated metals (galvanized, lead-based) without proper respirator protection.',
          'Maintain cross-ventilation in tanks, pits, basements, or other low-lying or enclosed spaces.',
          'Monitor oxygen and LEL continuously when working in or near confined spaces.',
          'Stop work immediately if the gas monitor alarms, ventilation fails, or visibility drops due to smoke or fumes.',
        ],
      },
      {
        id: 'hotwork-best-practices',
        title: 'Section 6 – Best practices on our projects',
        bullets: [
          'Inspect the work area for combustible dust, vapors, or residues before every cut or weld.',
          'Verify that all electrical welding machines are properly grounded and leads are in good condition.',
          'Keep hoses and leads routed away from pinch points, sharp edges, and hot surfaces.',
          'Never weld, cut, or heat on drums, tanks, or containers unless they have been certified gas-free by a competent person.',
          'Stop work immediately if you smell gas, see unexpected smoke, or have any doubt about the atmosphere or controls.',
        ],
      },
    ],
    crewDiscussion: [
      'Who issues and signs off on hot work permits on our projects?',
      'How do we verify air quality or gas-free status before cutting or welding in enclosed areas?',
      'What PPE is required for torch use, grinders, and arc welding on this job?',
      'Where is the closest fire extinguisher, fire blanket, or other fire protection for this work area?',
    ],
  }
];