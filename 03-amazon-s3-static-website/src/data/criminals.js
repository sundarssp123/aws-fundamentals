/**
 * OPERATION CLOUD VAULT — central criminal dataset.
 *
 * ALL DATA IS FICTIONAL and exists only for an AWS S3 educational demonstration.
 *
 * Names and folder names mirror the reference archive's `criminal-profiles/`
 * prefix exactly. Do not "correct" spellings:
 *   - Display name "Sugirtharaja", S3 folder "Sugirtharaja/", source image file "Suhirtharaja.png".
 *   - Display name and folder "Sandhanam" (never "Santhanam").
 *
 * The website never reads from the archive bucket. The S3 keys below are shown
 * as reference text only.
 */

export const ARCHIVE = Object.freeze({
  bucket: 'vikram-classified-investigation-archive',
  region: 'ap-south-1',
  regionName: 'Asia Pacific (Mumbai)',
  profilesPrefix: 'criminal-profiles/',
  websitePrefix: 'website/',
  prefixes: [
    { key: 'audio-recordings/', label: 'Audio recordings' },
    { key: 'criminal-profiles/', label: 'Criminal profiles', primary: true },
    { key: 'evidence/', label: 'Evidence' },
    { key: 'historical-records/', label: 'Historical records' },
    { key: 'investigation-records/', label: 'Investigation records' },
    { key: 'photographs/', label: 'Photographs' },
    { key: 'video-recordings/', label: 'Video recordings' },
  ],
});

export const PLACEHOLDER_IMAGE = 'public/images/placeholder-silhouette.svg';
export const PENDING_MESSAGE = 'Detailed investigation records have not yet been added to this archive.';

/** The exact 17 folder names under criminal-profiles/, in archive order. */
const NAMES = [
  'Adaikalam',
  'Anbu',
  'Bohra',
  'Cutting-Plier',
  'Elango',
  'Francis',
  'Hussain',
  'Jose',
  'Rolex',
  'Rudra-Prathap',
  'Sandhanam',
  'Sniper',
  'Stephen-Raj',
  'Sugirtharaja',
  'Sultan',
  'Thangaraj',
  'Veerapandian',
];

/** Detailed (fictional) dossiers. Only these two exist. */
const DOSSIERS = {
  Sugirtharaja: {
    caseRef: 'CR-1985-0427',
    image: 'public/images/suhirtharaja.png',
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt:
      'Fictional criminal dossier for Sugirtharaja, file number CR-1985-0427, with left-profile, front and right-profile identification photographs.',
    sourceFile: 'Suhirtharaja.png',
    sourceObject: 'criminal-profiles/Sugirtharaja/Suhirtharaja.png',
    status: 'Wanted — National Threat',
    year: '1985',
    offenceSummary: 'Theft of strategic explosives; arms and explosives trafficking',
    risk: {
      level: 'HIGH RISK',
      classification: 'National Criminal',
      threat: 'National security',
      category: 'Explosives & arms trafficking',
      score: 5,
    },
    personal: [
      ['Name', 'Sugirtharaja'],
      ['Height', '6.2 ft (188 cm)'],
      ['Skin Tone', 'Fair'],
      ['Age at Arrest', '32'],
      ['Nationality', 'Indian'],
      ['Known Aliases', 'Raja / S. Raja'],
    ],
    case: [
      ['Case Reference', 'CR-1985-0427'],
      ['Incident Location', 'India'],
      ['Investigation Year', '1985'],
      ['Case Status', 'Wanted — National Threat'],
    ],
    offences: [
      'Mastermind in the theft of strategic explosive materials (RDX and detonators) from a defence facility in India.',
      'Planned large-scale sabotage and threats to national security.',
      'Involved in illegal arms and explosives trafficking across multiple states.',
    ],
  },
  Sandhanam: {
    caseRef: 'CR-2012-0789',
    image: 'public/images/sandhanam.png',
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt:
      'Fictional criminal dossier for Sandhanam, file number CR-2012-0789, with left-profile, front and right-profile identification photographs.',
    sourceFile: 'Sandhanam.png',
    sourceObject: 'criminal-profiles/Sandhanam/Sandhanam.png',
    status: 'Wanted — National Level',
    year: null,
    offenceSummary: 'Narcotics trafficking (drug network)',
    risk: {
      level: 'HIGH RISK',
      classification: 'Drug Kingpin',
      threat: 'National level',
      category: 'Narcotics trafficking',
      score: 5,
    },
    personal: [
      ['Name', 'Sandhanam'],
      ['Height', '5 ft 9 in (175 cm)'],
      ['Weight', '92 kg'],
      ['Build', 'Heavy / Stocky'],
      ['Age at Arrest', '44'],
      ['Nationality', 'Indian'],
      ['Known As', 'Drug Sandhanam'],
    ],
    case: [
      ['Case Reference', 'CR-2012-0789'],
      ['Primary Offence', 'Narcotics Trafficking (Drug Network)'],
      ['Operation Area', 'Multiple States, India'],
      ['Case Status', 'Wanted — National Level'],
    ],
    offences: [
      'Ruthless drug kingpin and gang leader, running a large-scale narcotics network across multiple states in India.',
      'Involved in drug manufacturing, trafficking and distribution.',
      'Connected to violent crimes including extortion, illegal weapons possession, assault and murder.',
    ],
  },
};

/** Investigation notes shared by every detailed dossier (archive handling, not new facts). */
export const DOSSIER_NOTES = [
  'Dossier digitised from the investigator’s personal archive for this demonstration.',
  'Three-view identification sheet (left profile, front, right profile) retained as the original source image — not edited or regenerated.',
  'Displayed copy is bundled with the website; the archive object is listed as a reference only and is never fetched.',
];

export const CRIMINALS = Object.freeze(
  NAMES.map((name, i) => {
    const dossier = DOSSIERS[name] || null;
    return Object.freeze({
      index: i + 1,
      id: name.toLowerCase(),
      name,
      folder: `${name}/`,
      archivePath: `${ARCHIVE.profilesPrefix}${name}/`,
      status: dossier ? 'detailed' : 'pending',
      caseRef: dossier ? dossier.caseRef : null,
      dossier,
    });
  }),
);

export const STATS = Object.freeze({
  total: CRIMINALS.length,
  detailed: CRIMINALS.filter((c) => c.status === 'detailed').length,
  pending: CRIMINALS.filter((c) => c.status === 'pending').length,
});

export function findCriminal(id) {
  return CRIMINALS.find((c) => c.id === String(id || '').toLowerCase()) || null;
}
