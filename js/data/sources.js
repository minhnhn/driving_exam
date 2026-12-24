// Where each lesson's facts come from. Lessons cite these by key.
export const sources = {
  guide: {
    label: 'Washington State Driver Guide, current edition',
    url: 'https://dol.wa.gov/driver-licenses-and-permits/driver-training-and-testing/driver-guides',
  },
  guide2023: {
    label: 'Washington Driver Guide, April 2023 edition',
    url: 'https://dol.wa.gov/driver-licenses-and-permits/driver-training-and-testing/driver-guides',
    older: true,
  },
  dol: { label: 'Washington DOL: tests', url: 'https://dol.wa.gov/node/254' },
  course: { label: 'Washington DOL: new driver requirements', url: 'https://dol.wa.gov/node/3994' },
  phone: { label: 'RCW 46.61.672', url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.672' },
  speed: { label: 'RCW 46.61.400', url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.400' },
  bus: { label: 'RCW 46.61.370', url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.370' },
  zone: { label: 'RCW 46.61.212', url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.212' },
  crash: { label: 'RCW 46.52.020', url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=46.52.020' },
  crosswalk: { label: 'RCW 46.61.235', url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.235' },
  mutcd: { label: 'Federal sign standard (MUTCD)', url: 'https://mutcd.fhwa.dot.gov/' },
};
