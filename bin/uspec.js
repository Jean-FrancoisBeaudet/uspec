#!/usr/bin/env node
const { parseArgs } = require('node:util');
const pkg = require('../package.json');

const { values } = parseArgs({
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
  console.log('Usage: uspec <command> [--flag]\n\nFlags:\n  --version, -v   Print version\n  --help, -h      Show help');
  process.exit(0);
}

console.log('Usage: uspec <command> [--flag]');
process.exit(0);
