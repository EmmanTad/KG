function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const name = String(d.name || '').slice(0, 100).replace(/^[=+\-@]/, "'$&");
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('RSVP') || ss.insertSheet('RSVP');
  if (sheet.getLastRow() === 0) sheet.appendRow(['Date', 'Name', 'Attendees', 'Attending']);
  sheet.appendRow([new Date(), name, Number(d.attendees) || 0, d.attending === 'Yes' ? 'Yes' : 'No']);
  SpreadsheetApp.flush();
  lock.releaseLock();
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
