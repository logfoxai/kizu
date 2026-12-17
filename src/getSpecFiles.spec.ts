import {test} from './test';
import {getSpecFiles} from './getSpecFiles';
import {toResultAsync} from './lib/toResult';

test('getSpecFiles rejects with a clear error when the directory does not exist', async (assert) => {

    const [err] = await toResultAsync(getSpecFiles('definitely-missing-kizu-dir-xyz/**/*.spec.ts'));

    assert.isTrue(!!err, 'expected getSpecFiles to reject');
    assert.equal(
        err instanceof Error && err.message.startsWith('No spec files matched'),
        true,
        `expected a clear "No spec files matched" error, got: ${err instanceof Error ? err.message : String(err)}`,
    );

});
