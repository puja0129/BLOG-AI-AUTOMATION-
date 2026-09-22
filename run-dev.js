const { spawn } = require('child_process');
const path = require('path');

const env = {
  ...process.env,
  PATH: path.join(__dirname, 'node_modules', '.bin') + path.delimiter + process.env.PATH,
};

const child = spawn('next', ['dev'], {
  cwd: path.join(__dirname, 'apps', 'frontend'),
  stdio: 'inherit',
  shell: true,
  env,
});

child.on('exit', (code) => {
  process.exit(code || 0);
});
