/**
 * SIMULATED activity feed — static demo entries for the dashboard.
 * These are NOT real AWS events. Nothing is monitored or synchronised.
 */
export const SIMULATED_ACTIVITY = [
  { time: '09:42', tag: 'SESSION', tone: 'neutral', text: 'Operator SSP opened the demo portal (visual simulation — no real authentication).' },
  { time: '09:38', tag: 'BUILD', tone: 'amber', text: 'Static website build prepared for the website/ folder (public read, website files only).' },
  { time: '09:31', tag: 'INDEX', tone: 'neutral', text: 'Directory index compiled — 17 criminal folders catalogued from the archive listing.' },
  { time: '09:27', tag: 'DOSSIER', tone: 'red', text: 'Dossier attached: Sandhanam — CR-2012-0789.' },
  { time: '09:24', tag: 'DOSSIER', tone: 'red', text: 'Dossier attached: Sugirtharaja — CR-1985-0427.' },
  { time: '09:20', tag: 'PENDING', tone: 'amber', text: '15 profiles flagged DETAILS PENDING.' },
  { time: '09:15', tag: 'REFERENCE', tone: 'neutral', text: 'Archive reference recorded: vikram-classified-investigation-archive (ap-south-1). Bucket not accessed.' },
];
