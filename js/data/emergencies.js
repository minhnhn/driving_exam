export default {
  id: 'emergencies', title: 'Emergencies and collisions', weight: 2,
  blurb: 'Skids, blowouts, brake failure and what to do after a crash',
  lessons: [
    { title: 'Stopping quickly', src: ['guide', 'guide2023'], points: [
      'With ABS: press the brake hard and keep it down. A pulsing pedal is normal. You can still steer.',
      'Without ABS: brake as hard as you can without locking the wheels. If they lock, release and press again.',
      'ABS helps you steer. It does not shorten your stopping distance.' ] },
    { title: 'Skids', src: ['guide2023'], points: [
      'Take your foot off the brake and gas.',
      'Steer in the direction you want the car to go.',
      'As the car straightens, steer back the other way so that you don’t spin.' ] },
    { title: 'When something fails', src: ['guide2023'], points: [
      'Brakes: pump the pedal several times, then use the parking brake slowly, then a lower gear.',
      'Tire blowout: hold the wheel firmly, ease off the gas, and slow down gradually. Pull off the road.',
      'Engine stops: hold the wheel firmly. Steering and brakes still work but need more force.',
      'Headlights: try the switch a few times, then use hazard lights and pull off.',
      'Stuck gas pedal: shift to neutral, pull off, turn off the engine.' ] },
    { title: 'After a collision', src: ['guide2023', 'crash'], points: [
      'Stop at the scene. Leaving is a crime.',
      'If nobody is hurt, move the vehicles out of traffic as soon as you can.',
      'If someone is hurt, call 911 and give reasonable help. Don’t move them unless they are in danger.',
      'Give your name, address, insurance and plate number, and show your license.',
      'Hit a parked car? Find the owner, or leave a note with your contact details.' ] },
    { title: 'Reporting', src: ['guide2023'], points: [
      'If the police don’t write a report, you must file one within 4 days when someone is hurt or damage to one person’s property is $1,000 or more.',
      'On a breakdown, turn on your hazard lights. Place flares 200 to 300 feet behind the vehicle.' ] },
  ],
  questions: [
    ['em01', 'Your car has ABS, and you must stop fast. What do you do?', ['Press the brake hard and hold it', 'Pump the brake again and again', 'Use the parking brake', 'Brake lightly'], 'ABS pumps the brakes for you. A pulsing pedal means that it is working.'],
    ['em02', 'What does ABS help you do?', ['Steer while braking hard', 'Stop in half the distance', 'Drive faster in rain', 'Save fuel'], 'It keeps the wheels from locking, so you can steer. It does not shorten the stopping distance.'],
    ['em03', 'Your car starts to skid. What do you do?', ['Ease off the pedals and steer where you want to go', 'Brake hard', 'Brake hard and steer away from where you want to go', 'Accelerate'], 'Braking during a skid usually makes it worse.', 'slippery'],
    ['em04', 'A front tire blows out. What do you do first?', ['Hold the wheel firmly and ease off the gas', 'Brake as hard as you can to stop in your lane', 'Turn sharply to the shoulder', 'Shift into reverse'], 'Keep the car straight, slow down gradually, then pull off the road.'],
    ['em05', 'Your brake pedal goes to the floor. What do you try first?', ['Pump the pedal several times', 'Turn off the engine', 'Open the door', 'Steer into oncoming traffic'], 'Pumping may bring back the pressure. Next, use the parking brake slowly, then a lower gear.'],
    ['em06', 'Your gas pedal is stuck. What do you do?', ['Shift to neutral and pull off the road', 'Look down and pull on the pedal', 'Turn the wheel sharply', 'Remove the key while moving'], 'Neutral disconnects the engine. Keep your eyes on the road.'],
    ['em07', 'Your headlights go out at night. What do you do?', ['Try the switch, then use hazard lights and pull off', 'Speed up to get home', 'Follow the car ahead closely and use its headlights', 'Stop in your lane'], 'Hazard lights, turn signals or fog lights may still work.'],
    ['em08', 'You have a minor crash, and nobody is hurt. What do you do with the cars?', ['Move them out of traffic as soon as you can', 'Leave them until the police come', 'Leave them until insurance arrives', 'Push them into the center lane'], 'State law says to move them. Moving the cars does not affect who is at fault.'],
    ['em09', 'How soon must you file a collision report if the police didn’t write one?', ['Within 4 days', 'Within 24 hours', 'Within 30 days', 'Within 2 weeks'], 'This applies if someone was hurt, or if damage to one person’s property is $1,000 or more.'],
    ['em10', 'You hit a parked car and can’t find the owner. What do you do?', ['Leave a note with your contact details', 'Leave, because nobody was hurt', 'Wait a week and return', 'Move the parked car'], 'Leaving without giving your information is a crime.'],
    ['em11', 'A person is injured in a crash. When should you move them?', ['Only if they are in danger where they are', 'Right away', 'As soon as they say they can stand up', 'Never, under any conditions'], 'Moving someone can make an injury worse. Move them only for a danger such as fire or traffic.'],
    ['em12', 'What must you give the other driver after a collision?', ['Name, address, insurance and plate number', 'Your social security number', 'A signed statement of who was at fault', 'Cash for the damage'], 'You must also show your driver license.'],
    ['em13', 'How far behind a broken-down vehicle should you place flares?', ['200 to 300 feet', '10 to 20 feet', '50 feet', 'Half a mile'], 'Drivers behind you need time to see them and slow down.'],
    ['em14', 'Your engine stops while you are driving. What is true?', ['You can still steer and brake, but it takes more force', 'The steering wheel locks at once', 'The brakes stop working, but the steering is normal', 'You must jump out'], 'Grip the wheel firmly, steer to the side and press the brake hard.'],
    ['em15', 'An oncoming car drifts into your lane. What is usually the safest move?', ['Steer right, even off the road', 'Steer left into their lane', 'Stop and wait', 'Flash your lights and hold your lane'], 'Running off the road is usually safer than a head-on crash.'],
    ['em16', 'How should you help an injured person who is bleeding?', ['Press directly on the wound with a cloth', 'Give them water and help them walk around', 'Ask them to sit up', 'Remove their coat'], 'Direct pressure slows bleeding. Keep them warm, and don’t give them anything to drink.'],
  ],
};
