#!/usr/bin/env node
const { parseArgs } = require('node:util');
const pkg = require('../package.json');

const { values, positionals } = parseArgs({
  options: {
    version: { type: 'boolean', short: 'v' },
    help: { type: 'boolean', short: 'h' }
  },
  allowPositionals: true,
  strict: false
});

if (values.version) {
  console.log(`uspec version: ${pkg.version}`);
  process.exit(0);
}

if (values.help) {
  console.log('Usage: uspec <command> [--flag]\n\nCommands:\n  init            Install the software-analyst-expert skill and the\n                  /uspec-init, /uspec-feature-prepare, /uspec-feature-apply,\n                  /uspec-use, and /uspec-fetch slash commands. Does not create\n                  .uspec/ \u2014 /uspec-init (or /uspec-use) does that.\n\nFlags:\n  --version, -v   Print version\n  --help, -h      Show help');
  process.exit(0);
}

const command = positionals[0];

if (command === 'init') {
  require('./commands/init').run();
  process.exit(0);
}

console.log('Usage: uspec <command> [--flag]');
process.exit(0);
