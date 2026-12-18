import {spawnSync} from 'child_process';
import {join} from 'path';
import {test} from './test';

test('an uncaught exception in a worker fails the run', (assert) => {

    const entrypoint = join(__dirname, '../bin/entrypoint.js');
    const fixture = join(__dirname, 'fixtures/uncaught-timer.ts');
    const result = spawnSync(process.execPath, [entrypoint, fixture], {
        encoding: 'utf8',
        env: process.env,
    });
    const output = `${result.stdout}${result.stderr}`;

    assert.isTrue(
        result.status !== 0 && result.status !== null,
        `expected a non-zero exit code, got ${result.status}\n${output}`,
    );
    assert.isTrue(
        output.includes('Uncaught Exception') || output.includes('timer uncaught'),
        `expected the uncaught exception to be reported\n${output}`,
    );

});
