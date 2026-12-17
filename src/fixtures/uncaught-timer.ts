import {test} from '../test';

test('before the crash', (assert) => {

  assert.pass();

});

test('triggers an uncaught exception', async (assert) => {

  assert.pass();
  setTimeout(() => {

    throw new Error('timer uncaught');

}, 5);
  await new Promise((resolve) => setTimeout(resolve, 80));

});

test('after the crash', (assert) => {

  assert.pass();

});
