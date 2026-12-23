// Isolated preview check only. Never merge this branch or send a real person's information.
const assert = require('node:assert/strict');
const deadline = Date.parse("2026-12-24T00:30:21.306Z");
async function run() {
  if (process.env.VERCEL_ENV !== "preview" ||
      process.env.VERCEL_GIT_COMMIT_REF !== "verify/inquiry-delivery-20261223" ||
      !(Date.now() < deadline && Date.now() > deadline - 3600000)) {
    throw Error("Delivery check is only enabled on the isolated verification branch during the agreed test.");
  }
  assert(process.env.RESEND_API_KEY, 'The Resend integration is unavailable.');
  const host = 'https://23films.studio';
  process.env.INQUIRY_FROM = '23 Films <inquiries@forms.23films.studio>';
  const route = require(process.cwd()+'/.next/server/app/api/inquiry/route.js').routeModule.userland;
  const request = new Request(host+'/api/inquiry', {
    method:'POST',
    headers:{'Content-Type':'application/json', Origin:host},
    body: JSON.stringify({
      email:"contact@23filming.com",
      note:"TEST ONLY — 23 Films website contact form. Delivery check before launch (December 23, 2026). No reply needed. Это тест формы сайта. Отвечать не нужно.",
      timing:"",budget:""
    })
  });
  const response = await route.POST(request);
  assert.equal(response.status,200);
  assert.equal((await response.json()).ok,true);
  console.log('23 Films preview inquiry accepted. Verify delivery in Resend.');
}
run().catch(err=>{console.error('Delivery check failed:',err.name,err.actual || 'no status');process.exitCode=1;});
