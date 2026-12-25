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

test('builds the numbered zh-CN prompt with paired endpoints and live values', () => {
  const zh = buildPairingPrompt(status, 'zh-CN', 1000);
  assert.equal(
    zh,
    [
      '【altdb 无线调试接入】用 ADB 连接我的手机（配对码 482917，3:54 后失效）',
      '1. 配对：adb pair 192.168.31.24:43981 482917（不通换下一组地址：10.126.126.1:43981）',
      '2. 连接：adb connect 192.168.31.24:5555（对应 10.126.126.1:43981 用 10.126.126.1:5555）',
      '3. 确认：adb devices 看到 device 即成功',
      '都连不上：用 EasyTier 转发配对/连接端口后改连 127.0.0.1:<本地端口>',
      '配对码过期：让我重新生成配对码',
    ].join('\n'),
  );
  assert.doesNotMatch(zh, /\{/);
});

test('builds the numbered en prompt with paired endpoints and live values', () => {
  const en = buildPairingPrompt(status, 'en', 1000);
  assert.equal(
    en,
    [
      '[altdb wireless pairing] Connect to my phone over ADB (code 482917, expires in 3:54)',
      '1. Pair: adb pair 192.168.31.24:43981 482917 (if unreachable, try next: 10.126.126.1:43981)',
      '2. Connect: adb connect 192.168.31.24:5555 (for 10.126.126.1:43981 use 10.126.126.1:5555)',
      '3. Verify: adb devices shows the device',
      'All unreachable: forward the pair/connect ports via EasyTier, then use 127.0.0.1:<local port>',
      'Code expired: ask me to regenerate the pairing code',
    ].join('\n'),
  );
  assert.doesNotMatch(en, /\{/);
});

test('single endpoint omits the next-group hint and extra correspondence', () => {
  const single = {
    endpoints: ['10.0.0.9:5555'],
    pairing: { code: '000123', expires_at: 2000, endpoints: ['10.0.0.9:43981'] },
  };
  const zh = buildPairingPrompt(single, 'zh-CN', 1000);
  assert.match(zh, /\n1\. 配对：adb pair 10\.0\.0\.9:43981 000123\n/);
  assert.match(zh, /\n2\. 连接：adb connect 10\.0\.0\.9:5555\n/);
  assert.doesNotMatch(zh, /下一组|对应/);
  const en = buildPairingPrompt(single, 'en', 1000);
  assert.match(en, /\n1\. Pair: adb pair 10\.0\.0\.9:43981 000123\n/);
  assert.match(en, /\n2\. Connect: adb connect 10\.0\.0\.9:5555\n/);
  assert.doesNotMatch(en, /try next|for 10\./);
});

test('deduplicates pairing endpoints in order and lists only matched extra groups', () => {
  const dup = {
    endpoints: ['10.0.0.9:5555', '10.0.0.7:5555'],
    pairing: {
      code: '777777',
      expires_at: 2000,
      endpoints: ['10.0.0.9:43981', '10.0.0.8:43981', '10.0.0.7:43981', '10.0.0.9:43981'],
    },
  };
  const zh = buildPairingPrompt(dup, 'zh-CN', 1000);
  assert.match(zh, /不通换下一组地址：10\.0\.0\.8:43981、10\.0\.0\.7:43981）/);
  assert.match(
    zh,
    /2\. 连接：adb connect 10\.0\.0\.9:5555（对应 10\.0\.0\.7:43981 用 10\.0\.0\.7:5555）/,
  );
  assert.doesNotMatch(zh, /10\.0\.0\.8:43981 用/);
  const en = buildPairingPrompt(dup, 'en', 1000);
  assert.match(en, /try next: 10\.0\.0\.8:43981, 10\.0\.0\.7:43981\)/);
  assert.match(
    en,
    /2\. Connect: adb connect 10\.0\.0\.9:5555 \(for 10\.0\.0\.7:43981 use 10\.0\.0\.7:5555\)/,
  );
});

test('falls back to the live connect list when the first host has no match', () => {
  const unmatched = {
    endpoints: ['172.16.0.2:5555'],
    pairing: { code: '111111', expires_at: 1060, endpoints: ['10.0.0.8:43981'] },
  };
  const zh = buildPairingPrompt(unmatched, 'zh-CN', 1000);
  assert.match(zh, /\n2\. 连接：adb connect 172\.16\.0\.2:5555\n/);
  const missing = { pairing: { code: '555555', expires_at: 1060, endpoints: ['10.0.0.8:43981'] } };
  assert.match(
    buildPairingPrompt(missing, 'zh-CN', 1000),
    /\n2\. 连接：暂无可用连接地址，稍后重新复制\n/,
  );
  assert.match(
    buildPairingPrompt(missing, 'en', 1000),
    /\n2\. Connect: no connect endpoint yet, copy again shortly\n/,
  );
});

test('strips vsock prefixes and produces nothing for closed or expired windows', () => {
  const vsock = {
    endpoints: ['vsock:3:5555'],
    pairing: { code: '111111', expires_at: 1060, endpoints: ['vsock:3:43981'] },
  };
  const zh = buildPairingPrompt(vsock, 'zh-CN', 1000);
  assert.match(zh, /adb pair 3:43981 111111/);
  assert.match(zh, /adb connect 3:5555/);
  assert.match(zh, /1:00 后失效/);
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
