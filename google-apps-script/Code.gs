/**
 * SKV Infotech – website lead catcher.
 *
 * Paste this into the Apps Script editor of the Google Sheet you want leads in
 * (Extensions → Apps Script), set the two values below, then deploy it as a web app.
 * Full steps: google-apps-script/SETUP.md
 *
 * Every enquiry from the website:
 *   1. is added as a new row on the "Leads" tab of this sheet, and
 *   2. is emailed to NOTIFY_EMAIL.
 */

// Where new-lead emails go. Separate several addresses with commas.
const NOTIFY_EMAIL = "info@skvinfotech.com";

// Any long random string. Put the SAME value in the website's LEADS_WEBHOOK_SECRET variable.
const SHARED_SECRET = "CHANGE-ME";

const SHEET_NAME = "Leads";
const TIMEZONE = "Asia/Kolkata";
const HEADERS = ["Received", "Name", "Mobile", "Email", "Looking for", "Brand", "Details", "Page", "Status", "Notes"];

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (SHARED_SECRET === "CHANGE-ME" || data.secret !== SHARED_SECRET) {
      return json_({ ok: false, error: "unauthorised" });
    }

    const lead = {
      name: clean_(data.name, 100),
      phone: clean_(data.phone, 20),
      email: clean_(data.email, 150),
      category: clean_(data.category, 60),
      brand: clean_(data.brand, 40),
      details: clean_(data.details, 2000),
      page: clean_(data.page, 300),
    };
    if (!lead.name || !lead.phone || !lead.category) {
      return json_({ ok: false, error: "missing fields" });
    }
    const received = Utilities.formatDate(new Date(), TIMEZONE, "dd MMM yyyy, hh:mm a");

    // 1. Add the row (locked so two enquiries at once can't overwrite each other).
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sheet = getSheet_();
      sheet.appendRow([
        received,
        text_(lead.name),
        "'" + lead.phone, // keep "+91…" as text, not a number or formula
        text_(lead.email),
        text_(lead.category),
        text_(lead.brand || "Any"),
        text_(lead.details),
        text_(lead.page),
        "New",
        "",
      ]);
    } finally {
      lock.releaseLock();
    }

    // 2. Email the team.
    const rows = [
      ["Name", lead.name],
      ["Mobile", lead.phone],
      ["Email", lead.email || "-"],
      ["Looking for", lead.category],
      ["Brand", lead.brand || "Any / not sure"],
      ["Details", lead.details || "-"],
      ["Received", received],
    ];
    const html =
      '<div style="font-family:Arial,sans-serif;font-size:14px;color:#14302a">' +
      "<h2 style=\"margin:0 0 12px\">New website enquiry</h2>" +
      '<table cellpadding="6" style="border-collapse:collapse">' +
      rows
        .map(function (r) {
          return (
            '<tr><td style="font-weight:bold;vertical-align:top;border-bottom:1px solid #eee">' + esc_(r[0]) +
            '</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">' + esc_(r[1]) + "</td></tr>"
          );
        })
        .join("") +
      "</table>" +
      '<p style="margin-top:16px"><a href="tel:' + esc_(lead.phone.replace(/[^+0-9]/g, "")) + '">Call</a> · ' +
      '<a href="https://wa.me/' + esc_(waNumber_(lead.phone)) + '">WhatsApp</a> · ' +
      '<a href="' + esc_(SpreadsheetApp.getActive().getUrl()) + '">Open the leads sheet</a></p>' +
      "</div>";

    const mail = {
      to: NOTIFY_EMAIL,
      subject: "New enquiry: " + lead.category + (lead.brand ? " (" + lead.brand + ")" : "") + " – " + lead.name,
      htmlBody: html,
      body: rows.map(function (r) { return r[0] + ": " + r[1]; }).join("\n"),
      name: "SKV Infotech Website",
    };
    if (lead.email) mail.replyTo = lead.email;
    MailApp.sendEmail(mail);

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "server error" });
  }
}

// Visiting the web-app URL in a browser just confirms it is live.
function doGet() {
  return json_({ ok: true, service: "SKV Infotech leads" });
}

// Run this once from the editor to grant permissions and create the Leads tab.
function setup() {
  getSheet_();
}

function getSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#e8f3ee");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(7, 320);
    const status = SpreadsheetApp.newDataValidation()
      .requireValueInList(["New", "Contacted", "Follow-up", "Won", "Lost"], true)
      .build();
    sheet.getRange(2, 9, sheet.getMaxRows() - 1, 1).setDataValidation(status);
  }
  return sheet;
}

function clean_(v, max) {
  return String(v == null ? "" : v).replace(/\r\n?/g, "\n").trim().slice(0, max);
}

// Stop text like "=HYPERLINK(...)" from being run as a spreadsheet formula.
function text_(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function esc_(v) {
  return String(v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function waNumber_(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? "91" + digits : digits;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
