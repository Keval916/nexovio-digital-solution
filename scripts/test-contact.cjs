// Run with node --test scripts/test-contact.cjs. No network or mail credentials required.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const path = require("node:path");

test("contact delivery and review requests", async (t) => {
  const mail = [];
  const mailer = { createTransport: () => ({
    sendMail: async (message) => { mail.push(message); },
  }) };
  const source = fs.readFileSync(path.join(__dirname, "../app/api/contact/route.ts"), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  });
  const route = {};
  new Function("exports", "require", outputText)(route, id => id === "nodemailer" ? mailer : require(id));
  const post = (body) => route.POST(new Request("http://localhost/api/contact", {
    method: "POST", body: JSON.stringify(body),
  }));
  const previous = process.env.SMTP_PASS;
  t.after(() => {
    if (previous === undefined) delete process.env.SMTP_PASS;
    else process.env.SMTP_PASS = previous;
  });
  const review = { email: "buyer@example.com", service: "free-website-audit", targetWebsite: "https://example.com/" };
  delete process.env.SMTP_PASS;
  assert.equal((await post(review)).status, 503);
  process.env.SMTP_PASS = "mock-only";
  assert.equal((await post({ ...review, targetWebsite: "" })).status, 400);
  await post({ ...review, bot_trap: "spam" });
  assert.equal(mail.length, 0);
  assert.equal((await post(review)).status, 200);
  assert.equal(mail.length, 2);
  assert.match(mail[0].text, /Target Website URL: https:\/\/example.com/);
  assert.match(mail[1].text, /Website Growth Review/);
  const brief = { name: "Buyer", email: review.email, service: "agency-partnership", message: "Build <shop>", inquiryIntent: "Estimate" };
  assert.equal((await post(brief)).status, 200);
  assert.equal(mail.length, 4);
  assert.match(mail[2].text, /Inquiry Type: Estimate/);
  assert.match(mail[2].html, /Build &lt;shop&gt;/);
  assert.match(mail[3].html, /Build &lt;shop&gt;/);
  assert.equal((await post({ ...brief, service: "web-development" })).status, 200);
  assert.equal(mail.length, 6);
  assert.match(mail[4].subject, /Web Development/);
});
