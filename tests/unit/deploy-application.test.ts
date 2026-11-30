import assert from 'node:assert/strict';
import childProcess from 'node:child_process';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { mock } from 'node:test';
import type { Router } from 'express';

function deploy(router: Router, body: object): Promise<void> {
  return new Promise((resolve, reject) => {
    const chunks: string[] = [];
    const response = {
      setHeader() {},
      flushHeaders() {},
      write(chunk: string) { chunks.push(chunk); },
      end() {
        const events = chunks.join('').trim().split('\n\n').map(frame => JSON.parse(frame.slice('data: '.length)));
        const last = events[events.length - 1];
        if (last.type === 'done' && last.success) resolve();
        else reject(new Error(`Deploy failed: ${JSON.stringify(last)}`));
      },
    };
    (router as any).handle({ method: 'POST', url: '/', body }, response, (error?: Error) =>
      reject(error || new Error('Deploy route was not handled')));
  });
}

async function main() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ezpm2gui-python-deploy-'));
  const previousHome = process.env.PM2_HOME;
  process.env.PM2_HOME = path.join(root, 'pm2');
  try {
    const { default: pm2 } = await import('pm2');
    const { default: router } = await import('../../src/server/routes/deployApplication');
    const { projectSetupService } = await import('../../src/server/services/ProjectSetupService');
    mock.method(projectSetupService as any, 'log', () => {});

    const project = path.join(root, 'worker');
    const script = path.join(project, 'worker.py');
    fs.mkdirSync(project);
    fs.writeFileSync(script, 'print("ready")\n');
    fs.writeFileSync(path.join(project, 'requirements.txt'), 'example-package\n');
    const executable = process.platform === 'win32' ? ['Scripts', 'python.exe'] : ['bin', 'python'];
    const interpreter = path.join(root, 'shared virtual environments', 'worker', ...executable);
    fs.mkdirSync(path.dirname(interpreter), { recursive: true });
    fs.writeFileSync(interpreter, '', { mode: 0o755 });

    const launches: Array<{ interpreter?: string }> = [];
    mock.method(pm2, 'connect', (callback: (error: Error | null) => void) => callback(null));
    mock.method(pm2, 'disconnect', () => {});
    mock.method(pm2, 'start', (config: { interpreter?: string }, callback: (error: Error | null) => void) => {
      launches.push(config);
      callback(null);
    });
    const commands: Array<{ file: string; args: string[]; cwd: string }> = [];
    mock.method(childProcess, 'spawn', (file: string, args: string[], options: { cwd: string }) => {
      commands.push({ file, args, cwd: options.cwd });
      const child = Object.assign(new EventEmitter(), { stdout: new PassThrough(), stderr: new PassThrough() });
      process.nextTick(() => child.emit('close', 0));
      return child;
    });

    const body = { name: 'worker', script, cwd: project, appType: 'python' };
    for (const autoSetup of [false, true]) {
      launches.length = 0;
      commands.length = 0;
      const enteredPath = autoSetup ? path.relative(project, interpreter) : interpreter;
      await deploy(router, { ...body, interpreter: enteredPath, autoSetup });
      assert.deepEqual(launches.map(config => config.interpreter), [interpreter]);
      if (autoSetup) {
        const install = commands.find(command => command.args.includes('-r'));
        assert.ok(install, 'auto setup must install the project requirements');
        assert.equal(install.file, interpreter);
        assert.equal(install.cwd, project);
        assert.deepEqual(install.args, ['-m', 'pip', 'install', '-r', 'requirements.txt']);
        assert.ok(commands.every(command => command.file === interpreter), 'all setup commands must use the selected Python');
        assert.ok(commands.every(command => !command.args.includes('venv')), 'an explicit environment must not be recreated');
      } else {
        assert.equal(commands.length, 0);
      }
    }

    // Stand in for the executable created by auto setup when no interpreter is supplied.
    const defaultInterpreter = path.join(project, 'venv', ...executable);
    fs.mkdirSync(path.dirname(defaultInterpreter), { recursive: true });
    fs.writeFileSync(defaultInterpreter, '', { mode: 0o755 });
    launches.length = 0;
    await deploy(router, { ...body, autoSetup: true });
    assert.deepEqual(launches.map(config => config.interpreter), [defaultInterpreter]);
    console.log('Python deploy interpreter tests passed.');
  } finally {
    mock.restoreAll();
    if (previousHome === undefined) delete process.env.PM2_HOME;
    else process.env.PM2_HOME = previousHome;
    fs.rmSync(root, { recursive: true, force: true });
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
