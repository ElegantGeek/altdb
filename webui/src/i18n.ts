const english = {
  backend: 'Backend',
  usb_off: 'Off',
  usb_boot: 'Boot only',
  usb_always: 'Always',
  language: 'Language',
  language_auto: 'System',
  dismiss: 'Dismiss',
  connecting: 'Connecting',
  connections: 'Active sessions',
  host_count: 'Paired computers',
  pair_title: 'Pair a computer',
  pair_manual: 'Closed',
  pair_code: 'Pairing code',
  pair_start: 'Start pairing',
  pair_stop: 'Stop pairing',
  pair_remaining: 'Closes in {time}',
  settings: 'Settings',
  unsaved: 'Unsaved',
  discard: 'Reset',
  enable: 'Enable altdb',
  port: 'Connection port',
  port_random: 'Random',
  port_fixed: 'Fixed',
  fixed_port: 'Port number',
  adb_root: 'Allow adb root',
  mdns: 'mDNS discovery',
  interfaces: 'Network interfaces',
  interfaces_auto: 'Auto (Wi-Fi)',
  interfaces_selected: '{count} selected',
  interfaces_reset: 'Auto',
  no_interfaces: 'No active IPv4 interfaces',
  interface_unavailable: 'Unavailable',
  private_pts: 'Private PTY',
  save: 'Save',
  hosts: 'Paired computers',
  no_hosts: 'No paired computers',
  logs: 'Diagnostics',
  refresh: 'Refresh',
  no_logs: 'No events',
  state_running: 'Running',
  state_paused_native: 'System debugging',
  state_disabled: 'Disabled',
  state_error: 'Needs attention',
  state_waiting_network: 'Waiting for network',
  state_starting: 'Starting',
  unavailable: 'Service unavailable',
  encoding_failed: 'Could not encode the request',
  no_service: 'Service is not running. Check module status or run altdb doctor',
  invalid_reply: 'Invalid service response',
  failed: 'Operation failed',
  error_detail: 'Operation failed: {detail}',
  saved: 'Saved',
  toggled_on: 'Enabled',
  toggled_off: 'Disabled',
  pair_opened: 'Pairing opened',
  pair_closed: 'Pairing closed',
  revoked: 'Revoked',
  updated: 'Updated',
  copied: 'Copied',
  code_copied: 'Pairing code copied',
  logs_copied: 'Diagnostics copied',
  copy_failed: 'Copy failed',
  copy: 'Copy',
  last_connected: 'Last connected: {date}',
  never_connected: 'Never connected',
  revoke: 'Revoke',
  revoke_confirm: 'Confirm',
  invalid_port: 'Port must be 1024–65535',
  timeout: 'Request timed out, retrying',
  ai_copied: 'AI prompt copied',
  ai_header:
    '[altdb wireless pairing] Connect to my phone over ADB (code {code}, expires in {time})',
  ai_pair: '1. Pair: adb pair {pair} {code}',
  ai_pair_next: '1. Pair: adb pair {pair} {code} (if unreachable, try next: {next})',
  ai_connect: '2. Connect: adb connect {connect}',
  ai_connect_alt: '2. Connect: adb connect {connect} ({extras})',
  ai_connect_for: 'for {pair} use {connect}',
  ai_connect_none: '2. Connect: no connect endpoint yet, copy again shortly',
  ai_verify: '3. Verify: adb devices shows the device',
  ai_unreachable:
    'All unreachable: forward the pair/connect ports via EasyTier, then use 127.0.0.1:<local port>',
  ai_expired: 'Code expired: ask me to regenerate the pairing code',
} as const;

export type MessageKey = keyof typeof english;
export type Locale = 'en' | 'zh-CN';
export type LanguagePreference = 'auto' | Locale;
export const languageStorageKey = 'altdb.language';
export const messages = {
  en: english,
  'zh-CN': {
    backend: '传输后端',
    usb_off: '关闭',
    usb_boot: '仅开机',
    usb_always: '永久',
    language: '语言',
    language_auto: '跟随系统',
    dismiss: '关闭',
    connecting: '连接中',
    connections: '活跃会话',
    host_count: '已配对电脑',
    pair_title: '配对电脑',
    pair_manual: '未开启',
    pair_code: '配对码',
    pair_start: '开始配对',
    pair_stop: '结束配对',
    pair_remaining: '{time} 后关闭',
    settings: '设置',
    unsaved: '未保存',
    discard: '重置',
    enable: '启用 altdb',
    port: '通信端口',
    port_random: '随机',
    port_fixed: '固定',
    fixed_port: '端口号',
    adb_root: '允许 adb root',
    mdns: 'mDNS 自动发现',
    interfaces: '绑定网卡',
    interfaces_auto: '自动 (Wi-Fi)',
    interfaces_selected: '已选 {count} 项',
    interfaces_reset: '恢复自动',
    no_interfaces: '无可用 IPv4 网卡',
    interface_unavailable: '不可用',
    private_pts: '独立 PTY',
    save: '保存',
    hosts: '已配对电脑',
    no_hosts: '暂无配对记录',
    logs: '诊断日志',
    refresh: '刷新',
    no_logs: '暂无记录',
    state_running: '运行中',
    state_paused_native: '原生调试优先',
    state_disabled: '已停用',
    state_error: '需要处理',
    state_waiting_network: '等待网络',
    state_starting: '启动中',
    unavailable: '服务不可用',
    encoding_failed: '请求编码失败',
    no_service: '服务未运行，请检查模块状态或运行 altdb doctor',
    invalid_reply: '服务返回无效响应',
    failed: '操作失败',
    error_detail: '操作失败：{detail}',
    saved: '已保存',
    toggled_on: '已启用',
    toggled_off: '已停用',
    pair_opened: '配对已开启',
    pair_closed: '配对已关闭',
    revoked: '已撤销',
    updated: '已更新',
    copied: '已复制',
    code_copied: '配对码已复制',
    logs_copied: '日志已复制',
    copy_failed: '复制失败',
    copy: '复制',
    last_connected: '最近连接：{date}',
    never_connected: '尚未连接',
    revoke: '撤销',
    revoke_confirm: '确认撤销',
    invalid_port: '端口范围需为 1024–65535',
    timeout: '请求超时，正在重试',
    ai_copied: '已复制 AI 接入提示词',
    ai_header: '【altdb 无线调试接入】用 ADB 连接我的手机（配对码 {code}，{time} 后失效）',
    ai_pair: '1. 配对：adb pair {pair} {code}',
    ai_pair_next: '1. 配对：adb pair {pair} {code}（不通换下一组地址：{next}）',
    ai_connect: '2. 连接：adb connect {connect}',
    ai_connect_alt: '2. 连接：adb connect {connect}（{extras}）',
    ai_connect_for: '对应 {pair} 用 {connect}',
    ai_connect_none: '2. 连接：暂无可用连接地址，稍后重新复制',
    ai_verify: '3. 确认：adb devices 看到 device 即成功',
    ai_unreachable: '都连不上：用 EasyTier 转发配对/连接端口后改连 127.0.0.1:<本地端口>',
    ai_expired: '配对码过期：让我重新生成配对码',
  } satisfies Record<MessageKey, string>,
};

export function preference(value: string | null): LanguagePreference {
  return value === 'en' || value === 'zh-CN' ? value : 'auto';
}

export function resolveLocale(choice: LanguagePreference, languages: readonly string[]): Locale {
  if (choice !== 'auto') return choice;
  for (const language of languages) {
    const tag = language.toLowerCase().replaceAll('_', '-');
    if (tag === 'zh' || tag.startsWith('zh-')) return 'zh-CN';
    if (tag === 'en' || tag.startsWith('en-')) return 'en';
  }
  return 'en';
}

export function translate(
  key: MessageKey,
  locale: Locale,
  params: Record<string, string | number> = {},
): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (token, name: string) =>
    String(params[name] ?? token),
  );
}

// English service messages are the message IDs. Unknown diagnostics remain
// verbatim, and user-provided host names are never sent through this catalog.
export const backendMessages: Record<string, string> = {
  'Debugging settings are temporarily unavailable; keeping connections':
    '调试设置暂时无法读取，保持现有连接',
  'Debugging settings are available again': '调试设置读取已恢复',
  'Checking network worker permissions': '正在检查网络进程权限',
  'Service is not running': '服务当前未运行',
  'Paired host limit reached; revoke a host first': '请先撤销一个主机授权，已达到配对数量上限',
  'Pairing window opened': '配对窗口已开启',
  'Pairing window closed': '配对窗口已关闭',
  'Configuration updated; checking startup conditions': '配置已更新，正在重新检查启动条件',
  'Configuration saved': '配置已保存',
  'Host authorization revoked': '主机授权已撤销',
  'Service stopped': '服务已停止',
  'VM host connected': '虚拟机宿主已连接',
  'The vsock host connects without pairing': 'vsock 宿主无需配对',
  'Paired host connected': '已配对主机已连接',
  'Host paired successfully': '主机配对成功',
  'Pairing authentication failed': '配对认证失败',
  'Pairing window expired': '配对窗口已到期',
  'Service started': '服务已启动',
  'Network worker communication failed': '网络进程通信失败',
  'Network worker exited; check SELinux and KernelSU': '网络进程已退出，请检查 SELinux 与 KernelSU',
  'Disabled in settings': '已在设置中停用',
  'Cannot read system debugging state; service paused: {error}':
    '无法读取系统调试状态，服务已暂停：{error}',
  'Waiting for Wi-Fi': '等待 Wi-Fi 网络',
  'Waiting for selected network interfaces': '等待已选网卡就绪',
  'Network changed; starting service': '网络已变化，正在启动服务',
  'Cannot bind port; check port availability and interface permissions':
    '无法绑定端口，请检查端口占用和接口权限',
  'Cannot read network interfaces': '无法读取网络接口',
  'Native wireless debugging is enabled': '原生无线调试已开启',
  'Native USB debugging is enabled': '原生 USB 调试已开启',
  'Native adbd is running or stopping': '原生 adbd 正在运行或停止中',
  'Cannot determine native adbd state': '无法确认原生 adbd 的运行状态',
  'Cannot read native debugging settings or processes; service paused: {error}':
    '无法读取原生调试设置或进程，服务已暂停：{error}',
  'Checking native debugging settings and processes': '正在检查原生调试设置和进程',
  'Native debugging check is stale; service paused': '原生调试检测结果已过期，服务已暂停',
  'A running native adbd process was detected': '检测到正在运行的原生 adbd 进程',
  'Timed out reading debugging settings': '读取调试设置超时',
  'Cannot read system debugging settings': '无法读取系统调试设置',
  'System debugging settings are unavailable': '系统调试设置不可用',
  'Native debugging is enabled in developer options': '系统开发者选项已开启原生调试',
  'Unrecognized native debugging setting': '原生调试开关值不可识别',
  'fixed port must be 1024–65535': '固定端口必须为 1024–65535',
  'too many configured interfaces': '配置的网卡数量过多',
  'invalid network interface name': '网卡名称无效',
  'pairing window closed': '配对窗口已关闭',
  'pairing window expired': '配对窗口已到期',
  'host is no longer authorized': '主机授权已被撤销',
  'root required': '需要 root 权限',
  'adb root is disabled in altdb': 'altdb 已禁用 adb root',
  'network worker unavailable': '网络进程不可用',
  'connection limit reached': '已达到连接数量上限',
};

export function translateBackend(message: string, locale: Locale, depth = 0): string {
  if (locale === 'en' || depth >= 4) return message;
  if (Object.hasOwn(backendMessages, message)) return backendMessages[message];
  for (const [source, translation] of Object.entries(backendMessages)) {
    if (!source.endsWith('{error}')) continue;
    const prefix = source.slice(0, -'{error}'.length);
    if (message.startsWith(prefix)) {
      return translation.replace('{error}', () =>
        translateBackend(message.slice(prefix.length), locale, depth + 1),
      );
    }
  }
  return message;
}

export type PairingPromptStatus = {
  endpoints: string[];
  pairing: null | { code: string; expires_at: number; endpoints: string[] };
};

function stripVsock(address: string): string {
  return address.startsWith('vsock:') ? address.slice('vsock:'.length) : address;
}

function hostOf(address: string): string {
  const index = address.lastIndexOf(':');
  return index > 0 ? address.slice(0, index) : address;
}

// Builds the multi-line pairing prompt: purpose/code/expiry, numbered steps with
// runnable adb commands (pairing endpoints in order, deduplicated, each paired
// with the same-host connect endpoint), then unreachable/expired fallbacks.
// An expired window or missing pairing endpoints yields an empty prompt.
export function buildPairingPrompt(
  status: PairingPromptStatus,
  locale: Locale,
  nowSeconds: number = Math.floor(Date.now() / 1000),
): string {
  const pairing = status.pairing;
  if (!pairing || pairing.expires_at <= nowSeconds) return '';
  const connects = [...new Set((status.endpoints ?? []).map(stripVsock))];
  const pairs = [...new Set((pairing.endpoints ?? []).map(stripVsock))];
  if (!pairs.length) return '';
  const left = pairing.expires_at - nowSeconds;
  const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  const matched = pairs.map((address) =>
    connects.find((candidate) => hostOf(candidate) === hostOf(address)),
  );
  // Without a same-host match the first group falls back to the live connect
  // list; extra groups without a match are omitted from step 2.
  const primaryConnect = matched[0] ?? connects[0];
  const separator = locale === 'zh-CN' ? '、' : ', ';
  const lines = [translate('ai_header', locale, { code: pairing.code, time })];
  lines.push(
    pairs.length === 1
      ? translate('ai_pair', locale, { pair: pairs[0], code: pairing.code })
      : translate('ai_pair_next', locale, {
          pair: pairs[0],
          code: pairing.code,
          next: pairs.slice(1).join(separator),
        }),
  );
  if (primaryConnect === undefined) {
    lines.push(translate('ai_connect_none', locale));
  } else {
    const extras = pairs
      .slice(1)
      .flatMap((address, index) => {
        const connect = matched[index + 1];
        return connect === undefined
          ? []
          : [translate('ai_connect_for', locale, { pair: address, connect })];
      })
      .join(locale === 'zh-CN' ? '；' : '; ');
    lines.push(
      extras
        ? translate('ai_connect_alt', locale, { connect: primaryConnect, extras })
        : translate('ai_connect', locale, { connect: primaryConnect }),
    );
  }
  lines.push(
    translate('ai_verify', locale),
    translate('ai_unreachable', locale),
    translate('ai_expired', locale),
  );
  return lines.join('\n');
}
