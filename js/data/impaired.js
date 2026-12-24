export default {
  id: 'impaired', title: 'Alcohol, drugs and fatigue', weight: 4,
  blurb: 'Legal limits, penalties and staying alert',
  lessons: [
    { title: 'Legal limits', src: ['guide'], points: [
      'Age 21 and over: 0.08% blood alcohol (BAC), or THC above 5 nanograms.',
      'Under 21: 0.02% BAC, or any THC at all.',
      'You can be arrested below these limits if you are driving impaired.' ] },
    { title: 'How alcohol works', src: ['guide', 'guide2023'], points: [
      'One drink is 12 oz of beer, 5 oz of wine or 1.5 oz of 80-proof liquor. Each has about the same alcohol.',
      'Your body needs about one hour to process one drink.',
      'Only time makes you sober. Coffee, food, showers and exercise don’t help.',
      'Alcohol affects judgment first, so you may not notice that you are impaired.' ] },
    { title: 'Cannabis and medicine', src: ['guide'], points: [
      'Cannabis is legal for adults, but driving after using it is illegal at any age. The guide says there is no safe amount.',
      'Prescription and over-the-counter medicine can impair you too. Read the label, and wait to see how a new medicine affects you.',
      'Mixing substances is more dangerous than either one alone. It is the most common kind of impairment in fatal crashes.' ] },
    { title: 'Testing and penalties', src: ['guide'], points: [
      'Refusing a breath or blood test costs you your license, for at least 90 days.',
      'A DUI can bring jail, fines, a suspended license and higher insurance.',
      'Alcohol and drug offenses stay on your driving record for life.',
      'Carry an open container only in the trunk or truck bed.' ] },
    { title: 'Fatigue', src: ['guide'], points: [
      'Most people need 7 to 9 hours of sleep.',
      'On long trips, stop about every 100 miles or two hours.',
      'Warning signs are heavy eyelids, drifting and missed exits.',
      'If you are alone and tired, pull over somewhere safe and nap for 20 minutes.' ] },
  ],
  questions: [
    ['im01', 'What is the legal BAC limit for a driver aged 21 or over?', ['0.08%', '0.02%', '0.10%', '0.05%'], 'At 0.08% you are legally impaired. You can be arrested below it if your driving is affected.'],
    ['im02', 'What BAC makes a driver under 21 legally impaired?', ['0.02%', '0.08%', '0.05%', '0.10%'], 'The limit for minors is much lower. Even one drink can reach it.'],
    ['im03', 'How much THC may a driver under 21 have in their blood?', ['None', 'Up to 5 nanograms', 'Up to 2 nanograms', 'Any amount with a prescription'], 'Any THC above zero is illegal for drivers under 21.'],
    ['im04', 'What makes a person sober after drinking?', ['Time', 'Black coffee', 'A cold shower', 'A big meal'], 'Your body needs about an hour per drink. Nothing speeds it up.'],
    ['im05', 'Which has the most alcohol?', ['They are about the same', '12 oz of beer', '5 oz of wine', '1.5 oz of 80-proof liquor'], 'Each of these counts as one standard drink.'],
    ['im06', 'What happens if you refuse a breath test after a DUI arrest?', ['You lose your license', 'Nothing, because it is your right', 'You get a small fine', 'You retake the knowledge test'], 'Refusing leads to a suspension, even if you are never convicted of DUI.'],
    ['im07', 'Cannabis is legal for adults in Washington. May you drive after using it?', ['No, not at any age', 'Yes, if you are over 21', 'Yes, on local streets', 'Yes, after one coffee'], 'Driving after using cannabis is illegal for everyone.'],
    ['im08', 'Your doctor prescribes a new medicine. What should you do before driving?', ['Read the label and find out how it affects you', 'Drive as normal, because it is legal', 'Take it with coffee', 'Drive only at night'], 'Legal drugs can still impair you, and a prescription is no defense.'],
    ['im09', 'Where may you carry an open bottle of wine in your car?', ['In the trunk', 'On the back seat', 'In the glove box', 'In a cup holder, if you don’t drink it'], 'Open containers must be out of reach, in the trunk or truck bed.'],
    ['im10', 'How often should you stop on a long trip?', ['About every 100 miles or two hours', 'About every 300 miles or five hours', 'Only when you need fuel', 'About every 400 miles'], 'Regular breaks keep you alert.'],
    ['im11', 'You are alone and can hardly keep your eyes open. What should you do?', ['Pull over somewhere safe and nap for 20 minutes', 'Open a window, turn up the music and keep going', 'Drink a coffee and keep going', 'Drive faster to get home'], 'Drowsy driving slows your reactions like alcohol does. Only sleep fixes it.'],
    ['im12', 'What does alcohol affect first?', ['Judgment', 'Eyesight', 'Hearing', 'Leg strength'], 'With poor judgment, you may feel fine to drive when you are not.'],
    ['im13', 'You take a cold medicine and also drink one beer. What is true?', ['Together they can impair you more than either alone', 'The medicine cancels out the effect of the alcohol', 'One beer never matters', 'It is safe if you eat something'], 'Mixing substances is the most common impairment in fatal crashes.'],
    ['im14', 'How long do alcohol and drug offenses stay on your driving record?', ['For life', 'One year', 'Three years', 'Until you turn 25'], 'The guide says they stay on your record for life.'],
    ['im15', 'Which is a sign that you are too tired to drive?', ['You drift out of your lane', 'You check your mirrors often', 'You keep a steady speed', 'You notice every sign'], 'Drifting, heavy eyelids and missed exits mean that it is time to stop.'],
    ['im16', 'You have been drinking at a party. What is the best way home?', ['Ride with a sober driver, or use a taxi or transit', 'Drive slowly, and use back streets with less traffic', 'Wait 15 minutes, then drive', 'Drive with a friend who drank less'], 'Plan your ride before you drink.'],
  ],
};
