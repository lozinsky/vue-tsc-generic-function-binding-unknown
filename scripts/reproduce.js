import { spawnSync } from 'node:child_process';

const VERSIONS = [
  { version: '3.3.11', binary: './node_modules/vue-tsc-3311/bin/vue-tsc.js' },
  { version: '3.3.12', binary: './node_modules/vue-tsc-3312/bin/vue-tsc.js' },
  { version: '3.3.14', binary: './node_modules/vue-tsc-3314/bin/vue-tsc.js' },
];

for (const { version, binary } of VERSIONS) {
  const result = spawnSync(process.execPath, [binary, '--noEmit', '-p', 'tsconfig.json'], { encoding: 'utf8' });

  console.log(`vue-tsc@${version}: ${result.status === 0 ? 'OK' : 'FAIL'}`);

  const output = (result.stdout + result.stderr).trim();
  if (output) console.log(output);

  console.log();
}
