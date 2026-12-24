export default {
  id: 'big-vehicles', title: 'Buses, trucks, trains and sirens', weight: 3,
  blurb: 'School bus stops, truck blind zones, rail crossings',
  lessons: [
    { title: 'School buses', src: ['guide', 'bus'], points: [
      'Flashing yellow: slow down, the bus is about to stop. Flashing red with the stop sign out: stop.',
      'Two-lane road: traffic in both directions stops.',
      'Behind the bus: you always stop, however many lanes there are.',
      'Coming toward the bus: the guide says you don’t need to stop if the road has three or more lanes and a median or barrier.',
      'State law is slightly wider. It lets oncoming drivers continue on any road with three or more marked lanes. If in doubt, stop.',
      'Wait until the lights stop and the sign folds in. Watch for children.' ] },
    { title: 'Transit buses', src: ['guide'], points: [
      'Yield to a transit bus in your direction that is signaling and pulling back into traffic.' ] },
    { title: 'Large trucks', src: ['guide'], points: [
      'If you can’t see the driver’s mirrors, the driver can’t see you.',
      'A loaded truck at 55 mph needs about 450 feet to stop.',
      'Before you move in front of one, wait until you see both its headlights in your rearview mirror.',
      'Trucks may need extra lanes to turn. Never pass one that is turning.',
      'Don’t follow a snowplow too closely.' ] },
    { title: 'Trains and light rail', src: ['guide'], art: ['railroad', 'crossbuck'], points: [
      'Trains always have right-of-way. They can take up to a mile to stop.',
      'When lights flash, a gate moves, a flagger signals or you hear a horn, stop 15 to 50 feet from the nearest rail.',
      'Never drive around a gate. Never stop on the tracks.',
      'After one train passes, check for another. Trains can come from either direction on any track.',
      'Stuck on the tracks? Get everyone out and away. Then call the number on the blue and white sign, or 911 if there is none.' ] },
    { title: 'Emergency vehicles', src: ['guide'], points: [
      'When you see lights or hear a siren, pull to the right and stop.',
      'Wait until they pass, then signal and rejoin traffic.' ] },
    { title: 'Farm vehicles', src: ['guide'], art: ['smv'], points: [
      'An orange triangle marks a vehicle made for 25 mph or less. Slow down early.',
      'Leave at least 3 feet when you pass, and move over a full lane if you have two.' ] },
  ],
  questions: [
    ['bv01', 'You are behind a school bus with flashing red lights on a road with four lanes. What do you do?', ['Stop', 'Pass in the left lane', 'Slow to 20 mph and pass', 'Honk and pass'], 'Drivers behind a school bus must always stop, however many lanes there are.', 'schoolbus'],
    ['bv02', 'You are on a two-lane road. A school bus coming toward you has red lights flashing and its stop sign out. What do you do?', ['Stop', 'Slow down and continue', 'Continue, because you are on the other side', 'Stop only if you see children'], 'On a two-lane road, traffic in both directions must stop.', 'schoolbus'],
    ['bv03', 'A school bus is stopped with red lights on the other side of a road with four lanes and a median barrier. You are coming toward it. What is correct?', ['You don’t need to stop, but watch for children', 'You must stop', 'You must turn around', 'You must stop only in the left lane'], 'Oncoming drivers don’t need to stop when the road has three or more lanes and a median or barrier.', 'schoolbus'],
    ['bv04', 'What do flashing yellow lights on a school bus mean?', ['Slow down, because the bus is about to stop', 'Pass quickly, before the red lights come on', 'The bus has broken down', 'The bus is empty'], 'Yellow is a warning. Red with the stop sign means stop.', 'schoolbus'],
    ['bv05', 'A Metro bus ahead signals to pull out from its stop into your lane. What do you do?', ['Yield to it', 'Speed up to get past', 'Honk to hold it back', 'Pass on the right'], 'You must yield to a transit bus that has signaled and is pulling back into traffic.'],
    ['bv06', 'How can you tell that you are in a truck’s blind zone?', ['You can’t see the driver’s mirrors', 'You can see the truck’s headlights', 'The truck’s signal is on', 'You are more than 500 feet behind it'], 'If you can’t see the mirrors, the driver can’t see you.'],
    ['bv07', 'You have passed a large truck. When is it safe to move back in front of it?', ['When you see both its headlights in your rearview mirror', 'As soon as your rear bumper is past its front bumper', 'When the driver honks', 'After counting to one'], 'Trucks need far more room to stop than cars do.'],
    ['bv08', 'About how far does a loaded truck need to stop from 55 mph?', ['450 feet', '100 feet', '200 feet', '1 mile'], 'That is longer than a football field. Never cut in front of a truck.'],
    ['bv09', 'The lights at a railroad crossing are flashing, but the gate hasn’t come down. What do you do?', ['Stop and wait', 'Cross quickly', 'Cross if you see no train', 'Stop on the tracks to look'], 'Stop when the lights flash or the bells ring, whether or not the gate is down.', 'crossbuck'],
    ['bv10', 'How far from the nearest rail must you stop when a train is coming?', ['15 to 50 feet', '5 to 10 feet', '100 to 200 feet', 'Right at the rail'], 'Trains are wider than the tracks, so stay back.', 'crossbuck'],
    ['bv11', 'Your car stalls on railroad tracks. What do you do first?', ['Get everyone out and away from the tracks', 'Call a tow truck from inside the car', 'Keep trying to start the engine', 'Turn on the hazard lights and wait'], 'Once everyone is safe, call the number on the blue and white sign so that trains can be stopped.', 'crossbuck'],
    ['bv12', 'How long can it take a train to stop?', ['Up to a mile', 'Up to 100 feet', 'Up to 500 feet', 'Up to one city block'], 'A train can’t stop for you, even if the engineer sees you.', 'crossbuck'],
    ['bv13', 'You hear a siren behind you. What do you do?', ['Pull to the right and stop', 'Stop where you are in the lane', 'Speed up to stay ahead', 'Move to the left lane'], 'Emergency vehicles with lights or sirens have right-of-way. Wait until they pass.'],
    ['bv14', 'A large truck ahead signals right but moves left first. What should you do?', ['Stay back, because it needs space to turn right', 'Pass on the right, because it is moving left', 'Pass on the left', 'Honk and move beside it'], 'Large vehicles swing wide. Never drive into the space beside a turning truck.'],
    ['bv15', 'A train has just cleared the crossing. When may you go?', ['When the lights stop and the gates are up', 'Right away', 'When the last car is past your lane', 'When the driver behind you honks'], 'Another train may be coming from either direction.', 'crossbuck'],
    ['bv16', 'What happens to the fine for passing a stopped school bus?', ['It is doubled', 'It is waived the first time', 'It is the same as for parking', 'It applies only to bus lanes'], 'The guide says that fines are doubled for passing a stopped school bus.', 'schoolbus'],
  ],
};
