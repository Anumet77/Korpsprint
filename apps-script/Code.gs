// Korpsprint: viser én note fra korpsets Drive med en stor, rød PRINT-knapp.
// Lenke: <webapp-URL>?id=<Drive-fil-id>

// Bare filer i disse to delte områdene kan vises.
const TILLATTE_DRIVES = [
  '0AGpn4k157QeSUk9PVA', // Foreldrekorps
  '0AAKvZIWmWZN3Uk9PVA', // Noter (hovedkilden)
];
const MAKS_MB = 20;

function doGet(e) {
  const id = String((e && e.parameter && e.parameter.id) || '').trim();
  const sider = String((e && e.parameter && e.parameter.sider) || '').trim();
  // Pages to preselect, e.g. "5", "5-6" or "2,4-5". Anything else is ignored.
  const data = { navn: '', feil: '', pdf: '', sider: /^[\d,\s-]{1,40}$/.test(sider) ? sider : '' };

  try {
    if (!/^[\w-]{20,}$/.test(id)) throw brukerfeil('Lenka mangler en gyldig note.');

    let fil;
    try {
      fil = DriveApp.getFileById(id);
    } catch (_) {
      throw brukerfeil('Fant ikke noten. Kanskje den er flyttet eller slettet?');
    }
    if (fil.getMimeType() !== MimeType.PDF) throw brukerfeil('Denne fila er ikke en PDF.');
    if (!liggerITillattDrive(fil)) throw brukerfeil('Denne fila ligger ikke i korpsets notemapper.');
    if (fil.getSize() > MAKS_MB * 1024 * 1024) throw brukerfeil('Fila er for stor (over ' + MAKS_MB + ' MB).');

    data.navn = fil.getName().replace(/\.pdf$/i, '');
    data.pdf = Utilities.base64Encode(fil.getBlob().getBytes());
  } catch (err) {
    data.feil = err.brukerfeil ? err.message : 'Noe gikk galt da noten skulle hentes.';
    if (!err.brukerfeil) console.error(err);
  }

  const side = HtmlService.createTemplateFromFile('Side');
  // "<" escapes, so a file name can never end the script tag.
  side.data = JSON.stringify(data).replace(/</g, '\\u003c');
  return side.evaluate()
    .setTitle(data.navn ? 'Print: ' + data.navn : 'Korpsnoter')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Walks up the folders until it reaches the root of a shared drive.
function liggerITillattDrive(fil) {
  let mapper = fil.getParents();
  for (let steg = 0; mapper.hasNext() && steg < 40; steg++) {
    const mappe = mapper.next();
    if (TILLATTE_DRIVES.indexOf(mappe.getId()) >= 0) return true;
    mapper = mappe.getParents();
  }
  return false;
}

function brukerfeil(melding) {
  const e = new Error(melding);
  e.brukerfeil = true;
  return e;
}

// Run this once from the editor to grant access and check that everything works.
function test() {
  const ut = doGet({ parameter: { id: '1PSq7sPdZG_RV3ZOnGbwWlEW-fAROqNbX' } });
  console.log(ut.getContent().length > 50000 ? 'OK – noten ble hentet' : 'Noe er galt: ' + ut.getContent().slice(0, 500));
}
