// Road signs, signals and markings drawn as SVG on a 120 x 120 grid.
const RED = '#b5202c', YEL = '#f7c600', ORG = '#f47b20', GRN = '#00693e', BLU = '#0b4ea2',
  BRN = '#6b3f1d', LIME = '#c6e000', INK = '#151515', W = '#fff', ROAD = '#4a4f55';

const text = (t, x, y, size, fill = INK, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-weight="800" ${extra}>${t}</text>`;
const line = (d, stroke = INK, w = 8, extra = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
const head = (x, y, deg, fill = INK, s = 1) =>
  `<path d="M0-11 11 7H-11Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${deg}) scale(${s})"/>`;
const arrow = (d, x, y, deg, color = INK, w = 8) => line(d, color, w) + head(x, y, deg, color);

const diamond = (inner, fill = YEL) =>
  `<rect x="22" y="22" width="76" height="76" rx="6" fill="${fill}" stroke="${INK}" stroke-width="1" transform="rotate(45 60 60)"/>
   <rect x="26" y="26" width="68" height="68" rx="4" fill="none" stroke="${INK}" stroke-width="2.5" transform="rotate(45 60 60)"/>${inner}`;
const plate = (inner, fill = W, ink = INK, x = 24, y = 10, w = 72, h = 100) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${INK}" stroke-width="1"/>
   <rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="4" fill="none" stroke="${ink}" stroke-width="2.5"/>${inner}`;
const wide = (inner, fill, ink) => plate(inner, fill, ink, 6, 26, 108, 68);
const ban = inner => plate(`${inner}<circle cx="60" cy="60" r="27" fill="none" stroke="${RED}" stroke-width="6.5"/>
   <path d="M41 41 79 79" stroke="${RED}" stroke-width="6.5"/>`, W, INK, 20, 20, 80, 80);
const OCT = 'M39 8H81L112 39V81L81 112H39L8 81V39Z';
const person = (x, y, s = 1, fill = INK) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${fill}" stroke-linecap="round" stroke-linejoin="round" stroke-width="6">
   <circle cx="1" cy="-22" r="5.5" fill="${fill}" stroke="none"/><path d="M0-11V6M0 6-9 24M0 6 7 14 10 24M0-9-10 0M0-9 11-1"/></g>`;
const car = (x, y, color, deg = 0) => `<g transform="translate(${x} ${y}) rotate(${deg})"><rect x="-8" y="-14" width="16" height="28" rx="5" fill="${color}"/><rect x="-6" y="-8" width="12" height="7" rx="2" fill="#dfe9ee"/></g>`;
const bike = (x, y, c = W, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="2.6"><circle cx="-10" cy="5" r="7"/><circle cx="10" cy="5" r="7"/><path d="M-10 5-4-6H6L0 5H-10M0 5-5-9M10 5 5-10H10"/></g>`;

const light = (on, extra = '', dark) => {
  const lamp = (y, c, k) => `<circle cx="60" cy="${y}" r="13" fill="${on === k ? c : '#3a3d40'}"/>`;
  return `<rect x="38" y="6" width="44" height="108" rx="9" fill="#1d1f21" stroke="${YEL}" stroke-width="2.5"/>
  ${lamp(26, '#ff3b30', 'r')}${lamp(60, '#ffc400', 'y')}${lamp(94, '#1fd071', 'g')}${extra}`;
};
const rays = y => line(`M28 ${y}H18M30 ${y - 14} 22 ${y - 20}M30 ${y + 14} 22 ${y + 20}M92 ${y}h10M90 ${y - 14}l8-6M90 ${y + 14}l8 6`, 'currentColor', 3.5, 'stroke-linecap="round"');
const arrowLamp = (y, c) => `<circle cx="60" cy="${y}" r="13" fill="#0c0d0e"/>` + line(`M69 ${y}H55`, c, 4.5) + head(54, y, -90, c, .62);
const road = inner => `<rect x="4" y="4" width="112" height="112" rx="8" fill="${ROAD}"/>${inner}`;
const edge = `<path d="M14 4V116M106 4V116" stroke="${W}" stroke-width="3"/>`;
const vline = (x, c, dash) => `<path d="M${x} 4V116" stroke="${c}" stroke-width="3.5" ${dash ? 'stroke-dasharray="14 10"' : ''}/>`;

// Parked car seen from above on a slope. `turn` is the front wheel angle: negative is left.
// The curb is on the driver's right, so the downhill view is the uphill view turned around.
const slope = (up, curb, turn, answer) => road(`<g transform="${up ? '' : 'rotate(180 60 60)'}">
  <path d="M86 4H108Q116 4 116 12V108Q116 116 108 116H86Z" fill="${curb ? '#a9adb1' : '#7d8f63'}"/>${curb ? `<path d="M86 4V116" stroke="${W}" stroke-width="4"/>` : ''}
  <g transform="translate(66 62)">
    <rect x="-16" y="-31" width="32" height="62" rx="9" fill="#2f7fd1"/><rect x="-12" y="-16" width="24" height="12" rx="3" fill="#dfe9ee"/><rect x="-12" y="16" width="24" height="7" rx="3" fill="#dfe9ee"/>
    ${[[-16, 20, 0], [16, 20, 0], [-16, -20, answer ? turn : 0], [16, -20, answer ? turn : 0]].map(([x, y, r]) => `<rect x="-3.5" y="-8" width="7" height="16" rx="2" fill="${INK}" transform="translate(${x} ${y}) rotate(${r})"/>`).join('')}
  </g></g>
  ${text('UPHILL', up ? 27 : 93, 22, 9, W)}${arrow(up ? 'M27 58V38' : 'M93 58V38', up ? 27 : 93, 34, 0, W, 5)}`);
const slopeDown = (curb, turn, answer) => slope(false, curb, turn, answer);
const hand = d => `<rect x="4" y="4" width="112" height="112" rx="8" fill="#cfe0e8"/><path d="M56 116V52Q56 34 74 34H116V116Z" fill="#2f7fd1"/><path d="M66 74V56Q66 44 78 44H116V74Z" fill="#eaf3f7"/>
  <circle cx="92" cy="58" r="9" fill="#8a5a3c"/>${line(d, '#8a5a3c', 9, 'stroke-linecap="round"')}`;

const signs = {
  stop: ['Stop sign', `<path d="${OCT}" fill="${RED}"/><path d="M41 13H79L107 41V79L79 107H41L13 79V41Z" fill="none" stroke="${W}" stroke-width="3"/>${text('STOP', 60, 72, 33, W)}`],
  octagon: ['The gray back of an eight-sided sign', `<path d="${OCT}" fill="#a4abb0" stroke="#7c8489" stroke-width="2"/><circle cx="60" cy="34" r="3" fill="#6b7277"/><circle cx="60" cy="86" r="3" fill="#6b7277"/>`],
  yield: ['Yield sign', `<path d="M8 14H112L60 108Z" fill="${W}" stroke="${RED}" stroke-width="13" stroke-linejoin="round"/>${text('YIELD', 60, 42, 15.5, RED)}`],
  speed25: ['Speed limit 25 sign', plate(text('SPEED', 60, 35, 15) + text('LIMIT', 60, 51, 15) + text('25', 60, 94, 43))],
  donotenter: ['Red circle with a white bar, reading Do Not Enter', `<rect x="8" y="8" width="104" height="104" rx="5" fill="${W}" stroke="${INK}" stroke-width="1"/><circle cx="60" cy="60" r="47" fill="${RED}"/><rect x="24" y="53" width="72" height="14" fill="${W}"/>${text('DO NOT', 60, 43, 15, W)}${text('ENTER', 60, 88, 15, W)}`],
  wrongway: ['Red Wrong Way sign', `<rect x="4" y="26" width="112" height="68" rx="6" fill="${RED}"/><rect x="8" y="30" width="104" height="60" rx="4" fill="none" stroke="${W}" stroke-width="2.5"/>${text('WRONG', 60, 57, 23, W)}${text('WAY', 60, 82, 23, W)}`],
  oneway: ['One Way sign', `<rect x="4" y="40" width="112" height="42" rx="4" fill="${INK}"/><path d="M10 50H84V44L110 61 84 78V72H10Z" fill="${W}"/>${text('ONE WAY', 50, 66, 14)}`],
  noleft: ['No left turn sign', ban(arrow('M68 78V56Q68 50 62 50H56', 50, 50, -90, INK, 7))],
  nouturn: ['No U-turn sign', ban(arrow('M70 78V56Q70 46 60 46T50 56V64', 50, 69, 180, INK, 7))],
  keepright: ['Keep right sign', plate(arrow('M46 92V68Q46 58 58 52L72 42', 77, 38, 55) + `<path d="M36 34Q48 34 48 46V52Q36 58 36 66Z" fill="${INK}"/>`)],
  centerturn: ['Center lane, left turn only sign', plate(arrow('M55 84V58Q55 46 48 45', 42, 44, -85, INK, 6) + arrow('M65 26V52Q65 65 72 66', 78, 67, 95, INK, 6) + text('ONLY', 60, 101, 12))],
  hov: ['Carpool lane sign with a diamond', plate(`<rect x="28" y="14" width="64" height="38" fill="${INK}"/><path d="M60 17 72 33 60 49 48 33Z" fill="none" stroke="${W}" stroke-width="4"/>` + text('HOV 2+', 60, 72, 15) + text('ONLY', 60, 92, 15))],
  nopasszone: ['No Passing Zone pennant', `<path d="M6 22 114 60 6 98Z" fill="${YEL}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${text('NO', 27, 50, 11)}${text('PASSING', 38, 64, 12)}${text('ZONE', 30, 78, 11)}`],
  pennant: ['Yellow pennant-shaped sign', `<path d="M6 22 114 60 6 98Z" fill="${YEL}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`],
  railroad: ['Round yellow sign with an X and two Rs', `<circle cx="60" cy="60" r="53" fill="${YEL}" stroke="${INK}" stroke-width="3"/><path d="M24 24 96 96M96 24 24 96" stroke="${INK}" stroke-width="9"/>${text('R', 29, 71, 31)}${text('R', 91, 71, 31)}`],
  crossbuck: ['Railroad crossing sign with lights', `<rect x="56" y="10" width="8" height="106" fill="#8d9499"/><g font-size="9">${['-35', '35'].map(r => `<rect x="4" y="29" width="112" height="16" fill="${W}" stroke="${INK}" stroke-width="1.5" transform="rotate(${r} 60 37)"/>`).join('')}</g><text transform="rotate(35 60 37)" x="60" y="41.500" font-size="11" text-anchor="middle" font-weight="800" fill="${INK}">RAIL  ROAD</text><rect x="28" y="80" width="64" height="5" fill="${INK}"/><circle cx="32" cy="83" r="12" fill="${INK}"/><circle cx="32" cy="83" r="7" fill="#ff3b30"/><circle cx="88" cy="83" r="12" fill="${INK}"/><circle cx="88" cy="83" r="7" fill="#7a2420"/>`],
  school: ['Five-sided sign with two people walking', `<path d="M60 6 112 48V112H8V48Z" fill="${LIME}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${person(42, 78, 1.05)}${person(78, 82, .88)}`],
  pedestrian: ['Diamond sign with a person walking', diamond(person(60, 62, 1.25), LIME)],
  curve: ['Curve sign', diamond(arrow('M52 86V66Q52 56 60 50L68 44', 72, 40, 48, INK, 9))],
  advisory: ['Curve sign with a 25 mph plate', `<g transform="translate(16 -6) scale(.74)">${diamond(arrow('M52 86V66Q52 56 60 50L68 44', 72, 40, 48, INK, 9))}</g><rect x="40" y="82" width="40" height="36" rx="4" fill="${YEL}" stroke="${INK}" stroke-width="2"/>${text('25', 60, 102, 21)}${text('MPH', 60, 114, 10)}`],
  winding: ['Winding road sign', diamond(arrow('M56 90Q56 78 64 74T64 58 58 44V40', 58, 33, 0, INK, 8))],
  signalahead: ['Sign showing a traffic light', diamond(`<rect x="48" y="30" width="24" height="60" rx="6" fill="${INK}"/><circle cx="60" cy="42" r="7" fill="#ff3b30"/><circle cx="60" cy="60" r="7" fill="${YEL}"/><circle cx="60" cy="78" r="7" fill="#1fd071"/>`)],
  stopahead: ['Stop ahead sign', diamond(`<g transform="translate(40 50) scale(.34)"><path d="${OCT}" fill="${RED}"/></g>${arrow('M60 46V38', 60, 31, 0, INK, 7)}`)],
  merge: ['Merge sign', diamond(arrow('M56 90V42', 56, 34, 0) + line('M76 84Q76 70 58 62', INK, 7))],
  laneends: ['Sign showing the right lane ending', diamond(line('M44 86V34', INK, 6) + line('M78 86V68L64 48V34', INK, 6) + line('M60 86V56', INK, 4, 'stroke-dasharray="7 5"'))],
  twoway: ['Sign with two arrows in opposite directions', diamond(arrow('M50 46V80', 50, 84, 180) + arrow('M70 74V42', 70, 36, 0))],
  dividedends: ['Sign showing a divided highway ending', diamond(`<path d="M54 26H66V44Q66 50 60 50T54 44Z" fill="${INK}"/>` + arrow('M42 44Q44 58 50 64V80', 50, 85, 180, INK, 7) + arrow('M70 88V66Q76 58 77 48', 77, 41, 2, INK, 7))],
  slippery: ['Sign showing a car skidding', diamond(`<path d="M46 44 50 34H70L74 44V56H46Z" fill="${INK}"/><rect x="52" y="38" width="16" height="6" fill="${YEL}"/>` + line('M50 60Q42 68 50 75T50 90M70 60Q62 68 70 75T70 90', INK, 4.5))],
  hill: ['Sign showing a truck on a steep hill', diamond(`<path d="M28 58 92 84H28Z" fill="${INK}"/><g transform="translate(60 58) rotate(22)"><rect x="-19" y="-19" width="25" height="17" fill="${INK}"/><path d="M8-14H15L20-7V-2H8Z" fill="${INK}"/><circle cx="-11" cy="1" r="4.500" fill="${INK}" stroke="${YEL}" stroke-width="1.500"/><circle cx="13" cy="1" r="4.500" fill="${INK}" stroke="${YEL}" stroke-width="1.500"/></g>`)],
  crossroad: ['Crossroad sign', diamond(line('M60 28V92M30 60H90', INK, 10))],
  roundabout: ['Sign with three arrows in a circle', diamond([0, 120, 240].map(r => `<g transform="rotate(${r} 60 60)">${line('M42 52A20 20 0 0 1 68 41.500', INK, 6.5)}${head(43, 60, 192, INK, .75)}</g>`).join(''))],
  workers: ['Orange sign with a worker digging', diamond(person(54, 58, 1.1) + line('M56 54 78 78', INK, 4) + `<path d="M70 86Q80 70 92 86Z" fill="${INK}" transform="translate(-6 0)"/>`, ORG)],
  smv: ['Orange triangle with a red border', `<path d="M60 10 112 100H8Z" fill="${RED}" stroke="${RED}" stroke-width="8" stroke-linejoin="round"/><path d="M60 34 92 88H28Z" fill="${ORG}"/>`],
  exit: ['Green exit sign', wide(text('EXIT 167', 47, 55, 15, W) + text('Mercer St', 48, 79, 14, W) + arrow('M87 80 96 66', 99, 61, 32, W, 5), GRN, W)],
  hospital: ['Blue hospital sign', plate(text('H', 60, 88, 78, W), BLU, W, 18, 18, 84, 84)],
  recreation: ['Brown sign for a campground', plate(`<path d="M60 34 90 86H70L60 66 50 86H30Z" fill="${W}"/>`, BRN, W, 18, 18, 84, 84)],
  lightred: ['Red traffic light', light('r')], lightyellow: ['Yellow traffic light', light('y')], lightgreen: ['Green traffic light', light('g')],
  lightoff: ['Traffic light with no lamps lit', light('')],
  flashred: ['Flashing red light', light('r', rays(26))], flashyellow: ['Flashing yellow light', light('y', rays(60))],
  arrowgreen: ['Green arrow pointing left', light('', arrowLamp(94, '#1fd071'))], arrowred: ['Red arrow pointing left', light('', arrowLamp(26, '#ff3b30'))],
  dashyellow: ['Road with a dashed yellow center line', road(edge + vline(60, YEL, 1) + car(83, 80, '#2f7fd1'))],
  solidyellow: ['Road with two solid yellow center lines', road(edge + vline(57, YEL) + vline(64, YEL) + car(86, 80, '#2f7fd1'))],
  mixyellow: ['Road with a solid yellow line on the left and a dashed yellow line on the right', road(edge + vline(57, YEL) + vline(64, YEL, 1) + car(86, 80, '#2f7fd1'))],
  dashwhite: ['Road with a dashed white lane line', road(edge + vline(60, W, 1) + car(37, 40, '#d9dde0') + car(83, 80, '#2f7fd1'))],
  doublewhite: ['Road with two solid white lane lines', road(edge + vline(57, W) + vline(64, W) + car(35, 40, '#d9dde0') + car(86, 80, '#2f7fd1'))],
  laneX: ['Red X over a lane', `<rect x="14" y="14" width="92" height="92" rx="8" fill="#17191b"/><path d="M36 36 84 84M84 36 36 84" stroke="#ff3b30" stroke-width="12" stroke-linecap="round"/>`],
  bikebox: ['Green bike box ahead of a stopped car', road(`<rect x="14" y="26" width="92" height="38" fill="#1d8a57"/><path d="M14 26H106M14 66H106" stroke="${W}" stroke-width="4"/>${edge}${bike(60, 45, W, 1.3)}${car(60, 92, '#d9dde0')}`)],
  fourway: ['Two cars at a four-way stop', `<rect x="4" y="4" width="112" height="112" rx="8" fill="#7d8f63"/><path d="M38 4H82V38H116V82H82V116H38V82H4V38H38Z" fill="${ROAD}"/><path d="M60 82H82M82 60V38M38 60V82M60 38H38" stroke="${W}" stroke-width="3"/>${car(71, 99, '#2f7fd1')}${car(99, 49, '#f0a020', -90)}`],
  schoolbus: ['Rear of a school bus with red lights flashing', `<rect x="22" y="12" width="76" height="86" rx="12" fill="#f5a800"/><rect x="34" y="34" width="52" height="26" rx="3" fill="#2a3338"/>${text('SCHOOL BUS', 60, 28, 10)}<circle cx="33" cy="70" r="7" fill="#ff3b30"/><circle cx="87" cy="70" r="7" fill="#ff3b30"/><path d="M22 84H98" stroke="${INK}" stroke-width="4"/><rect x="28" y="98" width="14" height="12" rx="3" fill="${INK}"/><rect x="78" y="98" width="14" height="12" rx="3" fill="${INK}"/><path d="M22 46H15" stroke="${INK}" stroke-width="3"/><g transform="translate(0 38) scale(.14)"><path d="${OCT}" fill="${RED}"/></g>`],
  uphill: ['Uphill with a curb: front wheels turned away from the curb', slope(true, true, -28, true)],
  downhill: ['Downhill with a curb: front wheels turned toward the curb', slopeDown(true, 28, true)],
  nocurb: ['No curb: front wheels turned toward the road edge', slope(true, false, 28, true)],
  uphillq: ['Car parked uphill beside a curb', slope(true, true, 0)],
  downhillq: ['Car parked downhill beside a curb', slopeDown(true, 0)],
  nocurbq: ['Car parked on a hill with no curb', slope(true, false, 0)],
  handleft: ['Driver’s arm straight out', hand('M74 68H22')],
  handright: ['Driver’s arm bent up', hand('M74 68H38V30')],
  handstop: ['Driver’s arm bent down', hand('M74 68H38V104')],
};

export const hasSign = id => id in signs;
export const signLabel = id => signs[id][0];
export const sign = id => {
  const [label, body] = signs[id];
  return `<svg viewBox="0 0 120 120" role="img" aria-label="${label}">${body}</svg>`;
};

// Short captions for the lesson pages.
export const caption = {
  stop: 'Stop', yield: 'Yield', speed25: 'Speed limit', donotenter: 'Do not enter', wrongway: 'Wrong way', oneway: 'One way',
  noleft: 'No left turn', nouturn: 'No U-turn', keepright: 'Keep right', centerturn: 'Center left turn', hov: 'Carpool lane',
  nopasszone: 'No passing zone', railroad: 'Railroad ahead', crossbuck: 'Rail crossing', school: 'School', pedestrian: 'People crossing',
  curve: 'Curve', advisory: 'Advisory speed', winding: 'Winding road', signalahead: 'Signal ahead', stopahead: 'Stop ahead', merge: 'Merge',
  laneends: 'Lane ends', twoway: 'Two-way traffic', dividedends: 'Divided road ends', slippery: 'Slippery when wet', hill: 'Steep hill',
  crossroad: 'Crossroad', roundabout: 'Roundabout', workers: 'Road work', smv: 'Slow vehicle', exit: 'Exit', hospital: 'Hospital',
  recreation: 'Recreation', lightred: 'Stop', lightyellow: 'Prepare to stop', lightgreen: 'Go when clear', flashred: 'Flashing red',
  flashyellow: 'Flashing yellow', arrowgreen: 'Green arrow', arrowred: 'Red arrow', dashyellow: 'Passing allowed', solidyellow: 'No passing',
  mixyellow: 'Dashed side may pass', dashwhite: 'Lane change allowed', doublewhite: 'Do not cross', bikebox: 'Bike box',
  uphill: 'Uphill, curb', downhill: 'Downhill, curb', nocurb: 'No curb', handleft: 'Left turn', handright: 'Right turn', handstop: 'Stopping',
};
