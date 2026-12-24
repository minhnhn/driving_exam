export default {
  id: 'vehicle', title: 'Your vehicle and seat belts', weight: 2,
  blurb: 'Belts, child seats, mirrors, tires and insurance',
  lessons: [
    { title: 'Seat belts and children', src: ['guide'], points: [
      'Everyone must wear a belt or ride in an approved child seat.',
      'Lap belt low on the hips. Shoulder belt across the chest, never behind the back or under the arm.',
      'Rear-facing seat until age 2, then a harness until at least age 4, then a booster.',
      'A booster is needed until the child is about 4 feet 9 inches tall.',
      'Children under 13 ride in the back seat, because of airbags.' ] },
    { title: 'Seat, wheel and mirrors', src: ['guide'], points: [
      'Sit with at least 10 inches between your chest and the steering wheel.',
      'Hold the wheel at 9 and 3, or 10 and 2.',
      'Use one hand at the top of the wheel only for backing up, while you look behind you.',
      'Adjust mirrors every time. They reduce blind zones but don’t remove them.',
      'Clear all snow, ice and frost from the glass before you drive.' ] },
    { title: 'Lights and hand signals', src: ['guide'], art: ['handleft', 'handright', 'handstop'], points: [
      'Your left arm, out of the window, can replace broken lights.',
      'Straight out: left turn. Bent up: right turn. Bent down: stopping.',
      'Brake lights must be visible from 100 feet.',
      'Daytime running lights don’t turn on your taillights. Use your headlights in rain and fog.' ] },
    { title: 'Tires and safety technology', src: ['guide'], points: [
      'Tread must be at least 2/32 of an inch deep.',
      'Find the right tire pressure on the driver’s door label.',
      'Blind spot alerts and automatic braking help you, but you are still the driver. Keep checking yourself.' ] },
    { title: 'Insurance', src: ['guide'], points: [
      'You must carry proof of liability insurance.',
      'The minimum is $25,000 for one person, $50,000 for two or more people, and $10,000 for property.' ] },
    { title: 'Loads, animals and ferries', src: ['guide'], points: [
      'Driving with an unsecured load is illegal. Tie it down with rope, netting or straps.',
      'An animal in a truck bed needs a harness or an enclosure.',
      'In a ferry line, don’t cut in, and don’t block driveways or intersections. Bicyclists may pass the line.' ] },
  ],
  questions: [
    ['ve01', 'Who must wear a seat belt or use a child seat?', ['Everyone in the vehicle', 'Only the driver', 'Only people in front', 'Only people under 18'], 'Washington law covers every person in the vehicle.'],
    ['ve02', 'Until about what height does a child need a booster seat?', ['4 feet 9 inches', '3 feet 6 inches', '4 feet', '5 feet 6 inches'], 'Below that height, an adult belt usually doesn’t fit safely.'],
    ['ve03', 'Where should children under 13 ride?', ['In the back seat', 'In the front seat with the belt on', 'On an adult’s lap', 'Anywhere, if they wear a belt'], 'Front airbags can injure children.'],
    ['ve04', 'What is the least tread depth allowed on your tires?', ['2/32 of an inch', '6/32 of an inch', '1 inch', '1/2 of an inch'], 'Worn tires stop more slowly and hydroplane sooner.'],
    ['ve05', 'You put your left arm straight out of the window. What does it mean?', ['You are turning left', 'You are turning right', 'You are stopping', 'Others may pass you'], 'Arm straight out means left, bent up means right, and bent down means stopping.', 'handleft'],
    ['ve06', 'What does this hand signal mean?', ['Right turn', 'Left turn', 'Stopping', 'Backing up'], 'The left arm bent upward signals a right turn.', 'handright'],
    ['ve07', 'What does this hand signal mean?', ['Slowing or stopping', 'Right turn', 'Left turn', 'You may go ahead'], 'The left arm bent downward signals that you are slowing or stopping.', 'handstop'],
    ['ve08', 'How far should your chest be from the steering wheel?', ['At least 10 inches', 'At least 3 inches', 'At least 24 inches', 'As close as possible'], 'The airbag needs that space to open safely.'],
    ['ve09', 'Where should your hands be on the steering wheel?', ['At 9 and 3, or 10 and 2', 'At 12, with one hand', 'Both at 6', 'At 5 and 7'], 'Hold the wheel on opposite sides, on the top half.'],
    ['ve10', 'Your car has blind spot alerts. Must you still look over your shoulder?', ['Yes, every time', 'No, the car does it for you', 'Only at night', 'Only when the alert sounds'], 'Sensors can be dirty and can miss things.'],
    ['ve11', 'Where do you find the right pressure for your tires?', ['On the driver’s door label or in the owner’s manual', 'On the fuel cap or beside the gas pump', 'On your license', 'On the windshield'], 'Check the pressure regularly.'],
    ['ve12', 'It is a frosty morning. How much of the glass must you clear?', ['All of it', 'A small hole in front of you', 'Only the windshield', 'Only what the wipers reach'], 'Clear all snow, ice and frost so that you can see in every direction.'],
    ['ve13', 'What must you be able to show about insurance?', ['Proof of liability coverage', 'Proof of life insurance', 'Nothing, because it is optional', 'A receipt for your last repair'], 'Keep proof with you or in the vehicle.'],
    ['ve14', 'How should a lap belt sit?', ['Low across the hips', 'Across the stomach', 'Across the chest', 'Loose on the legs'], 'On the hips, strong bones take the force of a crash.'],
    ['ve15', 'What is the least liability insurance for injury to one person?', ['$25,000', '$5,000', '$10,000', '$100,000'], 'The minimums are $25,000 for one person, $50,000 for two or more, and $10,000 for property.'],
    ['ve16', 'You carry furniture in an open truck bed. What must you do?', ['Tie it down so that nothing can fall or slide', 'Drive below 45 mph', 'Have a passenger hold it and drive slowly', 'Turn on your hazard lights'], 'Driving with an unsecured load is against the law.'],
    ['ve17', 'May a dog ride in the open bed of a truck?', ['Only with a harness or an enclosure', 'Yes, if it is trained to lie down', 'Yes, below 25 mph', 'Yes, on local streets'], 'The animal must not be able to jump or fall out.'],
    ['ve18', 'You are slowing where the driver behind you may not expect it. How do you warn them?', ['Tap your brake pedal three or four times', 'Honk twice', 'Wave your right arm out of the window', 'Flash your high beams'], 'The flashing brake lights catch their attention.'],
  ],
};
