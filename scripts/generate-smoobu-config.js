/**
 * Writes build/smoobu-config.php, the file public/smoobu-webhook.php includes
 * for its webhook secret and PostHog key. Run by the deploy job in
 * .github/workflows/main.yml, after the build, with both values in the
 * environment.
 *
 * It replaces a pair of `sed -i "s|...|'$SECRET'|"` lines. sed read the secret
 * as part of its own expression, so a value containing | or & was mangled, and
 * one containing ' closed the PHP string early and left the rest of the secret
 * to run as PHP on the server. Here each value becomes a single-quoted PHP
 * string literal with \ and ' escaped, which are the only two characters that
 * mean anything inside one.
 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'build', 'smoobu-config.php');

function phpString(value) {
  return `'${String(value ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function render(env) {
  return [
    '<?php',
    `define('WEBHOOK_SECRET', ${phpString(env.SMOOBU_WEBHOOK_SECRET)});`,
    `define('POSTHOG_API_KEY', ${phpString(env.POSTHOG_API_KEY)});`,
    "define('POSTHOG_HOST',    'https://us.i.posthog.com');",
    '',
  ].join('\n');
}

if (require.main === module) {
  fs.writeFileSync(OUT, render(process.env));
  if (!process.env.SMOOBU_WEBHOOK_SECRET) {
    console.log('::warning::SMOOBU_WEBHOOK_SECRET is empty. smoobu-webhook.php will refuse every request until it is set.');
  }
  console.log(`[smoobu-config] wrote ${path.relative(process.cwd(), OUT)}`);
}

module.exports = { phpString, render };
