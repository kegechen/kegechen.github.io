/* ==========================================================================
   iFlyTerm — Interactive Demo Stage, Architecture Switcher, QR Modal & i18n
   ========================================================================== */

(function () {
  'use strict';

  const REPO = 'kegechen/iflyterm';
  const CF_PREFIX = 'https://gh.ifly.qzz.io/';
  const VERSION_RE = /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

  let currentLang = 'zh';
  let latestVersion = 'v0.7.0';
  let currentQrMirror = 'cf';
  let currentInstallOs = 'win';
  let currentDemo = 'chat';
  let currentDemoOs = 'win';
  let currentArchMode = 'relay';
  let demoPaused = false;
  let demoTimers = [];

  try {
    const saved = localStorage.getItem('iflyterm_lang');
    if (saved === 'en' || saved === 'zh') currentLang = saved;
  } catch {}

  const I18N = {
    zh: {
      'meta.title': 'iFlyTerm：把桌面终端与 AI 对话，装进口袋',
      'nav.qr': '扫码装 App',
      'nav.download': '下载',
      'common.copy': '复制',
      'common.copied': '已复制',
      'hero.badge': '{version} · Windows / macOS / Linux + Android 多主机随行',
      'hero.title': '把桌面终端与 AI 对话，装进口袋。<span>离开工位，思路不断线。</span>',
      'hero.lede': '零入侵镜像本机终端，手机端原生接力 <code>agy</code>、<code>Claude Code</code>、<code>Codex</code> 与 <code>pi</code> 对话。内置<b>官方零信任 E2EE 公网中转</b>（免自建服务器、免 Tailscale），亦支持<b>自建中转</b>、<b>局域网直连</b>与可选<b>内置 Tailscale</b>，多台电脑毫秒热切。',
      'cta.dlAndroid': 'Android 客户端 {version}（扫码 · CF 加速）',
      'cta.dlWinCf': 'Windows 服务端 {version}（CF 加速）',
      'cta.dlAllGh': '全部平台包 / SHA256（GitHub Releases）',
      'cta.dlAllCf': '全部平台包 / SHA256（CF 加速）',
      'install.relay': '自建 Relay',
      'hero.meta': 'MIT 开源协议 · Windows / macOS / Linux 零依赖单文件 + 原生 Android · <a href="https://github.com/kegechen/iflyterm/releases/latest" target="_blank" rel="noopener noreferrer">官方签名与 SHA256SUMS 校验</a>',
      'demo.tabChat': 'AI 对话与发图',
      'demo.tabHosts': '多主机热切',
      'demo.tabTerm': '原生终端视图',
      'demo.pause': '暂停',
      'demo.resume': '继续',
      'demo.replay': '重播',
      'exp.eyebrow': '原生移动体验',
      'exp.title': '不只是把终端缩小，而是为手机重做交互。',
      'exp.sub': '桌面端保持你的原有工作流不动，手机端自动将 AI CLI 输出解析为可读、可点、可复制、可发图的原生体验。',
      'exp.c1Title': '多 CLI 对话流 · / 补全 · @ 短码引用',
      'exp.c1Desc': '原生支持 <code>agy</code>、<code>Claude Code</code>、<code>Codex</code>、<code>pi</code>：实时 <code>/</code> 斜杠与参数补全、4 位短码 <code>#xxxx</code> 跨会话 <code>@</code> 补全、<b>电脑端持久化草稿同步</b>，以及横滑/卡片/全屏宽表格。',
      'exp.c2Title': '直点预览 · 断点下载 · 独立语音提醒',
      'exp.c2Desc': '图片与代码/Markdown <b>单击直开应用内预览</b>并支持顶栏一键下载；支持 HTTP Range 断点续传与时间戳卡片，内置 <b>OpenPeon 按需语音包</b>（无需电脑 Hook），完成/需审核/下载完成即时播报。',
      'exp.c3Title': '跨平台多主机热切 + 右滑历史归档',
      'exp.c3Desc': '同时绑定多台 Windows、macOS、Linux 电脑，按主机严格隔离凭据与队列；精简首页顶栏呈现网络类型与信号状态，历史会话支持<b>右滑标记完成</b>并收拢到更多历史（不回填旧记录）。',
      'exp.c4Title': '顺滑 xterm.js 终端 + 任务脉冲监控',
      'exp.c4Desc': '优化移动端触控滑动与输入法弹起，对话与终端均配备<b>静止自动渐隐回底悬浮钮</b>；主会话与子 Agent/后台任务统一运行态并带脉冲监控面板，随时查 Context Token 与实时日志。',
      'relay.badge': '官方零信任 E2EE 中转 · 免自建 / 无需 VPN',
      'relay.title': '内置官方公网 E2EE 中转：一行命令跨网直连，中继节点零明文可见。',
      'relay.desc': '无需自己买 VPS 或部署中继——首次运行按提示 GitHub 点 Star 或输入邀请码，即可免费领取个人通行证（免费绑定 <b>3 台主机</b>，每周后台静默自动续期，支持手机端随时解绑释放名额）。中继仅为不可信哑管道，手机与电脑直建 <b>TLS 1.3 双向 SPKI 指纹钉扎 mTLS</b>，也完整保留 <code>--relay-url</code> 自建单文件 <code>iflyterm-relay</code> 能力。',
      'relay.cmdLabel': '电脑端一键开启官方公网 E2EE 配对（首次自动引导领证）',
      'relay.p1': '<b>开箱即用 · 3 台免费名额：</b>GitHub 点 Star 或邀请码领取个人通行证，第 2/3 台电脑手机扫码免浏览器秒批，支持手机主动解绑',
      'relay.p2': '<b>零明文泄露 · 双向钉扎：</b>公网中继仅转发密文帧，无法解密任何终端内容或文件，<code>devices revoke</code> 毫秒级吊销',
      'relay.p3': '<b>完整保留自建与多节点目录：</b>支持 <code>--relay-url</code> 指向自建 <code>iflyterm-relay</code>，官方节点经离线双根签名校验',
      'tr.eyebrow': '三种连接模式',
      'tr.title': '公网、Tailscale、局域网，每台主机独立选用。',
      'tr.sub': '无需改变电脑网络环境：家里电脑走零信任公网中转，公司内网机器走内置 Tailscale，同一 Wi-Fi 下直接局域网直连。',
      'tr.modeRelay': '零信任 E2EE 中转',
      'tr.modeTsnet': '内置 Tailscale (tsnet)',
      'tr.modeDirect': '局域网 / 反代直连',
      'sec.eyebrow': '安全与工程细节',
      'sec.title': '为长期日常使用打磨每一处边界。',
      'sec.sub': '把你的开发机暴露给手机不是小事——从密码学钉扎、文件下载防护到自升级强校验，每一层默认按 Fail-Closed 设计。',
      'sec.f1Title': '指纹钉扎与 MITM 变更告警',
      'sec.f1Desc': '配对时核对电脑 64 位 SPKI 公钥指纹并本地钉扎；若相同节点 ID 出现指纹变化立即弹出高危警告，阻断中间人冒充。',
      'sec.f2Title': '一行命令全自动安装与交互引导',
      'sec.f2Desc': 'Go 纯静态编译，覆盖 Win/macOS/Linux；一行命令通过 Cloudflare 加速下载并校验 SHA-256，交互选择中转 / Tailscale / 局域网直连，自动托管后台服务、放行私网防火墙并输出扫码二维码。',
      'sec.f3Title': '文件传输纵深防护',
      'sec.f3Desc': '下载接口拦截 <code>.ssh</code>、<code>.aws</code>、<code>.env</code>、密钥与符号链接逃逸，防 FIFO 阻塞与 TOCTOU；图片上传按魔数严控格式并自动定期清理。',
      'sec.f4Title': '全端三级加速自升级 + 强校验',
      'sec.f4Desc': '手机与电脑服务端均支持 Cloudflare 优先加速与自动降级；电脑服务端强制验证 <b>Ed25519 签名（<code>.sig</code>）</b>与 SHA-256 并支持下次启动自动切换，Android 端校验 SHA-256 与官方 APK 签名。',
      'sec.f5Title': '克制统一的深浅主题卡片',
      'sec.f5Desc': '浅色/深色/跟随系统一键切换，全应用零原生割裂弹窗，统一底部卡片交互；公网短时抖动原地静默重连不打扰。',
      'sec.f6Title': '全开源与自动化正式构建',
      'sec.f6Desc': '服务端、中继与 Android 源码全部 MIT 开源；GitHub Actions 自动跑三端 -race 单测、编 16KB 页对齐 .so 并签署正式 APK。',
      'cta.title': '离开工位，不中断每一次构建与对话。',
      'cta.desc': '完全开源，MIT 协议，扫码装上 App，一分钟连上你的主力开发机。',
      'cta.finalQr': '扫码下载 Android APK',
      'cta.finalRepo': 'GitHub 仓库',
      'friend.eyebrow': '友情链接 · 姊妹项目',
      'friend.desc': '一个协助码，让 AI Agent (MCP)、Web 端与 SSH 加密直达任意远端主机，支持低延迟远程协助与桌面调试。',
      'friend.cta': '前往了解 →',
      'footer.copy': 'iFlyTerm · MIT License · © 2026 kegechen',
      'footer.android': 'Android 扫码下载',
      'footer.e2ee': 'E2EE 协议设计',
      'footer.openRelay': '开放公网中转设计',
      'footer.multiHost': '跨平台多主机架构',
      'footer.rat': 'Remote Assist Tool',
      'footer.blog': '返回博客',
      'qr.title': '下载 iFlyTerm Android 客户端',
      'qr.sub': '手机相机或浏览器扫码即可直接下载官方签名 APK（Android 7.0+，支持应用内后续自动检查更新）',
      'qr.mirrorCf': 'Cloudflare 加速（推荐）',
      'qr.mirrorGh': 'GitHub 直连',
      'qr.scanHintCf': '当前线路：Cloudflare 加速（国内推荐）',
      'qr.scanHintGh': '当前线路：GitHub 直连',
      'qr.directDl': '直接下载 APK',
      'qr.allReleases': '全部平台 / SHA256'
    },
    en: {
      'meta.title': 'iFlyTerm: Carry Your Desktop Terminal & AI Chats in Your Pocket',
      'nav.qr': 'Get App',
      'nav.download': 'Download',
      'common.copy': 'Copy',
      'common.copied': 'Copied',
      'hero.badge': '{version} · Windows / macOS / Linux + Native Android Multi-Host',
      'hero.title': 'Carry your desktop terminal & AI chats.<span>Never lose momentum away from your desk.</span>',
      'hero.lede': 'Zero-intrusion terminal mirroring for <code>agy</code>, <code>Claude Code</code>, <code>Codex</code>, and <code>pi</code>. Ships with a built-in <b>Official Zero-Trust E2EE Public Relay</b> (no VPS or Tailscale needed), plus <b>Self-Host Relay</b>, <b>LAN Direct</b>, and optional <b>embedded Tailscale</b> with sub-50ms multi-host hot switching.',
      'cta.dlAndroid': 'Android App {version} (QR · Cloudflare)',
      'cta.dlWinCf': 'Windows Server {version} (Cloudflare)',
      'cta.dlAllGh': 'All Platforms / SHA256 (GitHub Releases)',
      'cta.dlAllCf': 'All Platforms / SHA256 (Cloudflare)',
      'install.relay': 'Self-Host Relay',
      'hero.meta': 'MIT Open Source · Zero-dependency Go binaries (Win/macOS/Linux) + Native Android · <a href="https://github.com/kegechen/iflyterm/releases/latest" target="_blank" rel="noopener noreferrer">Official Signed &amp; SHA256SUMS</a>',
      'demo.tabChat': 'AI Chat & Images',
      'demo.tabHosts': 'Multi-Host Swap',
      'demo.tabTerm': 'Raw Terminal',
      'demo.pause': 'Pause',
      'demo.resume': 'Resume',
      'demo.replay': 'Replay',
      'exp.eyebrow': 'Mobile-First Experience',
      'exp.title': 'Not a tiny shrunken terminal—rebuilt for your phone.',
      'exp.sub': 'Keep your desktop workflow untouched while iFlyTerm turns AI CLI sessions into readable, tappable, image-ready native conversations.',
      'exp.c1Title': 'Multi-CLI Chat · / Completion · @ Short Codes',
      'exp.c1Desc': 'Native support for <code>agy</code>, <code>Claude Code</code>, <code>Codex</code>, and <code>pi</code>: real-time <code>/</code> slash & arg completion, 4-char <code>#xxxx</code> cross-session <code>@</code> mentions, <b>PC-persisted per-session drafts</b>, and scrollable/card/fullscreen tables.',
      'exp.c2Title': 'One-Tap Preview · Resumable Downloads · Voice Alerts',
      'exp.c2Desc': 'Tap images, code, or Markdown once to preview in-app with one-tap top-bar download; HTTP Range resume & file cards, plus on-demand <b>OpenPeon standalone voice packs</b> (no PC hook needed) for Done / Review / Download cues.',
      'exp.c3Title': 'Multi-Host Hot Swap + Swipe History Archiving',
      'exp.c3Desc': 'Bind multiple Windows, macOS, and Linux machines with strict per-host isolation; streamlined home top bar with transport/signal indicator and <b>right-swipe archive</b> to keep your history list tidy without backfilling older chats.',
      'exp.c4Title': 'Smooth xterm.js + Subagent Pulse Monitor',
      'exp.c4Desc': 'Overhauled mobile terminal scrolling and IME settling, auto-fading scroll-to-bottom FAB in Chat & Terminal, unified running state across subagents/background tasks, and live Context Token & log telemetry.',
      'relay.badge': 'Official Zero-Trust E2EE Relay · No VPS/VPN',
      'relay.title': 'Built-in public E2EE relay: one command across any network, zero plaintext visibility.',
      'relay.desc': 'No VPS required—star the repo on GitHub or enter an invite code on first run to claim your personal Ed25519 passport (<b>3 hosts free</b>, weekly silent auto-renewal, one-tap mobile host unbind). The relay stays an untrusted dumb pipe while phone and PC negotiate <b>TLS 1.3 mutual SPKI-pinned mTLS</b>, and <code>--relay-url</code> self-hosting remains fully supported.',
      'relay.cmdLabel': 'Start official public E2EE pairing (auto-prompts first-time login)',
      'relay.p1': '<b>Zero-Config · 3 Free Hosts:</b> Claim via GitHub Star or invite code; approve 2nd/3rd PCs by scanning in-app QR and unbind old hosts anytime from mobile',
      'relay.p2': '<b>Zero Plaintext Exposure:</b> Public relay forwards only ciphertext frames and cannot inspect payloads; revoke phones in milliseconds via <code>devices revoke</code>',
      'relay.p3': '<b>Self-Hosting &amp; Dual-Root Directory:</b> Point <code>--relay-url</code> to your own <code>iflyterm-relay</code> anytime; official nodes are verified against offline dual roots',
      'tr.eyebrow': 'Three Transport Modes',
      'tr.title': 'Public Relay, Embedded Tailscale, or LAN—chosen per host.',
      'tr.sub': 'Match every machine to its network: zero-trust relay for home workstations, embedded tsnet for private tailnets, or direct LAN on local Wi-Fi.',
      'tr.modeRelay': 'Zero-Trust E2EE Relay',
      'tr.modeTsnet': 'Embedded Tailscale (tsnet)',
      'tr.modeDirect': 'LAN / Reverse Proxy',
      'sec.eyebrow': 'Security & Craft',
      'sec.title': 'Engineered fail-closed for daily developer machines.',
      'sec.sub': 'From cryptographic fingerprint pinning to file-transfer sandboxing and verified self-updates, every boundary is hardened by default.',
      'sec.f1Title': 'SPKI Pinning & MITM Change Alerts',
      'sec.f1Desc': 'Verify and pin the host 64-hex Ed25519 SPKI fingerprint on pairing; any unexpected fingerprint change on the same node triggers a high-severity warning.',
      'sec.f2Title': 'One-Line Auto Installer & Setup Wizard',
      'sec.f2Desc': 'Static Go binaries for Windows, macOS, and Linux: one command downloads via Cloudflare with SHA-256 verification, registers background daemons & private-only firewall rules, and prints a pairing QR for Relay, Tailscale, or LAN Direct.',
      'sec.f3Title': 'Hardened File & Image Transfers',
      'sec.f3Desc': 'Downloads block <code>.ssh</code>, <code>.aws</code>, <code>.env</code>, symlink escapes, FIFOs, and TOCTOU; image uploads enforce raster magic bytes and automatic retention pruning.',
      'sec.f4Title': 'Verified Full-Stack Self-Updates',
      'sec.f4Desc': 'Both Android and desktop servers use Cloudflare-first 3-tier mirrors: desktop daemons enforce Fail-Closed <b>Ed25519 (<code>.sig</code>)</b> + SHA-256 verification and stage updates silently, while Android verifies SHA-256 and official APK signing.',
      'sec.f5Title': 'Unified DayNight Sheet UI',
      'sec.f5Desc': 'System, Light, and Dark themes with zero jarring native AlertDialogs; brief network blips reconnect quietly in place without intrusive popups.',
      'sec.f6Title': '100% Open Source & Signed CI',
      'sec.f6Desc': 'Server, relay, and Android app under MIT; GitHub Actions runs 3-OS -race tests, builds 16KB-aligned libtsnetbridge.so, and signs every official APK.',
      'cta.title': 'Step away from your desk. Stay in flow.',
      'cta.desc': '100% open source under MIT. Scan to install the Android app and pair your workstation in a minute.',
      'cta.finalQr': 'Scan to Download Android APK',
      'cta.finalRepo': 'GitHub Repo',
      'friend.eyebrow': 'Sister Project · Friend Link',
      'friend.desc': 'One assist code to connect AI Agents (MCP), online Web console, and SSH to any remote machine with low-latency desktop debugging.',
      'friend.cta': 'Explore →',
      'footer.copy': 'iFlyTerm · MIT License · © 2026 kegechen',
      'footer.android': 'Android APK (QR)',
      'footer.e2ee': 'E2EE Design Spec',
      'footer.openRelay': 'Public Relay Spec',
      'footer.multiHost': 'Cross-Platform Spec',
      'footer.rat': 'Remote Assist Tool',
      'footer.blog': 'Back to Blog',
      'qr.title': 'Download iFlyTerm for Android',
      'qr.sub': 'Scan with your phone camera to download the official signed APK (Android 7.0+, with built-in auto-updates).',
      'qr.mirrorCf': 'Cloudflare Mirror (Fast)',
      'qr.mirrorGh': 'GitHub Direct',
      'qr.scanHintCf': 'Mirror: Cloudflare Accelerated',
      'qr.scanHintGh': 'Mirror: GitHub Direct',
      'qr.directDl': 'Download APK',
      'qr.allReleases': 'All Releases / SHA256'
    }
  };

  function formatCopy(str) {
    return str.replaceAll('{version}', latestVersion);
  }

  function getApkUrl(mirror) {
    const file = `iFlyTerm-${latestVersion}-arm64-release.apk`;
    const raw = `https://github.com/${REPO}/releases/download/${latestVersion}/${file}`;
    return mirror === 'github' ? raw : CF_PREFIX + raw;
  }

  function getWinServerUrl(mirror) {
    const file = `iFlyTerm-server-${latestVersion}-windows-amd64.zip`;
    const raw = `https://github.com/${REPO}/releases/download/${latestVersion}/${file}`;
    return mirror === 'github' ? raw : CF_PREFIX + raw;
  }

  function updateVersionBoundElements() {
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] && dict[k].includes('{version}')) {
        el.textContent = formatCopy(dict[k]);
      }
    });
    const winBtn = document.getElementById('btnServerCf');
    if (winBtn) winBtn.href = getWinServerUrl('cf');
    const footerApk = document.getElementById('footerAndroidLink');
    if (footerApk) footerApk.href = getApkUrl('cf');
    const modal = document.getElementById('androidQrModal');
    if (modal && !modal.hidden) updateAndroidQrModal();
  }

  async function fetchLatestRelease() {
    const CACHE_KEY = 'iflyterm_latest_release';
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (cached && typeof cached.tag === 'string' && VERSION_RE.test(cached.tag) && Date.now() - cached.ts < 600000) {
        if (cached.tag !== latestVersion) {
          latestVersion = cached.tag;
          updateVersionBoundElements();
        }
        return;
      }
    } catch {}
    const endpoints = [
      `${CF_PREFIX}https://api.github.com/repos/${REPO}/releases/latest`,
      `https://api.github.com/repos/${REPO}/releases/latest`
    ];
    for (const url of endpoints) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      try {
        const res = await fetch(url, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: ctrl.signal
        });
        if (!res.ok) continue;
        const data = await res.json();
        if (typeof data.tag_name === 'string' && VERSION_RE.test(data.tag_name)) {
          latestVersion = data.tag_name;
          try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ tag: latestVersion, ts: Date.now() })); } catch {}
          updateVersionBoundElements();
          return;
        }
      } catch {} finally {
        clearTimeout(timer);
      }
    }
  }

  // --- Install Command Capsule ---
  const INSTALL_CMDS = {
    win: 'irm https://gh.ifly.qzz.io/iflyterm/main/server/scripts/get.ps1 | iex',
    unix: 'curl -fsSL https://gh.ifly.qzz.io/iflyterm/main/server/scripts/install.sh | bash',
    relay: 'sudo bash server/deploy/relay/install-relay.sh --public-host relay.example.com --tls-cert /etc/iflyterm-relay/certs/fullchain.pem --tls-key /etc/iflyterm-relay/certs/privkey.pem --admin-listen 127.0.0.1:18446'
  };

  const copyTimers = new WeakMap();
  function resetCopyBtnState(btn) {
    const prev = copyTimers.get(btn);
    if (prev) {
      clearTimeout(prev);
      copyTimers.delete(btn);
    }
    btn.classList.remove('copied');
    btn.textContent = I18N[currentLang]['common.copy'];
  }

  function resetAllCopyButtons() {
    document.querySelectorAll('[data-copy-target]').forEach(resetCopyBtnState);
  }

  function updateInstallCmd(os) {
    currentInstallOs = os;
    const codeEl = document.getElementById('installCmd');
    if (codeEl) codeEl.textContent = INSTALL_CMDS[os] || INSTALL_CMDS.win;
    document.querySelectorAll('[data-install-os]').forEach((b) => {
      const active = b.getAttribute('data-install-os') === os;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const copyBtn = document.querySelector('[data-copy-target="installCmd"]');
    if (copyBtn) resetCopyBtnState(copyBtn);
  }

  // --- Copy Buttons ---
  async function writeClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      if (!document.execCommand('copy')) throw new Error('copy failed');
    } finally {
      document.body.removeChild(ta);
    }
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const target = document.getElementById(btn.getAttribute('data-copy-target'));
        if (!target) return;
        try {
          await writeClipboard(target.textContent.trim());
          const prev = copyTimers.get(btn);
          if (prev) clearTimeout(prev);
          btn.classList.add('copied');
          btn.textContent = I18N[currentLang]['common.copied'];
          copyTimers.set(btn, setTimeout(() => resetCopyBtnState(btn), 1500));
        } catch {}
      });
    });
  }

  // --- Interactive Live Dual-Pane Demo ---
  const OS_META = {
    win: { host: 'WIN11-WORK · ConPTY', prompt: 'PS D:\\src\\app>', hostPill: '● Win-Work' },
    mac: { host: 'MacBook-M3 · POSIX PTY', prompt: 'mike@macbook ~/app %', hostPill: '● MacBook-M3' },
    linux: { host: 'ubuntu-arm64 · POSIX PTY', prompt: 'dev@arm64:~/app$', hostPill: '● Linux-Arm64' }
  };

  function buildDemoSteps(mode, os, lang) {
    const m = OS_META[os] || OS_META.win;
    const zh = lang === 'zh';
    if (mode === 'chat') {
      return {
        state: zh ? '执行中 · 3 个工具' : 'Running · 3 tools',
        rightHost: 'E2EE · Connected',
        steps: [
          { side: 'left', delay: 200, html: `<span class="t-muted">${m.prompt}</span> <span class="t-strong">claude</span>` },
          { side: 'left', delay: 550, html: `<span class="t-green">✓</span> <span class="t-muted">iflyterm mirrored session · PID 14956 · E2EE tunnel ready</span>` },
          { side: 'right', delay: 900, html: `<div class="m-user"><div class="m-thumb-chip">🖼️ table_bug.png · 284 KB</div>${zh ? '这个 6 列表格在手机上被挤扁了，帮我改成横向滚动 + 卡片视图' : 'This 6-column table is squished on mobile—add horizontal scroll + card mode'}</div>` },
          { side: 'left', delay: 1350, html: `<div class="t-box t-box-accent"><span class="t-accent">POST /api/agy/upload</span> → img_20261226_a8f2.png (EXIF OK)<br><span class="t-muted">Injected image path into active PTY via bracketed paste</span></div>` },
          { side: 'right', delay: 1850, html: `<div class="m-tool"><span>⚡ <b>${zh ? '调用了 3 个工具' : '3 tool calls'}</b> · read_file / edit_file / compile</span><span>▸</span></div>` },
          { side: 'right', delay: 2450, html: `<div class="m-ai">${zh ? '已改为原生横滑表格，点击右上角可一键切卡片视图：' : 'Switched to native scrollable table with one-tap card view:'}<div class="m-table-wrap"><div class="m-table-head"><span>${zh ? '表格 · 4列×2行 · 可横滑' : 'Table · 4×2 · Scrollable'}</span><span>${zh ? '卡片视图 · 全屏' : 'Card · Fullscreen'}</span></div><div class="m-table-scroll"><table class="m-table"><thead><tr><th>Platform</th><th>PTY</th><th>Transport</th><th>Status</th></tr></thead><tbody><tr><td>Windows</td><td>ConPTY</td><td>E2EE / TS</td><td>✓ Ready</td></tr><tr><td>macOS / Linux</td><td>POSIX</td><td>E2EE / TS</td><td>✓ Ready</td></tr></tbody></table></div></div></div>` }
        ]
      };
    }
    if (mode === 'hosts') {
      return {
        state: zh ? '热切 <50ms' : 'Hot Swap <50ms',
        rightHost: '3 Hosts · Isolated',
        steps: [
          { side: 'left', delay: 200, html: `<span class="t-muted">${m.prompt}</span> <span class="t-strong">iflyterm list</span>` },
          { side: 'left', delay: 650, html: `<div class="t-box"><span class="t-strong">[1]</span> claude — feature/v0.6.0 <span class="t-green">● running</span><br><span class="t-strong">[2]</span> pwsh — winbuild release <span class="t-muted">○ idle</span></div>` },
          { side: 'right', delay: 1050, html: `<div class="m-host-row active"><div><b>Win-Work</b><div class="m-host-meta">Windows · E2EE Relay · Ed25519 ✓</div></div><span class="t-green">●</span></div>` },
          { side: 'right', delay: 1550, html: `<div class="m-host-row"><div><b>MacBook-M3</b><div class="m-host-meta">macOS · tsnet 100.x · &lt;50ms swap</div></div><span class="t-muted">${zh ? '切入' : 'Switch'}</span></div>` },
          { side: 'right', delay: 2050, html: `<div class="m-host-row"><div><b>Linux-Arm64</b><div class="m-host-meta">Linux · LAN Direct · bash</div></div><span class="t-muted">${zh ? '切入' : 'Switch'}</span></div>` },
          { side: 'left', delay: 2550, html: `<span class="t-accent">→</span> <span class="t-muted">${zh ? '切换主机时自动取消旧 epoch 请求、隔离 Cookie 与下载队列' : 'Epoch guard cancels stale requests and isolates cookies & downloads'}</span>` }
        ]
      };
    }
    return {
      state: zh ? '原始终端 · PTY' : 'Raw PTY Live',
      rightHost: 'xterm.js WebView',
      steps: [
        { side: 'left', delay: 200, html: `<span class="t-muted">${m.prompt}</span> <span class="t-strong">go test -race ./...</span>` },
        { side: 'left', delay: 750, html: `<span class="t-green">ok</span>  iflyterm/server    4.82s<br><span class="t-green">ok</span>  iflyterm-relay     1.94s<br><span class="t-green">ok</span>  internal/relayproto 0.71s` },
        { side: 'right', delay: 1150, html: `<div class="m-xterm">$ go test -race ./...<br><span style="color:#3fb950">PASS</span> all 3 packages · 0 data races<br>$ iflyterm pair --relay --wait<br><span style="color:#58a6ff">E2EE fingerprint: 2e88fe82…a15a</span></div>` },
        { side: 'right', delay: 1750, html: `<div class="m-keybar"><span class="m-key">Ctrl+C</span><span class="m-key">Esc</span><span class="m-key">Alt+M</span><span class="m-key">Tab</span><span class="m-key">↑</span><span class="m-key">↓</span></div>` },
        { side: 'right', delay: 2250, html: `<div class="m-tool"><span>⬇ <b>iFlyTerm-v0.6.0.apk</b> · Signed APK + SHA-256 ✓</span><span class="t-accent">${zh ? '安装' : 'Install'}</span></div>` }
      ]
    };
  }

  function clearDemoTimers() {
    demoTimers.forEach((id) => clearTimeout(id));
    demoTimers = [];
  }

  function runDemo(mode) {
    currentDemo = mode;
    clearDemoTimers();
    const left = document.getElementById('demoLeft');
    const right = document.getElementById('demoRight');
    const leftHost = document.getElementById('demoLeftHost');
    const rightHost = document.getElementById('demoRightHost');
    const hostPill = document.getElementById('phoneHostPill');
    const statePill = document.getElementById('phoneStatePill');
    const card = document.getElementById('stageCard');
    if (!left || !right) return;

    const meta = OS_META[currentDemoOs] || OS_META.win;
    const plan = buildDemoSteps(mode, currentDemoOs, currentLang);
    if (card) card.dataset.os = currentDemoOs;
    if (leftHost) leftHost.textContent = meta.host;
    if (rightHost) rightHost.textContent = plan.rightHost;
    if (hostPill) hostPill.textContent = meta.hostPill;
    if (statePill) statePill.textContent = plan.state;

    document.querySelectorAll('[data-demo]').forEach((b) => {
      const active = b.getAttribute('data-demo') === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-demo-os]').forEach((b) => {
      const active = b.getAttribute('data-demo-os') === currentDemoOs;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    left.innerHTML = '';
    right.innerHTML = '';
    const appendStep = (step) => {
      const el = document.createElement('div');
      el.className = step.side === 'left' ? 't-line' : 'm-item';
      el.innerHTML = step.html;
      (step.side === 'left' ? left : right).appendChild(el);
    };
    if (demoPaused) {
      // Preserve a complete localized snapshot when paused instead of clearing the stage.
      plan.steps.forEach(appendStep);
      return;
    }
    plan.steps.forEach((step) => {
      const t = setTimeout(() => {
        if (demoPaused) return;
        appendStep(step);
      }, step.delay);
      demoTimers.push(t);
    });
  }

  // --- Transport Architecture Interactive Switcher ---
  const ARCH_DATA = {
    relay: {
      status: 'TLS 1.3 Ed25519 mTLS · E2EE',
      midOpacity: '1',
      directOpacity: '1',
      midKicker: 'RELAY · WSS :443 / :18445',
      midTitle: 'Official / Self-Host Relay',
      midSub: 'Ed25519 Passport · Stealth 404',
      midLabel: 'WSS Ciphertext Relay · Zero Plaintext Access',
      directLabel: 'Inner E2EE: TLS 1.3 mTLS + yamux',
      leftSub: 'HostStore · Ed25519 Pinning',
      zh: '<b>推荐公网模式（免自建 / 无需 VPN）：</b>内置官方零信任公网中转（GitHub 点 Star 或邀请码免费绑定 3 台主机，每周静默续期），也完整支持自建 <code>iflyterm-relay</code>；双方在不可信中继之上直接协商 <b>TLS 1.3 双向 Ed25519 SPKI 指纹钉扎 mTLS</b> + yamux，中继节点零明文可见。',
      en: '<b>Recommended over Public Internet (No VPS/VPN):</b> Uses the built-in official zero-trust relay (3 hosts free via GitHub Star or invite code, weekly silent auto-renew) or your own <code>iflyterm-relay</code>—phone and PC negotiate end-to-end <b>TLS 1.3 mutual Ed25519 SPKI-pinned mTLS</b> over yamux with zero plaintext visibility.'
    },
    tsnet: {
      status: 'Embedded tsnet · <50ms Hot Swap',
      midOpacity: '0.45',
      directOpacity: '1',
      midKicker: 'TAILSCALE · DERP / COORD',
      midTitle: 'WireGuard NAT Traversal',
      midSub: 'Direct Peer-to-Peer Mesh',
      midLabel: 'Signaling & DERP Fallback When Needed',
      directLabel: 'Embedded libtsnetbridge.so · WireGuard Direct',
      leftSub: 'tsnet.Server Reused Across Hosts',
      zh: '<b>内置 Tailscale 引擎（无需系统 VPN）：</b>安装向导自动检测 Tailscale 并输出 <code>iflyterm pair</code> 终端扫码二维码；手机端通过 16KB 页对齐的 <code>libtsnetbridge.so</code> 内置 Tailscale，多主机复用健康态 <code>tsnet.Server</code> 实现 <b>&lt;50ms 热切换</b>。',
      en: '<b>Embedded Tailscale (No System VPN App):</b> The setup wizard auto-detects Tailscale and prints a terminal QR via <code>iflyterm pair</code>; Android runs <code>tsnet</code> inside 16KB-aligned <code>libtsnetbridge.so</code> for <b>&lt;50ms multi-host hot switching</b>.'
    },
    direct: {
      status: 'Direct LAN / HTTPS Proxy',
      midOpacity: '0.16',
      directOpacity: '1',
      midKicker: 'NO RELAY REQUIRED',
      midTitle: 'Zero External Hop',
      midSub: 'Stays Inside Private Network',
      midLabel: 'Bypassed in Direct Mode',
      directLabel: 'Direct LAN (192.168.x.x) or Self-Hosted HTTPS',
      leftSub: 'Cleartext Public HTTP Blocked',
      zh: '<b>局域网 / 反代直连：</b>安装向导自动选定私网 IP、开启 <code>--allow-lan</code>（仅放行 RFC1918 私网 IPv4）与私网防火墙，并由 <code>iflyterm pair --direct</code> 输出扫码二维码，零中间跳延迟；公网明文 HTTP 在客户端强制拦截。',
      en: '<b>Direct LAN / HTTPS Proxy:</b> The setup wizard detects your LAN IP, enables opt-in <code>--allow-lan</code> (RFC1918 IPv4 only) + private firewall rules, and prints a QR via <code>iflyterm pair --direct</code> with zero extra hops; public cleartext HTTP is strictly blocked.'
    }
  };

  function updateArchMode(mode) {
    currentArchMode = mode;
    const d = ARCH_DATA[mode] || ARCH_DATA.relay;
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const setOp = (id, v) => { const el = document.getElementById(id); if (el) el.style.opacity = v; };

    setText('archStatus', d.status);
    setText('svgMidKicker', d.midKicker);
    setText('svgMidTitle', d.midTitle);
    setText('svgMidSub', d.midSub);
    setText('svgMidLabel', d.midLabel);
    setText('svgDirectLabel', d.directLabel);
    setText('svgLeftSub', d.leftSub);
    setOp('svgMidNode', d.midOpacity);
    setOp('svgMidPaths', d.midOpacity);
    setOp('svgMidBadge', d.midOpacity);
    setOp('svgDirectGroup', d.directOpacity);
    setOp('svgDirectBadge', d.directOpacity);

    const cap = document.getElementById('archCaption');
    if (cap) cap.innerHTML = d[currentLang];

    document.querySelectorAll('[data-arch]').forEach((b) => {
      const active = b.getAttribute('data-arch') === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  // --- Android QR Download Modal ---
  let lastQrTriggerEl = null;

  function setBackgroundInert(on) {
    document.querySelectorAll('body > nav, body > main, body > footer').forEach((el) => {
      if ('inert' in el) el.inert = on;
      if (on) el.setAttribute('aria-hidden', 'true');
      else el.removeAttribute('aria-hidden');
    });
  }

  function updateAndroidQrModal() {
    const badge = document.getElementById('qrVersionBadge');
    const svgWrap = document.getElementById('qrSvgWrap');
    const urlEl = document.getElementById('qrUrlText');
    const dlBtn = document.getElementById('qrDownloadBtn');
    const hintEl = document.getElementById('qrScanHint');
    if (!svgWrap || !urlEl) return;

    const apkUrl = getApkUrl(currentQrMirror);
    if (badge) badge.textContent = `${latestVersion} · arm64-v8a`;
    urlEl.textContent = apkUrl;
    if (dlBtn) {
      dlBtn.href = apkUrl;
      dlBtn.classList.toggle('btn-cf', currentQrMirror === 'cf');
      dlBtn.classList.toggle('btn-primary', currentQrMirror !== 'cf');
    }
    if (hintEl) {
      hintEl.textContent = I18N[currentLang][currentQrMirror === 'cf' ? 'qr.scanHintCf' : 'qr.scanHintGh'];
    }
    document.querySelectorAll('[data-qr-src]').forEach((tab) => {
      const active = tab.getAttribute('data-qr-src') === currentQrMirror;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const qrCopyBtn = document.getElementById('qrCopyBtn');
    if (qrCopyBtn) resetCopyBtnState(qrCopyBtn);

    if (window.RatQR && typeof window.RatQR.toSvg === 'function') {
      try {
        svgWrap.innerHTML = window.RatQR.toSvg(apkUrl, 3);
      } catch {
        svgWrap.textContent = apkUrl;
      }
    }
  }

  function openAndroidQrModal(preferredMirror, triggerEl) {
    const modal = document.getElementById('androidQrModal');
    if (!modal) return;
    if (preferredMirror === 'cf' || preferredMirror === 'github') currentQrMirror = preferredMirror;
    lastQrTriggerEl = triggerEl || document.activeElement;
    updateAndroidQrModal();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    setBackgroundInert(true);
    const closeBtn = document.getElementById('qrCloseBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeAndroidQrModal() {
    const modal = document.getElementById('androidQrModal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    setBackgroundInert(false);
    if (lastQrTriggerEl && typeof lastQrTriggerEl.focus === 'function') lastQrTriggerEl.focus();
    lastQrTriggerEl = null;
  }

  // --- Theme & Language ---
  const THEME_ORDER = ['system', 'light', 'dark'];
  function updateThemeTooltip() {
    const btn = document.getElementById('themeToggle');
    if (!btn || !window.getThemeMode) return;
    const mode = window.getThemeMode();
    const labels = currentLang === 'zh'
      ? { system: '主题：跟随系统', light: '主题：浅色', dark: '主题：深色' }
      : { system: 'Theme: System', light: 'Theme: Light', dark: 'Theme: Dark' };
    btn.title = labels[mode];
    btn.dataset.mode = mode;
  }

  function applyI18n(lang) {
    currentLang = lang;
    try { localStorage.setItem('iflyterm_lang', lang); } catch {}
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict['meta.title'];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = formatCopy(dict[k]);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (dict[k] !== undefined) el.innerHTML = formatCopy(dict[k]);
    });
    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    resetAllCopyButtons();
    updateThemeTooltip();
    updatePauseBtn();
    updateArchMode(currentArchMode);
    updateAndroidQrModal();
    runDemo(currentDemo);
  }

  // --- Wire Events ---
  document.getElementById('themeToggle').addEventListener('click', () => {
    const cur = window.getThemeMode ? window.getThemeMode() : 'system';
    const next = THEME_ORDER[(THEME_ORDER.indexOf(cur) + 1) % THEME_ORDER.length];
    if (window.setThemeMode) window.setThemeMode(next);
    updateThemeTooltip();
  });

  document.getElementById('langToggle').addEventListener('click', () => {
    applyI18n(currentLang === 'zh' ? 'en' : 'zh');
  });

  document.querySelectorAll('[data-install-os]').forEach((b) => {
    b.addEventListener('click', () => updateInstallCmd(b.getAttribute('data-install-os')));
  });

  document.querySelectorAll('[data-demo]').forEach((b) => {
    b.addEventListener('click', () => {
      demoPaused = false;
      updatePauseBtn();
      runDemo(b.getAttribute('data-demo'));
    });
  });

  document.querySelectorAll('[data-demo-os]').forEach((b) => {
    b.addEventListener('click', () => {
      currentDemoOs = b.getAttribute('data-demo-os');
      demoPaused = false;
      updatePauseBtn();
      runDemo(currentDemo);
    });
  });

  function updatePauseBtn() {
    const btn = document.getElementById('toggleDemo');
    if (!btn) return;
    btn.classList.toggle('playing', !demoPaused);
    const span = btn.querySelector('span');
    if (span) span.textContent = I18N[currentLang][demoPaused ? 'demo.resume' : 'demo.pause'];
  }

  document.getElementById('toggleDemo').addEventListener('click', () => {
    demoPaused = !demoPaused;
    if (demoPaused) clearDemoTimers();
    updatePauseBtn();
    if (!demoPaused) runDemo(currentDemo);
  });

  document.getElementById('replayDemo').addEventListener('click', () => {
    demoPaused = false;
    updatePauseBtn();
    runDemo(currentDemo);
  });

  document.querySelectorAll('[data-arch]').forEach((b) => {
    b.addEventListener('click', () => updateArchMode(b.getAttribute('data-arch')));
  });

  document.querySelectorAll('[data-open-android-qr]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openAndroidQrModal(el.getAttribute('data-open-android-qr') || 'cf', el);
    });
  });

  document.querySelectorAll('[data-close-qr]').forEach((el) => {
    el.addEventListener('click', closeAndroidQrModal);
  });

  document.querySelectorAll('[data-qr-src]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const src = tab.getAttribute('data-qr-src');
      if (src === 'cf' || src === 'github') {
        currentQrMirror = src;
        updateAndroidQrModal();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('androidQrModal');
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') {
      closeAndroidQrModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = Array.from(
        modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Navbar scroll shadow & Scroll Reveal
  const nav = document.getElementById('nav');
  const onScroll = () => { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }

  initCopyButtons();
  updateInstallCmd('win');
  applyI18n(currentLang);
  fetchLatestRelease();
})();
