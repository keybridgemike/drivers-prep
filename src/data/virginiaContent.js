// Virginia Driver's Manual content organized by topic
// Based on Virginia DMV Driver's Manual

export const topics = [
  {
    id: 'signs',
    title: 'Road Signs',
    icon: '🪧',
    color: '#e74c3c',
    description: 'Learn the shapes, colors, and meanings of Virginia road signs',
    lessons: [
      {
        title: 'Sign Shapes',
        content: [
          { type: 'heading', text: 'Sign Shapes Tell You What to Do' },
          { type: 'fact', text: '**Octagon (8 sides)** — STOP. Come to a complete stop at the stop line, crosswalk, or before entering the intersection.' },
          { type: 'fact', text: '**Triangle (upside down)** — YIELD. Slow down and give the right of way to traffic on the intersecting road.' },
          { type: 'fact', text: '**Diamond** — WARNING. Alerts you to hazards ahead like curves, merges, or road conditions.' },
          { type: 'fact', text: '**Rectangle (vertical)** — REGULATORY. Tells you about laws you must obey, like speed limits.' },
          { type: 'fact', text: '**Rectangle (horizontal)** — GUIDE. Provides information about directions, distances, and services.' },
          { type: 'fact', text: '**Pentagon (5 sides)** — SCHOOL ZONE. Watch for children and reduced speed limits.' },
          { type: 'fact', text: '**Round (circle)** — RAILROAD CROSSING ahead. Be prepared to stop.' },
          { type: 'fact', text: '**Crossbuck (X shape)** — You are AT a railroad crossing. Look both ways and yield to trains.' },
        ]
      },
      {
        title: 'Sign Colors',
        content: [
          { type: 'heading', text: 'Colors Have Meaning Too' },
          { type: 'fact', text: '**Red** — Stop, yield, or prohibition (do not enter, wrong way)' },
          { type: 'fact', text: '**Yellow** — General warning of hazards ahead' },
          { type: 'fact', text: '**Orange** — Construction and work zones' },
          { type: 'fact', text: '**Green** — Direction and guidance (highway signs, distance markers)' },
          { type: 'fact', text: '**Blue** — Motorist services (gas, food, hospital, lodging)' },
          { type: 'fact', text: '**Brown** — Recreation and cultural interest (parks, historic sites)' },
          { type: 'fact', text: '**White** — Regulatory information (speed limits, lane usage)' },
          { type: 'fact', text: '**Fluorescent Yellow-Green** — Pedestrian, bicycle, and school warnings' },
        ]
      }
    ],
    quiz: [
      { question: 'What shape is a STOP sign?', options: ['Diamond', 'Rectangle', 'Octagon (8 sides)', 'Triangle'], answer: 2 },
      { question: 'What does an upside-down triangle sign mean?', options: ['Stop', 'Yield', 'Warning', 'No Entry'], answer: 1 },
      { question: 'What color are construction zone signs?', options: ['Yellow', 'Red', 'Orange', 'Green'], answer: 2 },
      { question: 'A diamond-shaped sign indicates:', options: ['You must stop', 'A warning or hazard ahead', 'A school zone', 'Motorist services'], answer: 1 },
      { question: 'What shape indicates a school zone?', options: ['Diamond', 'Pentagon (5 sides)', 'Octagon', 'Circle'], answer: 1 },
      { question: 'Blue road signs indicate:', options: ['Warnings', 'Regulations', 'Motorist services', 'Construction'], answer: 2 },
      { question: 'A round sign warns of:', options: ['A curve ahead', 'A railroad crossing ahead', 'A school zone', 'A stop ahead'], answer: 1 },
      { question: 'What color are guide signs (directions, distances)?', options: ['Blue', 'White', 'Green', 'Yellow'], answer: 2 },
      { question: 'Fluorescent yellow-green signs warn about:', options: ['Construction zones', 'Railroad crossings', 'Pedestrians, bikes, and schools', 'Motorist services'], answer: 2 },
      { question: 'A crossbuck (X-shaped) sign means:', options: ['Railroad crossing ahead', 'You are AT a railroad crossing', 'Intersection ahead', 'No crossing'], answer: 1 },
    ]
  },
  {
    id: 'signals',
    title: 'Traffic Signals',
    icon: '🚦',
    color: '#2ecc71',
    description: 'Understand traffic lights, arrows, and flashing signals',
    lessons: [
      {
        title: 'Traffic Light Basics',
        content: [
          { type: 'heading', text: 'Steady Traffic Signals' },
          { type: 'fact', text: '**Steady Red** — STOP. Remain stopped until the light turns green. You MAY turn right on red after stopping, unless a sign prohibits it.' },
          { type: 'fact', text: '**Steady Yellow** — CAUTION. The light is about to turn red. Stop if you can safely do so; if you\'re already in the intersection, continue through.' },
          { type: 'fact', text: '**Steady Green** — GO. Proceed if the intersection is clear. You must still yield to pedestrians and vehicles already in the intersection.' },
          { type: 'fact', text: '**Green Arrow** — You may go in the direction of the arrow. This is a protected turn — oncoming traffic has a red light.' },
          { type: 'fact', text: '**Yellow Arrow** — The protected turn is ending. Prepare to stop or complete your turn if safe.' },
          { type: 'fact', text: '**Red Arrow** — Do NOT turn in that direction. Wait for a green arrow or green light.' },
        ]
      },
      {
        title: 'Flashing Signals & Special Situations',
        content: [
          { type: 'heading', text: 'Flashing and Special Signals' },
          { type: 'fact', text: '**Flashing Red** — Treat as a STOP sign. Come to a complete stop, then proceed when safe.' },
          { type: 'fact', text: '**Flashing Yellow** — CAUTION. Slow down and proceed with care.' },
          { type: 'fact', text: '**Broken/Dark Signal** — Treat as a 4-way stop. All drivers must stop and proceed in order.' },
          { type: 'fact', text: '**Left turn on red**: In Virginia, you may turn LEFT on red ONLY from a one-way street onto another one-way street (after stopping).' },
          { type: 'tip', text: 'Remember: When a traffic light is not working, treat the intersection as an all-way stop!' },
        ]
      }
    ],
    quiz: [
      { question: 'At a steady red light, you may:', options: ['Never turn', 'Turn right after stopping (unless posted otherwise)', 'Turn left freely', 'Proceed if no cars are coming'], answer: 1 },
      { question: 'A flashing red light should be treated as:', options: ['A yield sign', 'A stop sign', 'A green light', 'A warning'], answer: 1 },
      { question: 'What does a green arrow mean?', options: ['Yield and turn', 'Protected turn — go in that direction', 'Caution, turn carefully', 'Only for emergency vehicles'], answer: 1 },
      { question: 'When a traffic signal is completely dark (not working), you should:', options: ['Proceed with caution', 'Treat it as a yield', 'Treat it as an all-way stop', 'Wait for it to be fixed'], answer: 2 },
      { question: 'A flashing yellow light means:', options: ['Stop', 'Speed up', 'Slow down and proceed with caution', 'Turn around'], answer: 2 },
      { question: 'In Virginia, when can you turn LEFT on red?', options: ['Never', 'Anytime after stopping', 'From a one-way street onto a one-way street', 'Only at marked intersections'], answer: 2 },
      { question: 'A steady yellow light means:', options: ['Speed up to get through', 'The light is about to turn red — stop if safe', 'Yield to oncoming traffic', 'Caution, school zone'], answer: 1 },
      { question: 'A red arrow means:', options: ['Stop, then turn', 'Do NOT turn in that direction', 'Yield to oncoming traffic', 'Turn with caution'], answer: 1 },
    ]
  },
  {
    id: 'right-of-way',
    title: 'Right of Way',
    icon: '🤝',
    color: '#3498db',
    description: 'Know who goes first at intersections, crosswalks, and more',
    lessons: [
      {
        title: 'Right of Way Rules',
        content: [
          { type: 'heading', text: 'Who Goes First?' },
          { type: 'fact', text: '**At a 4-way stop**: The first vehicle to stop goes first. If two arrive at the same time, the vehicle on the RIGHT goes first.' },
          { type: 'fact', text: '**Uncontrolled intersection** (no signs or signals): Yield to the vehicle on the RIGHT.' },
          { type: 'fact', text: '**Turning left**: You must yield to oncoming traffic going straight or turning right.' },
          { type: 'fact', text: '**Entering a road from a driveway or alley**: You must yield to ALL traffic on the road and pedestrians on the sidewalk.' },
          { type: 'fact', text: '**Pedestrians in crosswalks**: You MUST yield to pedestrians. This includes unmarked crosswalks (any intersection).' },
          { type: 'fact', text: '**Emergency vehicles** with lights/sirens: Pull over to the RIGHT and STOP. If you\'re in an intersection, clear it first, then pull over.' },
          { type: 'fact', text: '**Funeral processions**: Yield the right of way. Do not cut through, join, or interfere with a funeral procession.' },
          { type: 'tip', text: 'Right of way is something you GIVE, not something you take. Even if you have the right of way, avoid a crash!' },
        ]
      },
      {
        title: 'Roundabouts',
        content: [
          { type: 'heading', text: 'Navigating Roundabouts' },
          { type: 'fact', text: '**Entering**: YIELD to traffic already in the roundabout (coming from your LEFT).' },
          { type: 'fact', text: '**Inside**: Keep moving in a counter-clockwise direction. Do not stop inside the roundabout.' },
          { type: 'fact', text: '**Exiting**: Use your RIGHT turn signal to indicate your exit.' },
          { type: 'fact', text: '**Emergency vehicles**: If an emergency vehicle approaches while you\'re in a roundabout, exit first, then pull over.' },
          { type: 'tip', text: 'Never pass or go around large vehicles in a roundabout — trucks need extra space to maneuver!' },
        ]
      }
    ],
    quiz: [
      { question: 'At a 4-way stop, if two cars arrive at the same time, who goes first?', options: ['The car on the left', 'The car on the right', 'The car going straight', 'The larger vehicle'], answer: 1 },
      { question: 'When turning left, you must yield to:', options: ['No one if you arrived first', 'Only pedestrians', 'Oncoming traffic going straight or turning right', 'Only emergency vehicles'], answer: 2 },
      { question: 'When entering a roundabout, you must:', options: ['Stop completely', 'Speed up to merge', 'Yield to traffic already in the roundabout', 'Honk to alert other drivers'], answer: 2 },
      { question: 'An emergency vehicle with flashing lights approaches. You should:', options: ['Speed up to get out of the way', 'Stop wherever you are', 'Pull over to the RIGHT and stop', 'Pull over to the LEFT and stop'], answer: 2 },
      { question: 'At an intersection with no signs or signals, you should yield to:', options: ['The vehicle on your left', 'The vehicle on your right', 'The fastest vehicle', 'Nobody — just go'], answer: 1 },
      { question: 'Must you yield to pedestrians in unmarked crosswalks?', options: ['No, only marked crosswalks', 'Yes, always', 'Only during school hours', 'Only if they wave'], answer: 1 },
      { question: 'Traffic in a roundabout flows:', options: ['Clockwise', 'Counter-clockwise', 'Either direction', 'Alternating'], answer: 1 },
      { question: 'When pulling out of a driveway onto a road, you must yield to:', options: ['Only cars coming from the left', 'All traffic on the road and pedestrians on the sidewalk', 'Only pedestrians', 'Nobody if you signal'], answer: 1 },
    ]
  },
  {
    id: 'speed-limits',
    title: 'Speed & Safe Driving',
    icon: '⚡',
    color: '#f39c12',
    description: 'Virginia speed limits, following distances, and safe driving practices',
    lessons: [
      {
        title: 'Virginia Speed Limits',
        content: [
          { type: 'heading', text: 'Know Your Speed Limits' },
          { type: 'fact', text: '**Residential areas**: 25 mph (unless otherwise posted)' },
          { type: 'fact', text: '**Business/urban areas**: 25 mph (unless otherwise posted)' },
          { type: 'fact', text: '**School zones**: 25 mph (when flashing or children present)' },
          { type: 'fact', text: '**Non-hard-surfaced roads**: 35 mph' },
          { type: 'fact', text: '**All other roads**: 55 mph (unless otherwise posted)' },
          { type: 'fact', text: '**Interstate highways**: 55-70 mph (as posted; varies by area)' },
          { type: 'fact', text: '**Reckless driving by speed**: In Virginia, driving 20+ mph over the speed limit OR over 85 mph (regardless of the speed limit) is reckless driving — a criminal misdemeanor!' },
          { type: 'tip', text: 'Virginia takes speeding seriously. Reckless driving is a Class 1 misdemeanor that can result in jail time, heavy fines, and license suspension.' },
        ]
      },
      {
        title: 'Following Distance & Conditions',
        content: [
          { type: 'heading', text: 'Safe Following Distance' },
          { type: 'fact', text: '**3-second rule**: Keep at least 3 seconds of following distance behind the car ahead. Pick a fixed point and count "one-thousand-one, one-thousand-two, one-thousand-three."' },
          { type: 'fact', text: '**Bad weather**: Increase following distance to 4-6 seconds in rain, fog, or snow.' },
          { type: 'fact', text: '**Following large trucks**: Increase distance — if you can\'t see the truck\'s mirrors, the truck driver can\'t see you.' },
          { type: 'heading', text: 'Adjusting for Conditions' },
          { type: 'fact', text: '**Hydroplaning**: At 35+ mph, tires can ride on top of water. Slow down in rain, especially in the first few minutes.' },
          { type: 'fact', text: '**Fog**: Use LOW beam headlights (not high beams — they reflect off fog). Reduce speed significantly.' },
          { type: 'fact', text: '**Night driving**: Reduce speed. Use high beams on dark roads, but switch to low beams within 500 feet of an oncoming vehicle.' },
        ]
      }
    ],
    quiz: [
      { question: 'The default speed limit in a Virginia residential area is:', options: ['15 mph', '20 mph', '25 mph', '35 mph'], answer: 2 },
      { question: 'In Virginia, reckless driving by speed means going:', options: ['10+ mph over the limit', '15+ mph over the limit', '20+ mph over the limit OR over 85 mph', '30+ mph over the limit'], answer: 2 },
      { question: 'The recommended following distance in good conditions is:', options: ['1 second', '2 seconds', '3 seconds', '5 seconds'], answer: 2 },
      { question: 'The default speed limit on roads that are not otherwise posted is:', options: ['35 mph', '45 mph', '55 mph', '65 mph'], answer: 2 },
      { question: 'In fog, you should use:', options: ['High beam headlights', 'Low beam headlights', 'Hazard flashers only', 'No lights'], answer: 1 },
      { question: 'Reckless driving in Virginia is:', options: ['A traffic infraction', 'A civil offense', 'A Class 1 misdemeanor (criminal)', 'Just a warning'], answer: 2 },
      { question: 'You should switch from high beams to low beams when within ___ feet of an oncoming vehicle:', options: ['200 feet', '300 feet', '500 feet', '1000 feet'], answer: 2 },
      { question: 'Hydroplaning can begin at speeds as low as:', options: ['25 mph', '35 mph', '45 mph', '55 mph'], answer: 1 },
      { question: 'The speed limit in a school zone (when active) is:', options: ['15 mph', '20 mph', '25 mph', '30 mph'], answer: 2 },
      { question: 'In bad weather, your following distance should be:', options: ['2 seconds', '3 seconds', '4-6 seconds', '10 seconds'], answer: 2 },
    ]
  },
  {
    id: 'parking',
    title: 'Parking Rules',
    icon: '🅿️',
    color: '#9b59b6',
    description: 'Where you can and cannot park in Virginia',
    lessons: [
      {
        title: 'Parking Laws',
        content: [
          { type: 'heading', text: 'Where NOT to Park' },
          { type: 'fact', text: '**On a sidewalk** — never!' },
          { type: 'fact', text: '**In front of a driveway** — you\'ll block someone in' },
          { type: 'fact', text: '**Within 15 feet of a fire hydrant**' },
          { type: 'fact', text: '**Within 20 feet of an intersection** (of the crosswalk)' },
          { type: 'fact', text: '**Within 50 feet of a railroad crossing**' },
          { type: 'fact', text: '**On a bridge or overpass**' },
          { type: 'fact', text: '**In a fire lane** (marked with red curb/signs)' },
          { type: 'fact', text: '**Double parking** (parking next to another parked car in the road) is illegal' },
          { type: 'fact', text: '**Handicapped spaces**: Only with a valid disability placard or license plate. Fine up to $500!' },
          { type: 'heading', text: 'Parking on Hills' },
          { type: 'fact', text: '**Uphill with curb**: Turn wheels AWAY from the curb (left). If brakes fail, the curb will stop your car.' },
          { type: 'fact', text: '**Downhill with curb**: Turn wheels TOWARD the curb (right). The curb stops your car from rolling.' },
          { type: 'fact', text: '**No curb (uphill or downhill)**: Turn wheels to the RIGHT (toward the shoulder). Car rolls off the road, not into traffic.' },
          { type: 'tip', text: 'Memory trick for hills: "No curb? Go right." With a curb? Turn wheels so the car rolls INTO the curb, not into traffic.' },
        ]
      }
    ],
    quiz: [
      { question: 'How far must you park from a fire hydrant?', options: ['5 feet', '10 feet', '15 feet', '25 feet'], answer: 2 },
      { question: 'When parked DOWNHILL with a curb, turn your wheels:', options: ['Away from the curb (left)', 'Toward the curb (right)', 'Straight ahead', 'It doesn\'t matter'], answer: 1 },
      { question: 'When parked UPHILL with a curb, turn your wheels:', options: ['Toward the curb (right)', 'Away from the curb (left)', 'Straight ahead', 'To the right always'], answer: 1 },
      { question: 'How far must you park from an intersection?', options: ['10 feet', '15 feet', '20 feet', '50 feet'], answer: 2 },
      { question: 'How far must you park from a railroad crossing?', options: ['15 feet', '25 feet', '50 feet', '100 feet'], answer: 2 },
      { question: 'When parked on a hill with NO curb, turn your wheels:', options: ['To the left', 'To the right (toward shoulder)', 'Straight', 'Either direction'], answer: 1 },
      { question: 'The fine for illegally parking in a handicapped space can be up to:', options: ['$100', '$250', '$500', '$1000'], answer: 2 },
      { question: 'Is double parking legal in Virginia?', options: ['Yes, if you leave flashers on', 'Yes, for under 5 minutes', 'No, it is always illegal', 'Only in emergencies'], answer: 2 },
    ]
  },
  {
    id: 'alcohol',
    title: 'Alcohol & Drugs',
    icon: '🚫',
    color: '#e67e22',
    description: 'Virginia\'s strict laws for underage drinking and driving under the influence',
    lessons: [
      {
        title: 'DUI Laws & Zero Tolerance',
        content: [
          { type: 'heading', text: 'Virginia DUI Laws' },
          { type: 'fact', text: '**BAC limit (21+)**: 0.08% blood alcohol concentration' },
          { type: 'fact', text: '**BAC limit (under 21)**: 0.02% — Virginia has a ZERO TOLERANCE law for underage drinking and driving' },
          { type: 'fact', text: '**BAC limit (commercial drivers)**: 0.04%' },
          { type: 'fact', text: '**Implied consent**: By driving in Virginia, you have agreed to take a breath or blood test if suspected of DUI. Refusing = automatic 1-year license suspension.' },
          { type: 'fact', text: '**First DUI offense**: Up to 12 months in jail, $250-$2,500 fine, 1-year license revocation, mandatory alcohol education program.' },
          { type: 'fact', text: '**Open container**: Open containers of alcohol in the passenger area of a vehicle are illegal in Virginia.' },
          { type: 'heading', text: 'Effects of Alcohol on Driving' },
          { type: 'fact', text: 'Alcohol affects judgment FIRST, before coordination — so you feel fine but are already impaired.' },
          { type: 'fact', text: 'Even one drink can impair driving ability. There is no safe amount of alcohol for driving.' },
          { type: 'fact', text: 'Coffee, cold showers, and fresh air do NOT sober you up. Only TIME reduces BAC.' },
          { type: 'tip', text: 'The safest choice is always: Don\'t drink and drive. Use a designated driver, ride-share, or call for a ride.' },
        ]
      }
    ],
    quiz: [
      { question: 'The legal BAC limit for drivers under 21 in Virginia is:', options: ['0.00%', '0.02%', '0.05%', '0.08%'], answer: 1 },
      { question: 'The legal BAC limit for drivers 21 and older is:', options: ['0.02%', '0.05%', '0.08%', '0.10%'], answer: 2 },
      { question: 'Refusing a breath test in Virginia results in:', options: ['A warning', 'A fine only', 'Automatic 1-year license suspension', 'Nothing, you can refuse'], answer: 2 },
      { question: 'What sobers you up?', options: ['Coffee', 'A cold shower', 'Only time', 'Fresh air'], answer: 2 },
      { question: '"Implied consent" means:', options: ['You must consent to a vehicle search', 'By driving, you\'ve agreed to take a BAC test if suspected of DUI', 'You consent to follow speed limits', 'Police can stop you anytime'], answer: 1 },
      { question: 'Alcohol impairs your ___ first:', options: ['Vision', 'Coordination', 'Judgment', 'Hearing'], answer: 2 },
      { question: 'Open containers of alcohol in a vehicle are:', options: ['OK if in the back seat', 'OK if sealed', 'Illegal in the passenger area', 'Only illegal for the driver'], answer: 2 },
      { question: 'Virginia\'s zero tolerance law applies to drivers under age:', options: ['16', '18', '19', '21'], answer: 3 },
    ]
  },
  {
    id: 'license',
    title: 'Getting Your License',
    icon: '📋',
    color: '#1abc9c',
    description: 'Virginia learner\'s permit and licensing requirements for teens',
    lessons: [
      {
        title: 'Learner\'s Permit (Under 18)',
        content: [
          { type: 'heading', text: 'Getting Your Learner\'s Permit' },
          { type: 'fact', text: '**Minimum age**: 15 years and 6 months' },
          { type: 'fact', text: '**Required**: Pass a two-part knowledge exam (signs + general knowledge) and vision test' },
          { type: 'fact', text: '**Driver education**: Must complete a state-approved driver education course (36 classroom hours + 14 behind-the-wheel hours with an instructor)' },
          { type: 'fact', text: '**Parent/guardian**: Must sign the application. The parent can revoke driving privileges at any time!' },
          { type: 'heading', text: 'Learner\'s Permit Restrictions' },
          { type: 'fact', text: '**Supervising driver**: Must always drive with a licensed driver who is 21+ and has held a valid license for 3+ years (or a licensed spouse/parent 18+).' },
          { type: 'fact', text: '**Must hold permit for 9 months** before getting a license' },
          { type: 'fact', text: '**Must log 45 hours of driving practice** (15 of those at night) certified by a parent/guardian' },
          { type: 'fact', text: '**No cell phone use** — not even hands-free (for permit holders under 18)' },
        ]
      },
      {
        title: 'Provisional License (Under 18)',
        content: [
          { type: 'heading', text: 'Your First License' },
          { type: 'fact', text: '**Passenger limit**: For the first year, only 1 passenger under 21 (unless family members). After the first year, up to 3 passengers under 21.' },
          { type: 'fact', text: '**Curfew**: No driving from midnight to 4 AM (exceptions for work, school activities, emergencies, and driving to/from a licensed driver education program).' },
          { type: 'fact', text: '**Cell phones**: No cell phone use at all while driving (not even hands-free) until age 18.' },
          { type: 'fact', text: '**Full license**: At age 18, restrictions are removed and you receive a full (unrestricted) driver\'s license.' },
          { type: 'tip', text: 'Key numbers to remember: 15½ for permit, 9 months holding period, 45 practice hours, midnight-4AM curfew!' },
        ]
      }
    ],
    quiz: [
      { question: 'The minimum age for a learner\'s permit in Virginia is:', options: ['15 years', '15 years and 6 months', '16 years', '16 years and 6 months'], answer: 1 },
      { question: 'How long must you hold a learner\'s permit before getting a license?', options: ['3 months', '6 months', '9 months', '12 months'], answer: 2 },
      { question: 'How many hours of driving practice must you log?', options: ['25 hours', '35 hours', '45 hours', '60 hours'], answer: 2 },
      { question: 'Of your required practice hours, how many must be at night?', options: ['5 hours', '10 hours', '15 hours', '20 hours'], answer: 2 },
      { question: 'The provisional license curfew is:', options: ['10 PM - 5 AM', '11 PM - 5 AM', 'Midnight - 4 AM', '1 AM - 5 AM'], answer: 2 },
      { question: 'During the first year with a provisional license, how many passengers under 21 can you carry?', options: ['None', '1 (unless family)', '2', '3'], answer: 1 },
      { question: 'Your supervising driver must be at least ___ years old with ___ years of driving experience:', options: ['18, 1 year', '21, 3 years', '25, 5 years', '18, 3 years'], answer: 1 },
      { question: 'Can a permit holder under 18 use a hands-free phone while driving?', options: ['Yes, hands-free is OK', 'No, no cell phone use at all', 'Only for GPS', 'Only for emergencies'], answer: 1 },
      { question: 'Driving restrictions are fully removed at age:', options: ['16', '17', '18', '21'], answer: 2 },
      { question: 'Driver education requires ___ classroom hours and ___ behind-the-wheel hours:', options: ['20, 10', '30, 7', '36, 14', '40, 20'], answer: 2 },
    ]
  },
  {
    id: 'lanes',
    title: 'Lanes & Pavement',
    icon: '🛣️',
    color: '#34495e',
    description: 'Road markings, lane usage, and pavement markings explained',
    lessons: [
      {
        title: 'Lane Markings',
        content: [
          { type: 'heading', text: 'Road Line Colors & Patterns' },
          { type: 'fact', text: '**Yellow lines** separate traffic going in OPPOSITE directions.' },
          { type: 'fact', text: '**White lines** separate traffic going in the SAME direction.' },
          { type: 'fact', text: '**Broken/dashed lines** — you MAY pass or change lanes (when safe).' },
          { type: 'fact', text: '**Solid lines** — do NOT cross (no passing, no lane changing).' },
          { type: 'fact', text: '**Double yellow lines**: No passing from either direction.' },
          { type: 'fact', text: '**Solid + broken yellow**: You may pass only if the broken line is on YOUR side.' },
          { type: 'heading', text: 'Special Lanes' },
          { type: 'fact', text: '**HOV lanes**: High-Occupancy Vehicle lanes require 2+ (or 3+) people. Check signs for requirements.' },
          { type: 'fact', text: '**Turn lanes (center two-way left-turn lane)**: Marked with solid yellow + broken yellow lines on both sides. Used ONLY for turning left — never for travel or passing!' },
          { type: 'fact', text: '**Shared lane markings (sharrows)**: Bicycle symbols on the road indicate shared lanes — give cyclists space!' },
        ]
      }
    ],
    quiz: [
      { question: 'Yellow center lines separate traffic traveling in:', options: ['The same direction', 'Opposite directions', 'HOV lanes', 'Turn lanes'], answer: 1 },
      { question: 'White lane lines separate traffic traveling in:', options: ['Opposite directions', 'The same direction', 'School zones', 'Work zones'], answer: 1 },
      { question: 'A broken (dashed) line means:', options: ['No passing', 'You may pass when safe', 'Road edge', 'Construction zone'], answer: 1 },
      { question: 'Double yellow lines mean:', options: ['Pass with caution', 'No passing from either direction', 'One-way road', 'HOV lane'], answer: 1 },
      { question: 'A center two-way left-turn lane should be used for:', options: ['Passing slow traffic', 'Traveling short distances', 'Turning left only', 'Merging onto the highway'], answer: 2 },
      { question: 'If there\'s a solid + broken yellow line, who can pass?', options: ['Both sides', 'The side with the broken line', 'The side with the solid line', 'Neither side'], answer: 1 },
      { question: 'HOV lanes require at least ___ people in the vehicle:', options: ['1', '2 or 3 (check signs)', '4', '5'], answer: 1 },
      { question: 'A solid white line means:', options: ['You may change lanes freely', 'Do not cross or change lanes', 'One-way traffic', 'Bicycle lane'], answer: 1 },
    ]
  },
  {
    id: 'safety',
    title: 'Vehicle Safety',
    icon: '🛡️',
    color: '#c0392b',
    description: 'Seat belts, child seats, and vehicle safety requirements',
    lessons: [
      {
        title: 'Safety Equipment & Laws',
        content: [
          { type: 'heading', text: 'Seat Belt & Safety Laws' },
          { type: 'fact', text: '**Seat belts**: REQUIRED for the driver and ALL passengers. Virginia\'s seat belt law is a primary enforcement law — you can be pulled over just for not wearing one.' },
          { type: 'fact', text: '**Child restraints**: Children under 8 must be in an appropriate child restraint (car seat or booster) unless they are 4\'9" or taller.' },
          { type: 'fact', text: '**Rear-facing car seats**: Children under 2 must ride rear-facing (unless they exceed the seat\'s height/weight limits).' },
          { type: 'fact', text: '**Headlights**: Required from sunset to sunrise, and whenever you use windshield wipers (rain/snow/fog).' },
          { type: 'fact', text: '**Move Over Law**: When approaching stopped emergency vehicles, tow trucks, or highway maintenance vehicles with flashing lights, you MUST move over one lane if possible. If not possible, slow down.' },
          { type: 'heading', text: 'Cell Phone Laws' },
          { type: 'fact', text: '**Handheld phones**: Virginia bans handheld cell phone use while driving for ALL drivers (hands-free is OK for adults 18+).' },
          { type: 'fact', text: '**Under 18**: NO cell phone use at all — not even hands-free.' },
          { type: 'fact', text: '**Texting while driving**: Illegal for ALL drivers. It\'s also extremely dangerous — at 55 mph, looking at your phone for 5 seconds means driving the length of a football field blind.' },
        ]
      }
    ],
    quiz: [
      { question: 'Virginia\'s seat belt law is:', options: ['Secondary (only ticketed if stopped for another reason)', 'Primary (you can be pulled over for it)', 'Only for front seat passengers', 'Only for highways'], answer: 1 },
      { question: 'Children must use a child restraint until:', options: ['Age 5', 'Age 6', 'Age 8 (or 4\'9" tall)', 'Age 10'], answer: 2 },
      { question: 'Headlights are required whenever you:', options: ['Use your windshield wipers', 'Drive in a city', 'Are on a highway', 'Drive above 45 mph'], answer: 0 },
      { question: 'The Move Over Law applies to:', options: ['Only police cars', 'Only ambulances', 'Emergency vehicles, tow trucks, and highway maintenance', 'Only school buses'], answer: 2 },
      { question: 'Can an 18-year-old use a hands-free phone while driving?', options: ['No, never', 'Yes, hands-free is OK for 18+', 'Only for navigation', 'Only on highways'], answer: 1 },
      { question: 'Texting while driving in Virginia is:', options: ['Legal if stopped at a red light', 'Legal for adults only', 'Illegal for ALL drivers', 'Only illegal in school zones'], answer: 2 },
      { question: 'Children under 2 must ride:', options: ['In the front seat', 'Rear-facing in a car seat', 'Forward-facing in a car seat', 'In a booster seat'], answer: 1 },
      { question: 'At 55 mph, looking at your phone for 5 seconds is like driving blind for:', options: ['A car length', 'Half a football field', 'A full football field', 'Two football fields'], answer: 2 },
    ]
  },
  {
    id: 'emergencies',
    title: 'Emergencies & Crashes',
    icon: '🆘',
    color: '#8e44ad',
    description: 'What to do in a crash, breakdown, or emergency situation',
    lessons: [
      {
        title: 'Crash Procedures',
        content: [
          { type: 'heading', text: 'If You\'re in a Crash' },
          { type: 'fact', text: '**STOP immediately** — leaving the scene of a crash (hit and run) is a crime in Virginia.' },
          { type: 'fact', text: '**Call 911** if there are injuries. Move injured people only if there\'s immediate danger (fire, traffic).' },
          { type: 'fact', text: '**Exchange information**: Name, address, driver\'s license number, registration, and insurance with the other driver(s).' },
          { type: 'fact', text: '**Report**: You must file a crash report if the crash involves injury, death, or property damage of $1,500+.' },
          { type: 'fact', text: '**Move vehicles**: If possible and safe, move vehicles out of traffic to prevent additional crashes.' },
          { type: 'heading', text: 'Emergency Situations' },
          { type: 'fact', text: '**Tire blowout**: Grip the steering wheel firmly, take your foot off the gas (don\'t brake hard), and steer straight. Slow down gradually and pull off the road.' },
          { type: 'fact', text: '**Brake failure**: Pump the brakes rapidly. If that doesn\'t work, use the parking/emergency brake. Shift to a lower gear. Look for an escape route (soft shoulder, uphill road).' },
          { type: 'fact', text: '**Skidding**: Take your foot off the gas. Don\'t brake. Steer in the direction you want to go (turn INTO the skid).' },
          { type: 'fact', text: '**Vehicle in water**: Unbuckle, open or break the window, swim out. Do NOT try to open the door until pressure equalizes.' },
        ]
      }
    ],
    quiz: [
      { question: 'If you\'re in a crash, the first thing you must do is:', options: ['Call your insurance', 'Leave to get help', 'STOP immediately', 'Move the vehicles'], answer: 2 },
      { question: 'You must file a crash report if property damage exceeds:', options: ['$500', '$1,000', '$1,500', '$2,500'], answer: 2 },
      { question: 'If your tire blows out, you should:', options: ['Brake hard immediately', 'Grip the wheel and slowly decelerate', 'Speed up to maintain control', 'Turn sharply to the shoulder'], answer: 1 },
      { question: 'Leaving the scene of a crash (hit and run) is:', options: ['Just a traffic violation', 'A civil matter', 'A crime', 'OK if no one is hurt'], answer: 2 },
      { question: 'If your car starts skidding, you should:', options: ['Brake hard', 'Steer in the direction you want to go', 'Steer in the opposite direction', 'Accelerate'], answer: 1 },
      { question: 'If your brakes fail, the first thing to try is:', options: ['Turn off the car', 'Pump the brakes rapidly', 'Open the door and jump out', 'Shift to reverse'], answer: 1 },
      { question: 'In a crash, you should move injured people:', options: ['Always, to the sidewalk', 'Never', 'Only if there\'s immediate danger', 'Only if they can walk'], answer: 2 },
      { question: 'If your vehicle goes into water, you should:', options: ['Wait for rescue', 'Try to open the door immediately', 'Unbuckle and exit through the window', 'Call 911 first'], answer: 2 },
    ]
  },
];

export function getTopicById(id) {
  return topics.find(t => t.id === id);
}

export function getTotalQuestions() {
  return topics.reduce((sum, t) => sum + t.quiz.length, 0);
}
