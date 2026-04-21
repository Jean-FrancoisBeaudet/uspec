const fs = require('node:fs');
const path = require('node:path');

const TEMPLATES_DIR = path.join(__dirname, '..', 'templates');

const SKILLS = [
  { name: 'software-analyst-expert', template: 'software-analyst-expert.skill.md' }
];

const COMMANDS = [
  { name: 'uspec-init', template: 'uspec-init.command.md' },
  { name: 'uspec-feature-prepare', template: 'uspec-feature-prepare.command.md' },
  { name: 'uspec-feature-apply', template: 'uspec-feature-apply.command.md' },
  { name: 'uspec-use', template: 'uspec-use.command.md' },
  { name: 'uspec-fetch', template: 'uspec-fetch.command.md' }
];

function run() {
  const cwd = process.cwd();
  const hasClaudeMd = fs.existsSync(path.join(cwd, 'CLAUDE.md'));
  const hasClaudeDir = fs.existsSync(path.join(cwd, '.claude'));

  if (!hasClaudeMd && !hasClaudeDir) {
    console.error('uspec init: current directory is not a Claude Code project (expected CLAUDE.md or .claude/ to exist). Run this from the root of a repo that uses Claude Code.');
    process.exit(1);
  }

  const skillsRoot = path.join(cwd, '.claude', 'skills');
  const commandsRoot = path.join(cwd, '.claude', 'commands');

  const conflicts = [];
  for (const skill of SKILLS) {
    if (fs.existsSync(path.join(skillsRoot, skill.name))) {
      conflicts.push(`.claude/skills/${skill.name}/`);
    }
  }
  for (const cmd of COMMANDS) {
    if (fs.existsSync(path.join(commandsRoot, `${cmd.name}.md`))) {
      conflicts.push(`.claude/commands/${cmd.name}.md`);
    }
  }

  if (conflicts.length > 0) {
    console.error(`uspec init: refusing to overwrite existing path(s): ${conflicts.join(', ')}. Remove them and re-run.`);
    process.exit(1);
  }

  const skillPayloads = SKILLS.map(s => ({
    ...s,
    content: fs.readFileSync(path.join(TEMPLATES_DIR, s.template), 'utf8')
  }));
  const commandPayloads = COMMANDS.map(c => ({
    ...c,
    content: fs.readFileSync(path.join(TEMPLATES_DIR, c.template), 'utf8')
  }));

  fs.mkdirSync(skillsRoot, { recursive: true });
  fs.mkdirSync(commandsRoot, { recursive: true });

  const created = [];

  for (const skill of skillPayloads) {
    const dir = path.join(skillsRoot, skill.name);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'SKILL.md'), skill.content);
    created.push(`.claude/skills/${skill.name}/SKILL.md`);
  }

  for (const cmd of commandPayloads) {
    fs.writeFileSync(path.join(commandsRoot, `${cmd.name}.md`), cmd.content);
    created.push(`.claude/commands/${cmd.name}.md`);
  }

  console.log('uspec init: created');
  for (const p of created) console.log(`  ${p}`);
  console.log('');
  console.log('Next: run /uspec-init in Claude Code to create .uspec/ with project-level specs, then /uspec-feature-prepare <name> - <description> to stage a feature.');
}

module.exports = { run };
