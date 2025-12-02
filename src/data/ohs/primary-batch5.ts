import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_PRIMARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeId('primary', 41),
    focus: FOCUS,
    shortTitle: 'Contractor management and prequalification',
    fullTitle: 'Contractor Management and Prequalification – OHS',
    purpose:
      'Reduce incidents involving contractors by setting clear expectations before they arrive and monitoring performance on site.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Contractor injured doing task outside agreed scope',
      body:
        'A contractor agreed to “help out” with an extra task that had not been risk assessed with the host employer. They were injured using equipment they had not been trained on.',
      lesson:
        'If work is not in the agreed scope, the risks and controls have not been reviewed. Scope drift creates blind spots.',
    },
    keyFactsAndReferences: [
      'Prequalification should confirm competence, insurances, and safety systems.',
      'Written scopes of work reduce confusion about responsibilities.',
      'On-site monitoring verifies that contractors follow agreed controls.',
    ],
    sections: [
      {
        id: 'before',
        title: 'Before contractors start',
        bullets: [
          'Check licences, insurances, and relevant experience.',
          'Agree the scope, hazards, and controls in writing.',
          'Confirm supervision and communication arrangements.',
        ],
      },
      {
        id: 'during',
        title: 'While work is underway',
        bullets: [
          'Verify inductions and permits are completed.',
          'Observe work practices and correct deviations promptly.',
          'Stop and review if the scope or conditions change.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently select and brief contractors?',
      'Have we ever seen contractors drift into tasks outside their agreed scope?',
    ],
    tags: ['OHS', 'Contractors', 'Prequalification'],
  },
  {
    id: makeId('primary', 42),
    focus: FOCUS,
    shortTitle: 'Cold stress and working in low temperatures',
    fullTitle: 'Cold Stress and Working in Low Temperatures – OHS',
    purpose:
      'Prevent cold stress, hypothermia, and reduced performance when working in cold or wet conditions.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker loses feeling in hands during winter night shift',
      body:
        'During a winter night shift, a worker began losing dexterity in their hands while handling tools in wet conditions. They continued until nearly dropping equipment from numb fingers.',
      lesson:
        'Cold reduces strength, dexterity, and judgement well before workers feel in real danger.',
    },
    keyFactsAndReferences: [
      'Wind, moisture, and inactivity increase cold stress risk.',
      'Layered clothing and windproof outer layers help maintain body heat.',
      'Warm, dry break areas allow recovery between tasks.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs of cold stress',
        bullets: [
          'Shivering, numbness, and clumsiness handling tools.',
          'Slower decision making and reduced concentration.',
          'Very pale skin or slurred speech in more serious cases.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Plan work/rest cycles and provide warm shelters where needed.',
          'Use layered, waterproof clothing and insulated gloves and boots.',
          'Rotate tasks so no one stays still in the cold for too long.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we face the coldest work conditions?',
      'Do we have enough warm clothing and shelter for those tasks?',
    ],
    tags: ['OHS', 'Cold stress', 'Weather'],
  },
  {
    id: makeId('primary', 43),
    focus: FOCUS,
    shortTitle: 'Respiratory protection and fit',
    fullTitle: 'Respiratory Protection and Fit – OHS',
    purpose:
      'Make sure respirators actually protect workers by matching them to hazards and ensuring proper fit and use.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Dust exposure despite wearing a mask',
      body:
        'A worker wearing a disposable respirator still showed elevated dust exposure. The mask was the wrong size and had not been fit tested; facial hair prevented a good seal.',
      lesson:
        'Respirators without fit, seal, and training can provide false confidence instead of protection.',
    },
    keyFactsAndReferences: [
      'Respirators must be selected based on contaminants and concentration.',
      'Tight-fitting respirators require fit testing and clean-shaven seals.',
      'Users must perform a seal check each time they put on the respirator.',
    ],
    sections: [
      {
        id: 'selection',
        title: 'Selecting the right respirator',
        bullets: [
          'Identify the contaminant and use appropriate filters or cartridges.',
          'Check assigned protection factors against expected exposure levels.',
          'Avoid relying on “one size fits all” disposable masks for all tasks.',
        ],
      },
      {
        id: 'fit_use',
        title: 'Fit and use expectations',
        bullets: [
          'Conduct fit testing for tight-fitting respirators.',
          'Require clean-shaven faces where tight seals are needed.',
          'Train workers to perform seal checks and store respirators correctly.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we rely on respirators in our work?',
      'Do all users know how to check fit and seal before each use?',
    ],
    tags: ['OHS', 'Respiratory protection', 'PPE'],
  },
  {
    id: makeId('primary', 44),
    focus: FOCUS,
    shortTitle: 'Forklifts and pedestrians',
    fullTitle: 'Forklifts and Pedestrians – OHS',
    purpose:
      'Prevent collisions between forklifts and pedestrians in warehouses, yards, and loading areas.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Pedestrian struck at blind corner',
      body:
        'A pedestrian stepped into a crossing at a warehouse aisle as a forklift turned a blind corner. Visibility was poor and no physical separation existed.',
      lesson:
        'If people and forklifts share the same space, physical and visual controls must be strong enough to protect the more vulnerable road user.',
    },
    keyFactsAndReferences: [
      'Traffic management plans should separate forklifts and pedestrians wherever possible.',
      'Speed, visibility, and stopping distance must be considered in layout design.',
      'Hi-vis alone is not enough protection for pedestrians.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Forklift–pedestrian hazards',
        bullets: [
          'Blind corners and obstructed lines of sight.',
          'Reversing movements with limited visibility.',
          'Mixed-use aisles for people, trolleys, and forklifts.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Designated pedestrian walkways and crossings separated from traffic.',
          'Mirrors, warning lights, and clear signage at intersections.',
          'Rules for speed, horn use, and eye contact before entering crossings.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do forklifts and pedestrians mix in our workplace?',
      'What simple barrier or layout changes could improve separation?',
    ],
    tags: ['OHS', 'Forklifts', 'Traffic management'],
  },
  {
    id: makeId('primary', 45),
    focus: FOCUS,
    shortTitle: 'Laboratory and small-scale chemical work',
    fullTitle: 'Laboratory and Small-Scale Chemical Work – OHS',
    purpose:
      'Control risks in laboratories and workshop areas where small quantities of hazardous substances are used.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Minor spill escalates due to poor planning',
      body:
        'A small spill of solvent occurred on a bench. There was no spill kit nearby and staff hesitated, unsure of the right response.',
      lesson:
        'Even small spills can escalate if people do not know the procedure and equipment is not immediately available.',
    },
    keyFactsAndReferences: [
      'Risk assessments must consider heating, mixing, and reactive chemicals.',
      'Fume hoods, local exhaust, and PPE are key controls.',
      'Labelling and segregation remain critical, even for small volumes.',
    ],
    sections: [
      {
        id: 'good_practice',
        title: 'Good laboratory practice',
        bullets: [
          'Keep benches uncluttered and store chemicals properly.',
          'Use fume hoods for volatile or hazardous substances.',
          'Never eat, drink, or store food in laboratory areas.',
        ],
      },
      {
        id: 'emergencies',
        title: 'Emergency planning',
        bullets: [
          'Maintain spill kits, eyewash, and safety showers in good condition.',
          'Display clear instructions for common spill and exposure scenarios.',
          'Conduct periodic drills on spill response and alarm activation.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our small-scale chemical or lab-type tasks?',
      'Do people know exactly what to do if a spill or splash occurs?',
    ],
    tags: ['OHS', 'Laboratories', 'Chemicals'],
  },
  {
    id: makeId('primary', 46),
    focus: FOCUS,
    shortTitle: 'Work at height in maintenance and facilities',
    fullTitle: 'Work at Height in Maintenance and Facilities – OHS',
    purpose:
      'Manage height risks for maintenance and facilities staff working on roofs, platforms, or plant, often in non-construction environments.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Short “roof check” without controls',
      body:
        'A maintenance worker accessed a flat roof to check an air-conditioning unit. There were unprotected edges and no fall protection in place.',
      lesson:
        'Maintenance tasks at height can feel routine, but the ground does not care whether the work is “construction” or not.',
    },
    keyFactsAndReferences: [
      'Work at height includes tasks on roofs, platforms, and elevated plant.',
      'Permanent guardrails and fixed access systems reduce reliance on PPE.',
      'Short, infrequent tasks still require planning and controls.',
    ],
    sections: [
      {
        id: 'tasks',
        title: 'Typical maintenance height tasks',
        bullets: [
          'Roof inspections and HVAC maintenance.',
          'Changing lights or signage above floor level.',
          'Access to elevated tanks, mezzanines, or plant platforms.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use fixed ladders, platforms, and guardrails where possible.',
          'For temporary work, use suitable EWP, scaffolds, or fall restraint systems.',
          'Avoid improvising from chairs, boxes, or non-rated equipment.',
        ],
      },
    ],
    crewDiscussion: [
      'What are our most common maintenance tasks at height?',
      'Do we have permanent access and edge protection where we should?',
    ],
    tags: ['OHS', 'Working at heights', 'Maintenance'],
  },
  {
    id: makeId('primary', 47),
    focus: FOCUS,
    shortTitle: 'Manual handling in healthcare and care settings',
    fullTitle: 'Manual Handling in Healthcare and Care Settings – OHS',
    purpose:
      'Reduce musculoskeletal injuries during patient or resident handling in healthcare, aged care, and similar environments.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Back strain assisting a resident without equipment',
      body:
        'Two care workers manually assisted a resident from bed to chair without using the available hoist because they were “in a hurry.” One suffered a back injury.',
      lesson:
        'Manual lifting of people without mechanical aid is a major cause of injury in care roles and often avoidable.',
    },
    keyFactsAndReferences: [
      'Mechanical aids (hoists, slide sheets) dramatically reduce handling forces.',
      'Handling plans and care plans should specify equipment and techniques.',
      'Staffing levels and time pressure influence manual handling risk.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Handling risk factors',
        bullets: [
          'Unpredictable movement from patients or residents.',
          'Twisting, reaching, or working away from the body.',
          'Underestimating the weight or mobility limitations involved.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use hoists and transfer aids according to training and care plans.',
          'Work in teams where needed and avoid awkward postures.',
          'Report and review any handling incidents or near-misses promptly.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we always use available handling aids, or are there barriers?',
      'What changes would make safe handling easier in our environment?',
    ],
    tags: ['OHS', 'Manual handling', 'Healthcare'],
  },
  {
    id: makeId('primary', 48),
    focus: FOCUS,
    shortTitle: 'Psychological safety and speaking up',
    fullTitle: 'Psychological Safety and Speaking Up – OHS',
    purpose:
      'Build a culture where people can raise concerns, mistakes, and ideas without fear of ridicule or punishment.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Concern not raised leads to repeated near-miss',
      body:
        'A worker noticed a recurring unsafe condition but did not report it, fearing they would be seen as a troublemaker. The issue contributed to another near-miss weeks later.',
      lesson:
        'If people feel unsafe speaking up, the organisation loses the chance to fix problems early.',
    },
    keyFactsAndReferences: [
      'Psychological safety supports learning from incidents and near-misses.',
      'Leaders strongly influence whether people feel safe to raise issues.',
      'Blame-heavy responses discourage reporting and transparency.',
    ],
    sections: [
      {
        id: 'elements',
        title: 'Elements of psychological safety',
        bullets: [
          'People feel able to ask questions and admit mistakes.',
          'Different viewpoints are listened to and considered.',
          'Concerns are addressed, not ignored or punished.',
        ],
      },
      {
        id: 'behaviours',
        title: 'Leader and team behaviours',
        bullets: [
          'Thank people for raising issues, even when inconvenient.',
          'Respond to reports with curiosity and problem-solving, not blame.',
          'Share outcomes and improvements from concerns raised.',
        ],
      },
    ],
    crewDiscussion: [
      'Do people here feel comfortable raising safety concerns?',
      'What behaviours from leaders would increase that comfort?',
    ],
    tags: ['OHS', 'Psychological safety', 'Culture'],
  },
  {
    id: makeId('primary', 49),
    focus: FOCUS,
    shortTitle: 'Health and safety committees and reps',
    fullTitle: 'Health and Safety Committees and Representatives – OHS',
    purpose:
      'Make health and safety committees and worker representatives effective, not just a checkbox.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Committee meets but actions stall',
      body:
        'A safety committee met regularly and recorded minutes, but actions were rarely completed. Frontline workers lost confidence in the process.',
      lesson:
        'Committees that do not resolve issues damage trust; visible follow-through matters more than meeting frequency.',
    },
    keyFactsAndReferences: [
      'Committees provide a structured way for workers and management to collaborate.',
      'Clear agendas, priorities, and follow-up drive results.',
      'Worker reps need time, support, and training to be effective.',
    ],
    sections: [
      {
        id: 'good_committee',
        title: 'What good committees do',
        bullets: [
          'Focus on significant risks and systemic issues, not just minor housekeeping.',
          'Track actions to completion and communicate outcomes.',
          'Encourage broad input from different roles and shifts.',
        ],
      },
      {
        id: 'support_reps',
        title: 'Supporting safety reps',
        bullets: [
          'Provide training and time away from normal duties.',
          'Consult reps early when planning changes that affect safety.',
          'Protect reps from negative consequences for raising concerns.',
        ],
      },
    ],
    crewDiscussion: [
      'How effective is our current safety committee or reps?',
      'What one change would make them more useful to frontline workers?',
    ],
    tags: ['OHS', 'Safety committee', 'Worker reps'],
  },
  {
    id: makeId('primary', 50),
    focus: FOCUS,
    shortTitle: 'Biological hazards and infection control',
    fullTitle: 'Biological Hazards and Infection Control – OHS',
    purpose:
      'Control exposure to biological agents such as viruses, bacteria, mould, and body fluids in relevant workplaces.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Cleaning task without proper infection controls',
      body:
        'A worker cleaned up a body fluid spill without appropriate PPE or following procedure, increasing their risk of infection.',
      lesson:
        'Biological hazards may not be visible, but poor procedures can expose workers and others.',
    },
    keyFactsAndReferences: [
      'Certain workplaces have elevated exposure to infectious materials.',
      'Standard precautions assume any blood or body fluid may be infectious.',
      'Ventilation and moisture control help reduce mould growth.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Biological hazard scenarios',
        bullets: [
          'Handling clinical waste or contaminated materials.',
          'Cleaning up body fluid spills or sharp objects.',
          'Working in damp, poorly ventilated areas with visible mould.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use appropriate PPE (gloves, masks, eye protection, gowns) as required.',
          'Follow defined cleaning, disinfection, and waste disposal procedures.',
          'Report potential exposures promptly for medical advice if needed.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do biological hazards exist in our work?',
      'Do workers know and follow the correct cleaning and disposal procedures?',
    ],
    tags: ['OHS', 'Biological hazards', 'Infection control'],
  },
  {
    id: makeId('primary', 51),
    focus: FOCUS,
    shortTitle: 'Temporary events and pop-up worksites',
    fullTitle: 'Temporary Events and Pop-Up Worksites – OHS',
    purpose:
      'Manage safety at temporary events, festivals, and pop-up sites where layout, crowds, and contractors change rapidly.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Near-miss during event bump-in',
      body:
        'During bump-in for a temporary event, multiple contractors worked in a tight space with forklifts and elevated platforms while signage and exclusion zones were still being set up.',
      lesson:
        'Temporary sites can be chaotic at the start and end of events. Planning and sequencing matter as much as the main show.',
    },
    keyFactsAndReferences: [
      'Temporary structures, power, and traffic routes may not be as robust as permanent facilities.',
      'Large public crowds increase consequences of failures.',
      'Weather and ground conditions can change rapidly during events.',
    ],
    sections: [
      {
        id: 'phases',
        title: 'Risk phases',
        bullets: [
          'Bump-in and setup with many vehicles and contractors.',
          'Live event with public and performers.',
          'Bump-out with fatigue and time pressure.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Define site rules, inductions, and traffic plans for all contractors.',
          'Sequence high-risk tasks to reduce overlaps where possible.',
          'Plan emergency response and communication for crowd situations.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we run or support any temporary events or pop-up work?',
      'What additional planning do those activities need compared to normal operations?',
    ],
    tags: ['OHS', 'Events', 'Temporary worksites'],
  },
  {
    id: makeId('primary', 52),
    focus: FOCUS,
    shortTitle: 'Learning from incidents and near-misses',
    fullTitle: 'Learning from Incidents and Near-Misses – OHS',
    purpose:
      'Shift from blaming individuals to learning from incidents and near-misses so the system gets stronger over time.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Same type of near-miss repeats',
      body:
        'A near-miss was reported and recorded but not analysed. Months later, a very similar event occurred, this time causing an injury.',
      lesson:
        'Reporting without learning wastes the opportunity to prevent repeat events.',
    },
    keyFactsAndReferences: [
      'Near-misses often share causes with serious incidents but with luckier outcomes.',
      'Investigations should look beyond the last person to touch the task.',
      'Visible changes based on learning encourage future reporting.',
    ],
    sections: [
      {
        id: 'principles',
        title: 'Principles of learning reviews',
        bullets: [
          'Focus on “how did it make sense to do it this way?” not “who is at fault?”',
          'Consider equipment, procedures, training, supervision, and workload.',
          'Involve people who do the work in identifying improvements.',
        ],
      },
      {
        id: 'follow_through',
        title: 'Follow-through',
        bullets: [
          'Prioritise and implement corrective actions.',
          'Share findings and changes with affected teams.',
          'Track whether changes are sustained over time.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently handle incident and near-miss learning?',
      'Do workers see concrete changes after they report problems?',
    ],
    tags: ['OHS', 'Incidents', 'Learning', 'Culture'],
  },
];
