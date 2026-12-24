export default {
  id: 'licensing', title: 'Licenses, tickets and police stops', weight: 1,
  blurb: 'Permits, tests, deadlines and what to do when pulled over',
  lessons: [
    { title: 'The two tests', src: ['dol', 'guide'], points: [
      'Knowledge test: 40 multiple-choice questions. You need 32 correct to pass.',
      'You pass the knowledge test first. The score is good for 2 years.',
      'The driving (skills) test comes next, in a legal, insured and safe vehicle.' ] },
    { title: 'Instruction permit', src: ['guide'], points: [
      'With a driver training course, you can apply at 15. Without one, at 15½ after the knowledge test.',
      'A permit is good for 1 year.',
      'Aged 18 or over? Practice with a licensed driver who has at least 5 years of experience.' ] },
    { title: 'New rules for first licenses', src: ['course'], points: [
      'Since November 1, 2026, first-time applicants under 25 must take a free online course on work zones and first responders. It takes about an hour.',
      'From January 1, 2027, applicants aged 18 also need driver education. The age rises each year until it covers everyone under 22 in 2030.' ] },
    { title: 'Drivers aged 16 and 17', src: ['guide'], points: [
      'Hold a permit for 6 months, and finish a driver training course.',
      'Practice for 50 hours, with 10 of them at night.',
      'First 6 months: no passengers under 20 except family. After that, no more than three.',
      'No driving from 1 to 5 a.m. without a parent, guardian or licensed driver aged 25 or over.' ] },
    { title: 'Keeping your license', src: ['guide'], points: [
      'New resident: you have 30 days to get a Washington license.',
      'Report a new address within 10 days.',
      'Bought a vehicle? Transfer the title within 15 days. Sold one? Report the sale within 5 days.',
      'If your license has been expired for 8 years or more, you retake both tests.' ] },
    { title: 'If the police stop you', src: ['guide'], points: [
      'Signal and pull to the right side of the road as soon as it is safe.',
      'Turn off the engine and radio. At night, turn on the inside light.',
      'Stay in the car with your hands on the steering wheel.',
      'Say right away if you have a weapon. Say where your documents are before you reach for them.',
      'You sign a ticket to accept it, not to admit guilt. Respond to it within 15 days.' ] },
  ],
  questions: [
    ['li01', 'You move to Washington with a license from another state. How long do you have to get a Washington license?', ['30 days', '6 months', '1 year', '10 days'], 'New residents have 30 days.'],
    ['li02', 'You change your address. How soon must you tell the Department of Licensing?', ['Within 10 days', 'Within 30 days', 'When you renew', 'Within 6 months'], 'You can do it online.'],
    ['li03', 'You sell your car. How soon must you report the sale?', ['Within 5 days', 'Within 30 days', 'Within 15 days', 'You don’t need to'], 'A report of sale protects you if the new owner gets tickets or has a crash.'],
    ['li04', 'You buy a car. How soon must you transfer the title?', ['Within 15 days', 'Within 5 days', 'Within 60 days', 'Within 1 year'], 'After 15 days, you pay a penalty.'],
    ['li05', 'How long is a passing knowledge test score good for?', ['2 years', '6 months', '1 year', '5 years'], 'Pass the driving test within 2 years, or take the knowledge test again.'],
    ['li06', 'A 16-year-old has had an intermediate license for two months. Who may ride with them?', ['Family members', 'Any two friends', 'Anyone over 16', 'Nobody at all'], 'For the first 6 months, passengers under 20 must be immediate family.'],
    ['li07', 'When may a driver with an intermediate license not drive alone?', ['From 1 to 5 a.m.', 'From 8 to 10 p.m.', 'From 6 to 8 a.m.', 'On weekends'], 'They need a parent, guardian or licensed driver aged 25 or over during those hours.'],
    ['li08', 'How many hours of practice must a 16-year-old complete before getting a license?', ['50, with 10 at night', '10, all in daylight', '100, with 50 at night', '25, with 5 at night'], 'That is 40 hours in daylight and 10 at night.'],
    ['li09', 'Your license expired more than 8 years ago. What must you do?', ['Take both tests again', 'Pay a late fee only', 'Show an old license', 'Take a vision test only'], 'After 8 years, you start over with both tests.'],
    ['li10', 'What is needed to ride a motorcycle legally?', ['An endorsement on your license', 'Only a regular driver license', 'A commercial license', 'A second car license'], 'Motorcycles need an extra endorsement.'],
    ['li11', 'How long must a 16- or 17-year-old hold a permit before getting a license?', ['At least 6 months', 'At least 1 month', 'At least 1 year', 'At least 2 weeks'], 'They must also finish a driver training course.'],
    ['li12', 'How long is an instruction permit good for?', ['1 year', '3 months', '2 years', '5 years'], 'You can renew it for a fee.'],
    ['li13', 'An officer pulls you over. What do you do after you stop?', ['Stay in the car with your hands on the wheel', 'Get out and walk to the officer', 'Look for your documents in the glove box', 'Call a friend'], 'Wait for instructions, and say where your documents are before you reach for them.'],
    ['li14', 'What does your signature on a traffic ticket mean?', ['You accept the ticket, but don’t admit guilt', 'You admit that you broke the law', 'You agree to pay today', 'You give up your right to go to court'], 'Refusing to sign can lead to arrest. You can contest the ticket later.'],
    ['li15', 'How long do you have to respond to a traffic ticket?', ['15 days', '5 days', '60 days', '1 year'], 'If you ignore it, your license can be suspended.'],
  ],
};
