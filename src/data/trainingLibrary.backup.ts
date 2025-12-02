/**
 * SafetyFlow-Talks: Elite weekly training library
 * ------------------------------------------------
 * - Clean, organized, upgrade-friendly.
 * - Real case-file style stories + controls.
 * - Built in small elite batches (5x5, then grow to 52x52).
 */

export type SafetyFocus =
  | 'OSHA_CONSTRUCTION'
  | 'OSHA_GENERAL_INDUSTRY'
  | 'MSHA'
  | 'HSE'
  | 'OHS'
  | 'OTHER';

export interface TrainingOpeningStory {
  heading: string;
  caseTitle: string;
  body: string;
  lesson: string;
}

export interface TrainingSectionTable {
  headers: string[];
  rows: string[][];
}

export interface TrainingSection {
  id: string;
  title: string;
  body?: string;
  bullets?: string[];
  table?: TrainingSectionTable;
}

export interface TrainingTemplate {
  id: string;
  focus: SafetyFocus;
  shortTitle: string;
  fullTitle: string;
  purpose: string;
  openingStory: TrainingOpeningStory;
  keyFactsAndReferences: string[];
  sections: TrainingSection[];
  crewDiscussion: string[];
  tags?: string[];
}

/**
 * Human-readable focus labels.
 */
const FOCUS_LABEL: Record<SafetyFocus, string> = {
  OSHA_CONSTRUCTION: 'OSHA Construction',
  OSHA_GENERAL_INDUSTRY: 'OSHA General Industry',
  MSHA: 'MSHA Mining',
  HSE: 'HSE (UK / EU)',
  OHS: 'OHS (Canada / AUS)',
  OTHER: 'General Safety',
};

/**
 * Helper to make IDs consistent and readable.
 */
const makeId = (
  focus: SafetyFocus,
  kind: 'primary' | 'secondary',
  index: number,
): string => {
  const num = String(index + 1).padStart(2, '0');
  return `${focus.toLowerCase()}_${kind}_${num}`;
};

/**
 * OSHA CONSTRUCTION — PRIMARY ELITE TOPICS
 * ---------------------------------------
 * Batch #1: 5 fully-built elite topics.
 * Roadmap: extend to 10, 20, then 52.
 */

const OSHA_CONSTRUCTION_PRIMARY_TOPICS: TrainingTemplate[] = [
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 0),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Housekeeping and debris control',
    fullTitle: 'Housekeeping and Debris Control – OSHA Construction',
    purpose:
      'Prevent slips, trips, impalements, and struck-by incidents by treating housekeeping as a core safety control, not a cosmetic chore.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Carpenter impaled on rebar after trip on debris pile',
      body:
        'On a multistory project, a carpenter was carrying plywood across a cluttered deck. Scrap lumber, broken banding, and loose rebar caps were scattered near an unfinished edge. As he stepped over a pile of debris, his boot caught a metal band. He stumbled, lost his balance, and fell forward onto an uncapped vertical rebar, suffering severe internal injuries. The crew had “no time” for cleanup that morning.',
      lesson:
        'Poor housekeeping turns every walkway into a minefield. One loose banding strap, one uncapped rebar, and one rushed step can change a life in seconds.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.25 requires scrap and waste to be removed from work areas, passageways, and stairs.',
      'Poor housekeeping is a root cause in many fall, impalement, and struck-by incidents.',
      'Clean, organized decks also increase productivity and reduce material damage.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Field overview – where housekeeping really matters',
        bullets: [
          'Main access routes: stairs, ladders, scaffold decks, ramps, and gangways.',
          'Work platforms near open edges, penetrations, and around rebar or formwork.',
          'Laydown yards, tool storage areas, and material staging zones.',
          'Units where multiple trades are stacked on top of each other all day.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Walk paths and stairs stay clear of debris, cords, and material at all times.',
          'Scrap goes into bins or designated piles – never left scattered on the deck.',
          'Rebar in walk paths is capped, bent over, or guarded before work starts.',
          'Each crew owns a defined “10-minute cleanup” at end of shift in their area.',
        ],
      },
      {
        id: 'roles',
        title: 'Roles and accountability',
        bullets: [
          'Each foreman is responsible for housekeeping in their area – no exceptions.',
          'Subcontractors are held to the same standard as direct employees.',
          'Superintendents and safety staff verify that high-risk routes stay clear.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is housekeeping worst on this project right now?',
      'What scraps or materials are creating real trip or impalement hazards today?',
      'What does “end-of-shift ready” look like for our crews on this site?',
    ],
    tags: ['OSHA Construction', 'Housekeeping', 'Debris control'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 1),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Fall protection – basics',
    fullTitle: 'Fall Protection – Basics – OSHA Construction',
    purpose:
      'Prevent serious injuries and fatalities from falls to lower levels by defining when protection is required and how it must be used.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Ironworker falls 18 feet from unprotected edge',
      body:
        'An ironworker was installing decking near a leading edge. Guardrails were not installed and no lifelines were in place. The worker removed his harness because it was “just a quick task.” While backing up with a sheet of deck, he tripped and fell 18 feet to the concrete below. He died from his injuries. Investigators found no fall protection plan for leading edge work.',
      lesson:
        'Most fatal falls happen during “quick tasks” at unprotected edges. If there is a 6-foot fall hazard, the protection must be planned and in place before any work starts.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.501 requires fall protection at 6 feet or more in many construction tasks.',
      'Acceptable systems include guardrails, safety nets, and personal fall arrest systems.',
      'Planning for anchor points, tie-off paths, and clearance is critical before work begins.',
    ],
    sections: [
      {
        id: 'when_required',
        title: 'When fall protection is required',
        bullets: [
          'Working at heights of 6 feet or more with an unprotected edge.',
          'Working near floor openings, skylights, or wall openings with a drop.',
          'Leading edge work during decking, roofing, or sheathing install.',
          'On scaffolds where required guardrails are incomplete or removed.',
        ],
      },
      {
        id: 'systems',
        title: 'Systems and setup',
        bullets: [
          'Guardrails: top, mid, and toe boards installed per code and manufacturer.',
          'Personal fall arrest: full-body harness, proper lanyard/SRL, and rated anchor.',
          'Consider total fall distance (lanyard length, deceleration, and clearance).',
          'Never tie-off to guardrails, conduit, or non-rated structural members.',
        ],
      },
      {
        id: 'behavior',
        title: 'Behavior expectations',
        bullets: [
          'No “quick task” exceptions near unprotected edges.',
          'Inspect harnesses, lanyards, and connectors each day before use.',
          'Stop work and correct missing or weak anchor points immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the active 6-foot fall hazards on this project today?',
      'What are the most likely shortcuts or “just a minute” behaviors we need to stop?',
      'Do all workers know exactly where to tie off for their current tasks?',
    ],
    tags: ['OSHA Construction', 'Fall protection', 'Working at heights'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 2),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Ladder safety – portable ladders',
    fullTitle: 'Ladder Safety – Portable Ladders – OSHA Construction',
    purpose:
      'Prevent ladder falls by tightening up selection, inspection, setup, and climbing practices.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Painter falls 12 feet from poorly set extension ladder',
      body:
        'A painter used an extension ladder on loose gravel to reach a soffit. The ladder was set too shallow and not secured. As he reached sideways to cut in a corner, the base slid and he fell around 12 feet, fracturing his wrist and spine. There was no ladder inspection program and no training on angle or tie-off.',
      lesson:
        'Most ladder falls are preventable. Correct angle, secure footing, and no overreaching must be non-negotiable every time a ladder is used.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.1053 covers ladder construction, care, and use.',
      'Ladders must support at least four times the maximum intended load.',
      'Extension ladders for access must extend at least 3 feet above the landing.',
    ],
    sections: [
      {
        id: 'selection',
        title: 'Selection and inspection',
        bullets: [
          'Choose the correct ladder type and duty rating for the job.',
          'Inspect rails, rungs, locks, and feet for cracks, bends, or damage.',
          'Tag out and remove damaged ladders – no tape or “field fixes.”',
        ],
      },
      {
        id: 'setup',
        title: 'Setup and positioning',
        bullets: [
          'Use the 4:1 rule: one foot out for every four feet of rise.',
          'Set on a firm, level surface; avoid slick floors, gravel, or mud.',
          'Secure the ladder at top and/or bottom whenever practical.',
        ],
      },
      {
        id: 'use',
        title: 'Climbing and working from ladders',
        bullets: [
          'Maintain three points of contact while climbing.',
          'Hoist tools and materials – don’t carry bulky loads in your hands.',
          'Keep your belt buckle between the rails; never lean past the side.',
          'Do not stand on the top cap or top step of a stepladder.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the ladders in use on this project today, and are they set correctly?',
      'Do we have any ladders that should be tagged out right now?',
      'What shortcuts with ladders have become “normal” that we need to stop?',
    ],
    tags: ['OSHA Construction', 'Ladders', 'Falls'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 3),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Scaffold safety – supported scaffolds',
    fullTitle: 'Scaffold Safety – Supported Scaffolds – OSHA Construction',
    purpose:
      'Prevent falls, collapses, and falling-object incidents on supported scaffolds through competent erection, inspection, and use.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Masonry crew injured in partial scaffold collapse',
      body:
        'A masonry crew worked from a multi-level scaffold. Several planks were overlapped instead of fully supported and a cross-brace was missing. As more brick was stocked, an overloaded bay twisted and planks dropped. Two workers fell and were struck by brick. There were no documented scaffold inspections that week.',
      lesson:
        'Shortcuts in planking, bracing, or loading can cause sudden scaffold collapse. A competent person must stay in control of scaffold erection and verification.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.451 covers scaffold strength, footing, planking, access, and guardrails.',
      'Scaffolds must support their own weight plus at least four times the intended load.',
      'A competent person must inspect scaffolds and components before each shift.',
    ],
    sections: [
      {
        id: 'structure',
        title: 'Structure and erection',
        bullets: [
          'Scaffolds are erected/altered under a competent person’s direction.',
          'Use base plates and mudsills; no frames directly on blocks or junk material.',
          'Install all necessary cross-bracing and ties; do not remove braces for access.',
        ],
      },
      {
        id: 'planking_guardrails',
        title: 'Planking, guardrails, and access',
        bullets: [
          'Deck platforms fully with scaffold-grade plank; avoid large gaps.',
          'Guardrails (top, mid, toe) on exposed sides and ends where required.',
          'Provide safe access – ladders, stair towers, or built-in access; never climb braces.',
        ],
      },
      {
        id: 'loading_inspection',
        title: 'Loading and inspections',
        bullets: [
          'Do not exceed rated capacity with workers, brick, mortar, and equipment.',
          'Stock materials evenly; avoid stacking heavy loads on one bay.',
          'Documented inspections by a competent person before each work shift.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is our competent person for scaffolds on this project?',
      'Are there scaffold bays today that look overloaded, under-braced, or partially planked?',
      'What is our stop-work process if any worker sees a scaffold issue?',
    ],
    tags: ['OSHA Construction', 'Scaffolds', 'Falls'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 4),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'PPE – head, eye, and face protection',
    fullTitle: 'PPE – Head, Eye, and Face Protection – OSHA Construction',
    purpose:
      'Prevent life-changing head, eye, and face injuries by matching PPE to high-energy hazards like grinding, cutting, and overhead work.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Grinder disc shatters and blinds worker',
      body:
        'A carpenter used a 4½-inch grinder to trim anchor bolts. The guard was removed “to see better,” the wheel was not rated for the grinder speed, and he wore only safety glasses. The wheel shattered, sending fragments into his face and one shard into his eye, causing permanent blindness on that side.',
      lesson:
        'One missing guard and one missing face shield turned a routine cut into a permanent injury. Eye and face protection is not optional around high-energy tools.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart E requires eye and face protection where workers are exposed to flying particles or injurious light radiation.',
      'Eye/face protection must meet ANSI Z87.1; use a face shield over glasses for grinding, cutting, and chipping.',
      'Head protection must be appropriate for falling objects and electrical exposure where present.',
    ],
    sections: [
      {
        id: 'risk_areas',
        title: 'Where head, eye, and face injuries happen',
        bullets: [
          'Grinding, cutting, and chipping concrete or steel.',
          'Working under overhead loads or near hoisting operations.',
          'Using demo hammers, nail guns, and impact tools.',
          'Blow-down with compressed air or high-pressure water.',
        ],
      },
      {
        id: 'ppe_selection',
        title: 'Controls and expectations – PPE selection',
        bullets: [
          'Impact-rated safety glasses with side shields in all active work zones.',
          'Add a face shield over glasses for grinding, cutting, or chipping.',
          'Select proper hard hat class (C, G, or E) based on electrical exposure.',
          'Remove and replace damaged or heavily scratched lenses and shells.',
        ],
      },
      {
        id: 'behavior_expectations',
        title: 'Behavior expectations',
        bullets: [
          'No grinding or cutting without guard, correct wheel, and full eye/face PPE.',
          'PPE stays on until the hazard is gone, not just for the “main cut.”',
          'Supervisors correct missing or wrong PPE on the spot – no excuses.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are eyes and faces most at risk on this project today?',
      'What shortcuts have you actually seen – no shield, guard removed, glasses on the hat?',
      'Do new workers know exactly what PPE is required for each task they are assigned?',
    ],
    tags: ['OSHA Construction', 'PPE', 'Head protection', 'Eye protection'],
  },
];

/**
 * OSHA CONSTRUCTION — SECONDARY ELITE TOPICS
 * -----------------------------------------
 * Batch #1: 5 focused “toolbox” style follow-ups.
 */

const OSHA_CONSTRUCTION_SECONDARY_TOPICS: TrainingTemplate[] = [
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 0),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Toolbox – housekeeping focus',
    fullTitle: 'Toolbox Talk – Housekeeping Focus – OSHA Construction',
    purpose:
      'Reinforce daily cleanup habits that keep walk paths, stairs, and decks free of debris and trip hazards.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Trip on loose banding in stair tower',
      body:
        'A laborer carrying a bucket of tools up a stair tower tripped on a loose metal band left across the landing. He stumbled into the handrail and twisted his knee. No one knew who left the banding or who owned that area.',
      lesson:
        'Small scraps in high-traffic areas cause real injuries. Everyone must own housekeeping where they work and where they walk.',
    },
    keyFactsAndReferences: [
      'Keep stair treads, landings, and main walk paths free of scraps, cords, and trash.',
      'Assign ownership for cleanup zones so “someone else” is not the default.',
      'Short, focused housekeeping checks prevent larger cleanup problems later.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – today’s trouble spots',
        bullets: [
          'Stairs, landings, and scaffold access points.',
          'Transitions between trades (doorways, unit entries, man-doors).',
          'Areas where packaging, pallets, and banding accumulate.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Stop and remove one obvious trip hazard every time you walk a route.',
          'Use scrap bins or designated containers for banding and wrap.',
          'End-of-shift sweep: each crew leaves its work area “ready for tomorrow.”',
        ],
      },
    ],
    crewDiscussion: [
      'What is the worst housekeeping spot on your walk to work right now?',
      'What single change would make it easier for your crew to stay ahead of debris?',
    ],
    tags: ['Housekeeping', 'Toolbox talk'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 1),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Ladder inspection drill',
    fullTitle: 'Short Task – Ladder Inspection Drill – OSHA Construction',
    purpose:
      'Build muscle memory for quick ladder inspections before use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Bent rail missed on quick setup',
      body:
        'A worker grabbed a ladder “just to change a light” without looking it over. The side rail was previously bent by material impact. Midway up, the rail flexed and twisted, forcing him to jump off to avoid a fall.',
      lesson:
        'Ten seconds of inspection would have taken a broken ladder out of service before it caused a near-fall.',
    },
    keyFactsAndReferences: [
      'Inspect ladders before each use – rails, rungs, locks, feet.',
      'Tag and remove damaged ladders; do not “make do” with bent or cracked rails.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – what to look for',
        bullets: [
          'Cracked or split rails; bent or missing rungs.',
          'Loose or damaged feet, missing non-slip pads.',
          'Broken or sticky locks and spreaders on stepladders.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Perform a quick hands-on check before setting any ladder.',
          'If you find a defect, tag it and pull it from the work area immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you seen a ladder today that should be tagged out?',
      'Where do pulled-from-service ladders go on this project?',
    ],
    tags: ['Ladders', 'Inspection'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 2),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Harness fit and adjustment',
    fullTitle: 'Daily Focus – Harness Fit and Adjustment – OSHA Construction',
    purpose:
      'Ensure every worker using fall arrest wears a properly fitted and adjusted harness.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Loose harness leads to severe leg injuries',
      body:
        'A worker tied off with a harness that was several sizes too big. After a slip near an edge, he was caught by the lanyard but the loose leg straps rode up, causing severe groin and leg injuries.',
      lesson:
        'A poorly fitted harness can turn a “saved by the lanyard” moment into a serious medical emergency.',
    },
    keyFactsAndReferences: [
      'Harnesses must be sized, donned, and adjusted to the individual.',
      'Leg straps, chest strap, and D-ring position are critical for proper function.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – key fit points',
        bullets: [
          'D-ring positioned between the shoulder blades.',
          'Chest strap at mid-chest, not up near the throat.',
          'Leg straps snug – able to fit a flat hand, not a fist, between strap and leg.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Workers try on and adjust harnesses before starting at-height work.',
          'Supervisors visually check harness fit in pre-task meetings.',
        ],
      },
    ],
    crewDiscussion: [
      'Who checked your harness fit today – you or a second set of eyes?',
      'Do we have enough sizes and styles available for every body type on site?',
    ],
    tags: ['Fall protection', 'Harness fit'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 3),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Guardrails – quick field check',
    fullTitle: 'Quick Review – Guardrail Requirements – OSHA Construction',
    purpose:
      'Reinforce guardrail requirements and quick visual checks at edges and openings.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missing midrail at stair opening',
      body:
        'A worker backing down a temp stair landing leaned against what he thought was a complete guardrail. The midrail was missing, and his leg slipped through the opening. He avoided a full fall but tore ligaments in his knee.',
      lesson:
        'Incomplete guardrails look “almost safe” but still allow serious falls and injuries.',
    },
    keyFactsAndReferences: [
      'Guardrails typically require top rail, midrail, and toe board (where there is falling-object risk).',
      'Open-sided floors, stairs, and platforms at 6 feet or more must be protected.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – where to check today',
        bullets: [
          'Leading edges, stair openings, and mezzanine edges.',
          'Temporary platforms and landings.',
          'Guardrails modified by trades to move materials.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'If any rail or toe board is missing or loose, treat it as an open edge.',
          'Stop and repair/replace before work continues near that edge.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you seen “almost complete” guardrails on this project?',
      'Who owns the repair when a trade removes part of a guardrail for access?',
    ],
    tags: ['Guardrails', 'Fall protection'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 4),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Scaffold tags and access',
    fullTitle: 'Review – Scaffold Tags and Access – OSHA Construction',
    purpose:
      'Make sure workers understand scaffold tags, access rules, and when to stay off.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Crew works on untagged scaffold after modification',
      body:
        'A crew climbed onto a scaffold bay that had been reconfigured the night before. No competent person had inspected or tagged it that morning. Mid-shift, a bay settled and a plank kicked up. No one was hurt, but the near-miss was never reported.',
      lesson:
        'If a scaffold is changed, storm-hit, or untagged, it is not ready for use until a competent person releases it.',
    },
    keyFactsAndReferences: [
      'Scaffold tags indicate inspection status and whether the bay is safe to use.',
      'Only a competent person should authorize use after erection or modification.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – tags and access points',
        bullets: [
          'Tag location at access ladders and stair towers.',
          'What “green / yellow / red” or local tag colors mean on this project.',
          'Who your competent person is and how to contact them.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Do not use untagged, red-tagged, or obviously altered scaffolds.',
          'Report any missing or unclear tags to your foreman or competent person.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are today’s active scaffold tags located on your routes?',
      'Have you ever climbed a scaffold and only later noticed there was no tag?',
    ],
    tags: ['Scaffolds', 'Tags', 'Access'],
  },
];

/**
 * TEMPORARY MAPPING FOR OTHER FOCUSES
 * -----------------------------------
 * For now, all focuses share the OSHA Construction pack so that nobody gets
 * low-quality “filler” content. As we build elite packs for GI / MSHA / HSE / OHS,
 * we will replace these mappings focus by focus.
 */

const PRIMARY_BY_FOCUS: Record<SafetyFocus, TrainingTemplate[]> = {
  OSHA_CONSTRUCTION: OSHA_CONSTRUCTION_PRIMARY_TOPICS,
  OSHA_GENERAL_INDUSTRY: OSHA_CONSTRUCTION_PRIMARY_TOPICS,
  MSHA: OSHA_CONSTRUCTION_PRIMARY_TOPICS,
  HSE: OSHA_CONSTRUCTION_PRIMARY_TOPICS,
  OHS: OSHA_CONSTRUCTION_PRIMARY_TOPICS,
  OTHER: OSHA_CONSTRUCTION_PRIMARY_TOPICS,
};

const SECONDARY_BY_FOCUS: Record<SafetyFocus, TrainingTemplate[]> = {
  OSHA_CONSTRUCTION: OSHA_CONSTRUCTION_SECONDARY_TOPICS,
  OSHA_GENERAL_INDUSTRY: OSHA_CONSTRUCTION_SECONDARY_TOPICS,
  MSHA: OSHA_CONSTRUCTION_SECONDARY_TOPICS,
  HSE: OSHA_CONSTRUCTION_SECONDARY_TOPICS,
  OHS: OSHA_CONSTRUCTION_SECONDARY_TOPICS,
  OTHER: OSHA_CONSTRUCTION_SECONDARY_TOPICS,
};

/**
 * Public helpers used by NewMeetingScreen and others.
 */

export const getPrimaryTrainingsForFocus = (
  focus: SafetyFocus,
): TrainingTemplate[] => {
  return PRIMARY_BY_FOCUS[focus] ?? PRIMARY_BY_FOCUS.OSHA_CONSTRUCTION;
};

export const getSecondaryTrainingsForFocus = (
  focus: SafetyFocus,
): TrainingTemplate[] => {
  return SECONDARY_BY_FOCUS[focus] ?? SECONDARY_BY_FOCUS.OSHA_CONSTRUCTION;
};

export const getNextPrimaryTrainingForFocus = (
  focus: SafetyFocus,
  usedIds: string[],
): TrainingTemplate | null => {
  const list = getPrimaryTrainingsForFocus(focus);
  if (!list.length) return null;

  const candidate = list.find((t) => !usedIds.includes(t.id));
  return candidate ?? list[0] ?? null;
};

export const getNextSecondaryTrainingForFocus = (
  focus: SafetyFocus,
  usedIds: string[],
): TrainingTemplate | null => {
  const list = getSecondaryTrainingsForFocus(focus);
  if (!list.length) return null;

  const candidate = list.find((t) => !usedIds.includes(t.id));
  return candidate ?? list[0] ?? null;
};
