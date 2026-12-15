const { test, expect } = require('@playwright/test');
const { execFileSync } = require('node:child_process');

test('the site preview binds only to this computer', () => {
  // Inspect the real startup arguments without exposing an unpatched server during the test.
  const address = execFileSync(process.execPath, ['-e', `
    require('node:http').Server.prototype.listen = (port, host) => {
      console.log(JSON.stringify({ port, host }));
    };
    require('./static-server.js');
  `], { cwd: __dirname, env: { ...process.env, PORT: '4217' }, encoding: 'utf8' });

  expect(JSON.parse(address)).toEqual({ port: 4217, host: '127.0.0.1' });
});
