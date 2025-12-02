import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_SECONDARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeId('secondary', 41),
    focus: FOCUS,
    shortTitle: 'Contractor induction spot-check',
    fullTitle: 'Contractor Induction Spot-Check – OHS',
    purpose:
      'Make sure contractors on site are actually inducted and understand key rules.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Contractor unsure about muster point',
      body:
        'During a drill, a contractor admitted they had not understood the emergency muster location because the induction was rushed.',
      lesson:
        'If contractors cannot explain basic site rules, the induction has not done its job.',
    },
    keyFactsAndReferences: [
      'Inductions should cover key risks, controls, and emergency procedures.',
      'Short, focused questions can reveal understanding gaps quickly.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Quick check items',
        bullets: [
          'Ask a contractor to point out the nearest exit and muster point.',
          'Ask what PPE is mandatory in their work area.',
        ],
      },
      {
        id: 'controls',
        title: 'Follow-up actions',
        bullets: [
          'Provide refresher or clarification on the spot if needed.',
          'Adjust induction content if multiple people miss the same points.',
        ],
      },
    ],
    crewDiscussion: [
      'How confident are we that all contractors could pass a basic safety quiz?',
      'What is one key rule we should emphasise more during induction?',
    ],
    tags: ['OHS', 'Contractors', 'Induction'],
  },
  {
    id: makeId('secondary', 42),
    focus: FOCUS,
    shortTitle: 'Cold morning clothing check',
    fullTitle: 'Cold Morning Clothing Check – OHS',
    purpose:
      'Prompt crews to review clothing and breaks before working in cold conditions.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Thin gloves and no spare layers',
      body:
        'On a frosty morning, several workers arrived on site underdressed and tried to tough it out, leading to numb fingers and reduced dexterity.',
      lesson:
        'It is easier to add layers at the start than to recover once chilled.',
    },
    keyFactsAndReferences: [
      'People often underestimate early-morning cold, especially with wind.',
      'Hands and feet lose warmth quickly and affect grip and balance.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Pre-start cold check',
        bullets: [
          'Confirm everyone has layered clothing and waterproof outer layers if needed.',
          'Check that insulated gloves and appropriate footwear are available.',
        ],
      },
      {
        id: 'controls',
        title: 'Break planning',
        bullets: [
          'Agree extra warm-up breaks for the coldest parts of the day.',
          'Encourage workers to speak up early if they feel too cold to work safely.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have enough suitable cold-weather gear?',
      'Should we adjust start times or tasks on extreme cold days?',
    ],
    tags: ['OHS', 'Cold stress', 'Weather'],
  },
  {
    id: makeId('secondary', 43),
    focus: FOCUS,
    shortTitle: 'Respirator seal-check practice',
    fullTitle: 'Respirator Seal-Check Practice – OHS',
    purpose:
      'Reinforce the habit of performing seal checks every time a tight-fitting respirator is worn.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missed seal check during busy shift',
      body:
        'During a busy period, a worker rushed to don their respirator without a seal check. They later noticed dust inside the facepiece.',
      lesson:
        'Seal checks take seconds but can prevent hours of exposure.',
    },
    keyFactsAndReferences: [
      'User seal checks are not the same as fit testing but are critical for daily use.',
      'Facial hair and strap positioning strongly affect the seal.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Seal-check steps',
        bullets: [
          'Follow the manufacturer’s instructions for positive and/or negative pressure checks.',
          'Adjust straps evenly and avoid overtightening.',
        ],
      },
      {
        id: 'controls',
        title: 'Habits to build',
        bullets: [
          'Treat seal checks as non-negotiable before entering a contaminated area.',
          'Remove or trim facial hair that interferes with the seal where required.',
        ],
      },
    ],
    crewDiscussion: [
      'Does everyone remember how to do a seal check on their model?',
      'Should we schedule periodic refresher demos on respirator use?',
    ],
    tags: ['OHS', 'Respiratory protection', 'PPE'],
  },
  {
    id: makeId('secondary', 44),
    focus: FOCUS,
    shortTitle: 'Forklift–pedestrian “line of fire” walk',
    fullTitle: 'Forklift–Pedestrian “Line of Fire” Walk – OHS',
    purpose:
      'Identify and reduce forklift line-of-fire hazards with a short walk-through.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Pedestrian shortcut across forklift route',
      body:
        'Workers regularly took a shortcut across a main forklift aisle because the marked walkway was longer.',
      lesson:
        'People follow the path of least resistance. If the safe path is not convenient, many will choose the shortcut.',
    },
    keyFactsAndReferences: [
      'Physical separation is more reliable than relying on drivers or pedestrians to “be careful.”',
      'Simple layout changes can remove temptation for shortcuts.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Walk-through focus points',
        bullets: [
          'Observe where people actually walk, not just where lines are painted.',
          'Note blind corners, tight aisles, and reversing zones.',
        ],
      },
      {
        id: 'controls',
        title: 'Quick improvement ideas',
        bullets: [
          'Add barriers or railings where pedestrians cut through traffic lanes.',
          'Improve signage and floor markings at crossings and intersections.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see pedestrians and forklifts interacting most often?',
      'What low-cost change would improve separation?',
    ],
    tags: ['OHS', 'Forklifts', 'Pedestrians'],
  },
  {
    id: makeId('secondary', 45),
    focus: FOCUS,
    shortTitle: 'Laboratory spill mini-drill',
    fullTitle: 'Laboratory Spill Mini-Drill – OHS',
    purpose:
      'Practise the first steps of responding to a small lab or workshop spill.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Spill kit present but unused',
      body:
        'A small solvent spill occurred near a bench. Staff grabbed paper towels rather than using the spill kit stored a few metres away.',
      lesson:
        'If people default to improvised methods, they may not trust or understand the spill kit.',
    },
    keyFactsAndReferences: [
      'Spill response starts with protecting people and preventing spread.',
      'Knowing where kits are and what is inside them saves time.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Drill steps',
        bullets: [
          'Point out the nearest spill kit and review contents.',
          'Walk through who would cordon off the area and who would clean up.',
        ],
      },
      {
        id: 'controls',
        title: 'Review',
        bullets: [
          'Check if any items are missing or expired.',
          'Confirm that instructions are easily understood under stress.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we all know where the nearest spill kit is?',
      'Have we agreed which spills we handle internally versus call for support?',
    ],
    tags: ['OHS', 'Spills', 'Laboratories'],
  },
  {
    id: makeId('secondary', 46),
    focus: FOCUS,
    shortTitle: 'Short task at height check',
    fullTitle: 'Short Task at Height Check – OHS',
    purpose:
      'Challenge the “just a quick job” mindset for short tasks at height.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Chair used instead of step ladder',
      body:
        'A worker stood on a chair to change a ceiling tile “for just a minute” and slipped, injuring their wrist.',
      lesson:
        'Most falls from height in non-construction settings involve short, improvised tasks.',
    },
    keyFactsAndReferences: [
      'Short tasks still require suitable access equipment.',
      'Non-rated furniture is not acceptable for working at height.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Before starting a short height task',
        bullets: [
          'Is there a suitable ladder or platform available?',
          'Is the surface below free of slip and trip hazards?',
        ],
      },
      {
        id: 'controls',
        title: 'Expectations',
        bullets: [
          'Stop workers using chairs, boxes, or other non-rated items.',
          'Plan repeat tasks so permanent safe access can be provided.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see the most “quick” jobs at height?',
      'Do we have enough safe access equipment available and handy?',
    ],
    tags: ['OHS', 'Working at heights', 'Short tasks'],
  },
  {
    id: makeId('secondary', 47),
    focus: FOCUS,
    shortTitle: 'Care setting handling reminder',
    fullTitle: 'Care Setting Handling Reminder – OHS',
    purpose:
      'Reinforce use of hoists and aids for patient or resident transfers.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Hoist not used due to time pressure',
      body:
        'Staff skipped using a hoist because it felt faster to lift manually. One worker felt back pain later that day.',
      lesson:
        'Time pressure often drives people to take manual handling shortcuts.',
    },
    keyFactsAndReferences: [
      'Handling aids protect both workers and patients or residents.',
      'Care plans should specify when and how to use equipment.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Review handling aids',
        bullets: [
          'Identify where hoists, slide sheets, and other aids are located.',
          'Check that equipment is in working order and accessible.',
        ],
      },
      {
        id: 'controls',
        title: 'Team commitment',
        bullets: [
          'Agree not to manually lift beyond safe limits, even when busy.',
          'Encourage reporting of situations where equipment is unavailable or unsuitable.',
        ],
      },
    ],
    crewDiscussion: [
      'What situations tempt us to skip using handling equipment?',
      'How can we make safe handling the easiest option?',
    ],
    tags: ['OHS', 'Manual handling', 'Healthcare'],
  },
  {
    id: makeId('secondary', 48),
    focus: FOCUS,
    shortTitle: 'Speak-up moment',
    fullTitle: 'Speak-Up Moment – OHS',
    purpose:
      'Create a brief space for workers to raise any nagging safety concerns.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small concern finally raised after months',
      body:
        'A worker finally mentioned a recurring trip hazard that had been bothering them for months. The fix took minutes once known.',
      lesson:
        'Even minor concerns can linger if no clear channel exists to raise them.',
    },
    keyFactsAndReferences: [
      'Regular, low-pressure speak-up moments encourage early reporting.',
      'Leaders must respond constructively to build trust.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Questions for the team',
        bullets: [
          'Is there anything you see that “isn’t quite right” but you have not mentioned?',
          'What is one improvement you would make if you could?',
        ],
      },
      {
        id: 'controls',
        title: 'Follow-up',
        bullets: [
          'Capture suggestions and assign owners to investigate.',
          'Report back on actions taken at future meetings.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you feel comfortable raising small issues before they become big?',
      'What could we change to make speaking up easier?',
    ],
    tags: ['OHS', 'Psychological safety', 'Culture'],
  },
  {
    id: makeId('secondary', 49),
    focus: FOCUS,
    shortTitle: 'Committee action tracking check',
    fullTitle: 'Committee Action Tracking Check – OHS',
    purpose:
      'Make sure safety committee actions are visible and progressing.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Old actions still open with no updates',
      body:
        'Workers noticed that the same issues appeared on committee minutes for months without resolution.',
      lesson:
        'If actions never close, people stop believing the process works.',
    },
    keyFactsAndReferences: [
      'Simple tracking tools (spreadsheets, action logs) can improve follow-through.',
      'Clear ownership and deadlines are essential.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Action log review',
        bullets: [
          'Check that each open item has an owner and due date.',
          'Close out completed actions and communicate the outcomes.',
        ],
      },
      {
        id: 'controls',
        title: 'Improve the process',
        bullets: [
          'Limit the number of open actions to what can realistically be achieved.',
          'Prioritise high-risk items over minor cosmetic issues.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we know what happened to issues raised at recent meetings?',
      'Would a simple shared action list help improve transparency?',
    ],
    tags: ['OHS', 'Safety committee', 'Actions'],
  },
  {
    id: makeId('secondary', 50),
    focus: FOCUS,
    shortTitle: 'Biological clean-up basics',
    fullTitle: 'Biological Clean-Up Basics – OHS',
    purpose:
      'Reinforce basic precautions for cleaning up small body fluid spills.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Bare-handed wipe-down',
      body:
        'Someone began wiping up a small blood spot with bare hands and dry towels, unaware of the correct procedure.',
      lesson:
        'Standard precautions must be well-known before a spill appears.',
    },
    keyFactsAndReferences: [
      'Treat all blood and certain body fluids as potentially infectious.',
      'Use appropriate PPE and disinfectant for clean-up.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Key steps',
        bullets: [
          'Wear gloves and, if splashing is possible, eye and face protection.',
          'Use appropriate disinfectant and dispose of waste correctly.',
        ],
      },
      {
        id: 'controls',
        title: 'Supplies',
        bullets: [
          'Ensure biohazard clean-up kits are stocked and accessible.',
          'Display simple instructions near likely spill locations.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we all know where clean-up kits and PPE are kept?',
      'Are our instructions simple enough to follow under pressure?',
    ],
    tags: ['OHS', 'Biological hazards', 'Cleaning'],
  },
  {
    id: makeId('secondary', 51),
    focus: FOCUS,
    shortTitle: 'Temporary event crowd route check',
    fullTitle: 'Temporary Event Crowd Route Check – OHS',
    purpose:
      'Review how crowds and vehicles move around temporary events or pop-up sites.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Crowd presses close to vehicle route',
      body:
        'At a temporary event, patrons queued along a route used by service vehicles because barriers were missing.',
      lesson:
        'Crowds naturally fill available space; routes must be clearly separated.',
    },
    keyFactsAndReferences: [
      'Barriers and signage are crucial during event setup and live operation.',
      'Dynamic crowd behaviour requires active monitoring.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Check routes',
        bullets: [
          'Confirm clear separation between crowd areas and vehicle routes.',
          'Identify pinch points where people and vehicles could mix.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Add barriers, spotters, or marshals where risk is highest.',
          'Adjust routes or timing to reduce interaction where possible.',
        ],
      },
    ],
    crewDiscussion: [
      'Where could crowds and vehicles come too close together?',
      'Do we have enough barriers and marshals for busy periods?',
    ],
    tags: ['OHS', 'Events', 'Traffic management'],
  },
  {
    id: makeId('secondary', 52),
    focus: FOCUS,
    shortTitle: 'Near-miss review huddle',
    fullTitle: 'Near-Miss Review Huddle – OHS',
    purpose:
      'Use a recent near-miss as a quick learning opportunity for the team.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Near-miss quietly filed away',
      body:
        'A near-miss was logged in the system but never discussed with the crew. The people closest to it missed a chance to learn together.',
      lesson:
        'Near-miss reports are raw material for improvement, not just paperwork.',
    },
    keyFactsAndReferences: [
      'Discussing near-misses normalises learning rather than blame.',
      'Simple, blame-free questions help uncover useful insights.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Huddle questions',
        bullets: [
          'What happened and what helped prevent a worse outcome?',
          'What one change would make this less likely to happen again?',
        ],
      },
      {
        id: 'controls',
        title: 'Actions',
        bullets: [
          'Capture agreed improvements and assign owners.',
          'Share key lessons with other teams if relevant.',
        ],
      },
    ],
    crewDiscussion: [
      'When was the last time we discussed a near-miss as a group?',
      'What would make these huddles more useful and comfortable?',
    ],
    tags: ['OHS', 'Near-miss', 'Learning'],
  },
];
