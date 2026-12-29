import test from 'node:test';import assert from 'node:assert/strict';import {webcrypto} from 'node:crypto';import {seal,open} from '../src/crypto.js';if(!globalThis.crypto)Object.defineProperty(globalThis,'crypto',{value:webcrypto});test('round trip and wrong key rejection',async()=>{const input=new Uint8Array([1,2,3]);const p='a long passphrase';const encrypted=await seal(input,p);assert.deepEqual(await open(encrypted,p),input);await assert.rejects(open(encrypted,'another password'));encrypted[encrypted.length-1]^=1;await assert.rejects(open(encrypted,p))});
const passphrase = 'sample file round trip';

test('empty files and arbitrary binary data retain their lengths and bytes', async () => {
  const bytes = Uint8Array.from({length: 256}, (_, index) => index);
  for (const input of [new Uint8Array(0), bytes]) {
    const original = input.slice();
    const packageBytes = await seal(input, passphrase);
    assert.equal(packageBytes.length, input.length + 48);
    assert.deepEqual(await open(packageBytes, passphrase), original);
    assert.deepEqual(input, original);
  }
});

test('rejects missing and malformed file headers', async () => {
  for (const length of [0, 47, 48, 100]) {
    await assert.rejects(open(new Uint8Array(length), passphrase), /Invalid encrypted package/);
  }
});

test('enforces the passphrase length boundary for file creation', async () => {
  const input = new Uint8Array([0, 255]);
  await assert.rejects(seal(input, 'a'.repeat(11)), /at least 12/);
  const encoded = await seal(input, 'a'.repeat(12));
  assert.deepEqual(await open(encoded, 'a'.repeat(12)), input);
});
