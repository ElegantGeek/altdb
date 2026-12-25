import assert from 'node:assert/strict';
import test from 'node:test';
import { buildPairingPrompt } from '../src/i18n.ts';

const status = {
  endpoints: ['192.168.31.24:5555', '10.126.126.1:5555'],
  pairing: {
    code: '482917',
    expires_at: 1000 + 234,
    endpoints: ['192.168.31.24:43981', '10.126.126.1:43981'],
  },
};

test('builds one runnable adb command line per pairing endpoint in pairing order', () => {
  assert.deepEqual(buildPairingPrompt(status, 1000), [
    'adb pair 192.168.31.24:43981 482917 && adb connect 192.168.31.24:5555',
    'adb pair 10.126.126.1:43981 482917 && adb connect 10.126.126.1:5555',
  ]);
});

test('deduplicates pairing endpoints and matches connect by host', () => {
  const dup = {
    endpoints: ['10.0.0.9:5555', '10.0.0.9:5556'],
    pairing: {
      code: '000123',
      expires_at: 2000,
      endpoints: ['10.0.0.9:43981', '10.0.0.8:43981', '10.0.0.9:43981'],
    },
  };
  assert.deepEqual(buildPairingPrompt(dup, 1000), [
    'adb pair 10.0.0.9:43981 000123 && adb connect 10.0.0.9:5555',
    'adb pair 10.0.0.8:43981 000123',
  ]);
});

test('emits pair only without a host match, strips vsock prefixes and tolerates missing lists', () => {
  const unmatched = {
    endpoints: ['10.0.0.9:5555'],
    pairing: { code: '111111', expires_at: 1060, endpoints: ['10.0.0.8:43981'] },
  };
  assert.deepEqual(buildPairingPrompt(unmatched, 1000), ['adb pair 10.0.0.8:43981 111111']);

  const vsock = {
    endpoints: ['vsock:3:5555'],
    pairing: { code: '111111', expires_at: 1060, endpoints: ['vsock:3:43981'] },
  };
  assert.deepEqual(buildPairingPrompt(vsock, 1000), [
    'adb pair 3:43981 111111 && adb connect 3:5555',
  ]);

  const missing = { pairing: { code: '555555', expires_at: 1060, endpoints: ['10.0.0.8:43981'] } };
  assert.deepEqual(buildPairingPrompt(missing, 1000), ['adb pair 10.0.0.8:43981 555555']);

  const noPairs = {
    endpoints: ['10.0.0.9:5555'],
    pairing: { code: '1', expires_at: 1060, endpoints: [] },
  };
  assert.deepEqual(buildPairingPrompt(noPairs, 1000), []);
});

test('closed or expired windows produce no commands', () => {
  assert.deepEqual(buildPairingPrompt({ endpoints: [], pairing: null }, 1000), []);
  assert.deepEqual(
    buildPairingPrompt(
      {
        endpoints: ['10.0.0.9:5555'],
        pairing: { code: '000123', expires_at: 900, endpoints: ['10.0.0.8:43981'] },
      },
      1000,
    ),
    [],
  );
  assert.deepEqual(
    buildPairingPrompt(
      {
        endpoints: ['10.0.0.9:5555'],
        pairing: { code: '1', expires_at: 1000, endpoints: ['10.0.0.8:43981'] },
      },
      1000,
    ),
    [],
  );
});
