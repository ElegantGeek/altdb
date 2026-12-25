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

test('builds the zh-CN prompt: header, numbered pair/connect lines, fallbacks', () => {
  const zh = buildPairingPrompt(status, 'zh-CN', 1000);
  assert.equal(
    zh,
    [
      '【altdb】ADB 接入（3:54 后失效）',
      '配对：adb pair 192.168.31.24:43981 482917',
      '连接：adb connect 192.168.31.24:5555',
      '配对2：adb pair 10.126.126.1:43981 482917',
      '连接2：adb connect 10.126.126.1:5555',
      '确认：adb devices',
      '连不上：用 EasyTier 转发配对/连接端口后改连 127.0.0.1',
      '过期：让我重新生成配对码',
    ].join('\n'),
  );
  assert.doesNotMatch(zh, /\{/);
  assert.doesNotMatch(zh, /&&/);
});

test('builds the en prompt: header, numbered pair/connect lines, fallbacks', () => {
  const en = buildPairingPrompt(status, 'en', 1000);
  assert.equal(
    en,
    [
      '[altdb] ADB connect (expires in 3:54)',
      'Pair: adb pair 192.168.31.24:43981 482917',
      'Connect: adb connect 192.168.31.24:5555',
      'Pair 2: adb pair 10.126.126.1:43981 482917',
      'Connect 2: adb connect 10.126.126.1:5555',
      'Verify: adb devices',
      'Unreachable: forward the pair/connect ports via EasyTier, then use 127.0.0.1',
      'Expired: ask me to regenerate the code',
    ].join('\n'),
  );
  assert.doesNotMatch(en, /\{/);
  assert.doesNotMatch(en, /&&/);
});

test('single endpoint keeps bare pair/connect labels without numbers', () => {
  const single = {
    endpoints: ['10.0.0.9:5555'],
    pairing: { code: '000123', expires_at: 2000, endpoints: ['10.0.0.9:43981'] },
  };
  assert.equal(
    buildPairingPrompt(single, 'zh-CN', 1000),
    [
      '【altdb】ADB 接入（16:40 后失效）',
      '配对：adb pair 10.0.0.9:43981 000123',
      '连接：adb connect 10.0.0.9:5555',
      '确认：adb devices',
      '连不上：用 EasyTier 转发配对/连接端口后改连 127.0.0.1',
      '过期：让我重新生成配对码',
    ].join('\n'),
  );
  assert.equal(
    buildPairingPrompt(single, 'en', 1000),
    [
      '[altdb] ADB connect (expires in 16:40)',
      'Pair: adb pair 10.0.0.9:43981 000123',
      'Connect: adb connect 10.0.0.9:5555',
      'Verify: adb devices',
      'Unreachable: forward the pair/connect ports via EasyTier, then use 127.0.0.1',
      'Expired: ask me to regenerate the code',
    ].join('\n'),
  );
});

test('deduplicates pairing endpoints in order and omits the connect line without a match', () => {
  const dup = {
    endpoints: ['10.0.0.9:5555', '10.0.0.7:5555'],
    pairing: {
      code: '777777',
      expires_at: 2000,
      endpoints: ['10.0.0.9:43981', '10.0.0.8:43981', '10.0.0.7:43981', '10.0.0.9:43981'],
    },
  };
  assert.equal(
    buildPairingPrompt(dup, 'zh-CN', 1000),
    [
      '【altdb】ADB 接入（16:40 后失效）',
      '配对：adb pair 10.0.0.9:43981 777777',
      '连接：adb connect 10.0.0.9:5555',
      '配对2：adb pair 10.0.0.8:43981 777777',
      '配对3：adb pair 10.0.0.7:43981 777777',
      '连接3：adb connect 10.0.0.7:5555',
      '确认：adb devices',
      '连不上：用 EasyTier 转发配对/连接端口后改连 127.0.0.1',
      '过期：让我重新生成配对码',
    ].join('\n'),
  );
  const en = buildPairingPrompt(dup, 'en', 1000);
  assert.match(en, /\nPair 2: adb pair 10\.0\.0\.8:43981 777777\nPair 3: adb pair/);
  assert.match(en, /\nConnect 3: adb connect 10\.0\.0\.7:5555\n/);
  assert.doesNotMatch(en, /Connect 2/);
});

test('falls back to the live connect list for the first group and omits connect lines when empty', () => {
  const unmatched = {
    endpoints: ['172.16.0.2:5555'],
    pairing: { code: '111111', expires_at: 1060, endpoints: ['10.0.0.8:43981'] },
  };
  assert.match(
    buildPairingPrompt(unmatched, 'zh-CN', 1000),
    /\n配对：adb pair 10\.0\.0\.8:43981 111111\n连接：adb connect 172\.16\.0\.2:5555\n/,
  );
  const noConnects = {
    endpoints: [],
    pairing: { code: '222222', expires_at: 1060, endpoints: ['10.0.0.8:43981'] },
  };
  assert.equal(
    buildPairingPrompt(noConnects, 'en', 1000).split('\n')[1],
    'Pair: adb pair 10.0.0.8:43981 222222',
  );
  assert.doesNotMatch(buildPairingPrompt(noConnects, 'en', 1000), /adb connect|Connect:/);
  const missing = { pairing: { code: '555555', expires_at: 1060, endpoints: ['10.0.0.8:43981'] } };
  assert.doesNotMatch(buildPairingPrompt(missing, 'zh-CN', 1000), /连接：/);
});

test('strips vsock prefixes and produces nothing for closed or expired windows', () => {
  const vsock = {
    endpoints: ['vsock:3:5555'],
    pairing: { code: '111111', expires_at: 1060, endpoints: ['vsock:3:43981'] },
  };
  const zh = buildPairingPrompt(vsock, 'zh-CN', 1000);
  assert.equal(zh.split('\n')[1], '配对：adb pair 3:43981 111111');
  assert.equal(zh.split('\n')[2], '连接：adb connect 3:5555');
  assert.match(zh.split('\n')[0], /（1:00 后失效）/);
  assert.equal(buildPairingPrompt({ endpoints: [], pairing: null }, 'en', 1000), '');
  assert.equal(
    buildPairingPrompt(
      {
        endpoints: ['10.0.0.9:5555'],
        pairing: { code: '000123', expires_at: 900, endpoints: ['10.0.0.8:43981'] },
      },
      'en',
      1000,
    ),
    '',
  );
  assert.equal(
    buildPairingPrompt(
      {
        endpoints: ['10.0.0.9:5555'],
        pairing: { code: '1', expires_at: 1000, endpoints: ['10.0.0.8:43981'] },
      },
      'en',
      1000,
    ),
    '',
  );
  assert.equal(
    buildPairingPrompt(
      {
        endpoints: ['10.0.0.9:5555'],
        pairing: { code: '1', expires_at: 1060, endpoints: [] },
      },
      'zh-CN',
      1000,
    ),
    '',
  );
});
