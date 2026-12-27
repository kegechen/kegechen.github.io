/* ==========================================================================
   Remote Assist Tool — Interactive Behavior, Theme Toggle & ZH/EN i18n
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    zh: {
      'meta.title': 'Remote Assist Tool：一个协助码，AI Agent 与 SSH 直达任意远端',
      'nav.web': 'Web 端',
      'nav.download': '下载',
      'common.copy': '复制',
      'common.copied': '已复制',
      'hero.title': '一个协助码，直达任意远端。<span>AI Agent 与 SSH 都能用。</span>',
      'hero.lede': '无需公网 IP，无需配置 OpenSSH。远端运行 <code>remote</code> 拿到协助码，本地的 AI Agent 或 SSH 就能通过分层加密隧道直接排查日志、执行命令、传输文件与按需操控桌面。',
      'install.cf': 'Cloudflare 加速',
      'hero.meta': '开源 MIT 协议 · Linux / macOS / Windows / Android / 在线 Web · <a href="https://github.com/kegechen/remote-assist-tool/releases/latest" target="_blank" rel="noopener noreferrer">含 SHA256 校验</a>',
      'demo.tabMcp': 'MCP 调试',
      'demo.tabSsh': 'SSH 隧道',
      'demo.tabLan': 'LAN 直连',
      'demo.pause': '暂停',
      'demo.resume': '继续',
      'demo.replay': '重播',
      'ch.eyebrow': '多端形态',
      'ch.title': 'CLI、SSH、在线 Web 到 Android，按场景随手选用。',
      'ch.sub': '同一套加密协助协议覆盖桌面命令行、零安装浏览器与 Android 手机端：无需公网 IP，无需折腾防火墙或额外服务端。',
      'ch.c1Title': '标准 MCP 工具通道',
      'ch.c1Desc': '运行 <code>remote help --mcp-stdio</code> 即成标准 stdio MCP Server，向 Claude Code、Codex、豆包等暴露 21 个远程工具：执行命令、翻日志、正则检索、分块传输与按需看屏操控。',
      'ch.c2Title': '经典 SSH 隧道',
      'ch.c2Desc': '习惯自己进终端？同一条加密隧道直接把远端 SSH 端口映射到本机回环地址，直接 <code>ssh user@127.0.0.1 -p 2222</code> 登入。',
      'ch.c3Title': '浏览器在线 Web（控制 + 共享）',
      'ch.c3Desc': 'Go WASM 纯浏览器运行，双端零安装：打开 <code>web.ifly.qzz.io</code> 输入协助码即可远程操控终端、文件与桌面；被协助方打开 <code>/share</code> 无需装任何软件即可共享屏幕、摄像头或目录（支持 WebRTC 局域网直连）。',
      'ch.c3Action': '打开 Web 控制端',
      'ch.c3Share': '浏览器零安装共享',
      'ch.c4Title': 'Android 手机共享端',
      'ch.c4Desc': '原生零依赖 APK（<code>arm64-v8a</code>），一键生成协助码。支持硬件 H.265/H.264 低延迟投屏、无障碍远程触控、外部存储文件访问，以及 Android 11+ 免电脑无线 ADB 自连提权（<code>uid=2000</code> PTY / <code>logcat</code> / <code>dumpsys</code>）。',
      'ch.c4Download': '扫码下载 APK（CF 加速）',
      'ch.c4Repo': 'Android 仓库',
      'desk.badge': '可选能力 · 默认关闭',
      'desk.title': '按需开启 <code>--enable-desktop</code>：让 AI 看屏操作 GUI，也支持低延迟远程桌面。',
      'desk.desc': '默认完全关闭屏幕与键鼠权限；仅在被协助端显式加参数启动时开放 <code>screen_capture</code>、<code>list_windows</code>、<code>focus_window</code> 与 <code>input</code>（支持局部截屏与中文剪贴板输入）。WebUI 桌面流优先走 QUIC DATAGRAM（整帧 AEAD + 自适应 FEC/ABR），每次会话首次看屏与首次操控都会在远端终端醒目提示，随时 <code>Ctrl+C</code> 切断。',
      'desk.cmdLabel': '被协助端显式开启',
      'desk.p1': '<b>AI 看屏排障：</b>看报错弹窗、定位窗口并注入点击与输入',
      'desk.p2': '<b>QUIC 低延迟流：</b>协议 v3 数据报 + RS(32+8) 自适应 FEC，P2P 直连优先',
      'desk.p3': '<b>知情可控：</b>默认关闭不越权，首次看屏/键鼠操作终端实时告警',
      'how.eyebrow': '连接路径',
      'how.title': '三种连法，按网络自动选最好的。',
      'how.sub': '公网自动选签名节点并尝试 STUN 打洞直连，失败无缝回落中转；局域网用 <code>--standalone</code>，流量不离内网。',
      'how.modeP2p': 'P2P NAT 穿透',
      'how.modeRelay': '公网 / 自建 Relay',
      'how.modeLan': 'LAN --standalone',
      'feat.eyebrow': '细节打磨',
      'feat.title': '小巧、克制、不打扰。',
      'feat.sub': '为临时排障和日常运维做减法：用完即走，不留后台常驻，不污染系统环境。',
      'feat.f1Title': '协助码自动过期',
      'feat.f1Desc': '54 字符去混淆随机生成，默认 30 分钟过期；Relay 支持 <code>--code-max-age 24h</code> 绝对寿命上限，防止泄露码长期有效。',
      'feat.f2Title': '签名节点目录与指纹钉扎',
      'feat.f2Desc': '自动模式用内置根公钥验签官方节点列表，不匹配证书直接跳过；自建模式支持首次信任钉扎（TOFU）或正式 CA 校验。',
      'feat.f3Title': '512 KiB 断点续传',
      'feat.f3Desc': '文件上传与下载自动分块、重试并支持断点续传，跨网拉取几十 MB 的日志包或崩溃 dump 同样稳定。',
      'feat.f4Title': 'SHA256 校验与原地更新',
      'feat.f4Desc': '一键安装脚本自动核对 <code>SHA256SUMS</code>，已安装时对比 <code>--version</code>，一致跳过、过期原地升级。',
      'feat.f5Title': 'Relay 服务端加固',
      'feat.f5Desc': '内置全局与每 IP 连接限流、读写超时防 Slowloris、单消息大小上限与完整审计日志，可直接部署到公网。',
      'feat.f6Title': '全平台零依赖单文件',
      'feat.f6Desc': 'Go 编译，无运行时依赖。提供 Linux、macOS、Windows 的 amd64 与 arm64 预编译二进制，开箱即用。',
      'cta.title': '把协助码发给 AI，剩下的交给它。',
      'cta.desc': '完全开源，MIT 协议，单文件开箱即用。',
      'cta.dlGh': '下载 {version}（GitHub）',
      'cta.dlCf': '下载 {version}（Cloudflare 加速）',
      'cta.dlAndroid': 'Android 客户端 {androidVersion}（扫码 · CF 加速）',
      'cta.webShare': '浏览器零安装共享（Web /share）',
      'cta.mcpDocGh': '查看 MCP_SETUP.md（GitHub）',
      'cta.mcpDocCf': '查看 MCP_SETUP.md（Cloudflare 加速）',
      'qr.title': '下载 Android 客户端',
      'qr.sub': '手机相机或微信扫码即可直接下载 APK（Android 8.0+，无需配置）',
      'qr.mirrorCf': 'Cloudflare 加速（推荐）',
      'qr.mirrorGh': 'GitHub 直连',
      'qr.scanHintCf': '当前线路：Cloudflare 加速（国内推荐）',
      'qr.scanHintGh': '当前线路：GitHub 直连',
      'qr.fallback': '二维码生成失败，请点击下方按钮直接下载 APK。',
      'qr.directDl': '直接下载 APK',
      'qr.allReleases': '全部版本 / SHA256',
      'footer.copy': 'Remote Assist Tool · MIT License · © 2026 kegechen',
      'footer.web': '在线 Web 端',
      'footer.webShare': 'Web 共享端',
      'footer.android': 'Android 下载',
      'footer.androidGh': 'Android GitHub',
      'footer.docs': '中文文档',
      'footer.mcpCf': 'MCP_SETUP.md (加速)',
      'footer.deploy': '部署指南',
      'footer.iflyterm': 'iFlyTerm',
      'footer.blog': '返回博客',
      'friend.eyebrow': '友情链接 · 姊妹项目',
      'friend.desc': '把桌面终端与 AI 对话装进口袋：Windows / macOS / Linux 零依赖服务端 + 原生 Android 客户端，E2EE 加密随时接力。',
      'friend.cta': '前往了解 →'
    },
    en: {
      'meta.title': 'Remote Assist Tool: One Assist Code for AI Agents & SSH',
      'nav.web': 'Web',
      'nav.download': 'Download',
      'common.copy': 'Copy',
      'common.copied': 'Copied',
      'hero.title': 'One assist code, any remote host.<span>For both AI agents and SSH.</span>',
      'hero.lede': 'No public IP, no OpenSSH setup. Run <code>remote</code> on the target machine to get a code—then your AI agent or SSH connects over a layered encrypted tunnel to inspect logs, run commands, transfer files, and optionally control the desktop.',
      'install.cf': 'Cloudflare Mirror',
      'hero.meta': 'MIT Open Source · Linux / macOS / Windows / Android / Online Web · <a href="https://github.com/kegechen/remote-assist-tool/releases/latest" target="_blank" rel="noopener noreferrer">SHA256SUMS verified</a>',
      'demo.tabMcp': 'MCP Debug',
      'demo.tabSsh': 'SSH Tunnel',
      'demo.tabLan': 'LAN Direct',
      'demo.pause': 'Pause',
      'demo.resume': 'Resume',
      'demo.replay': 'Replay',
      'ch.eyebrow': 'Multi-Platform',
      'ch.title': 'CLI, SSH, Online Web, and Android—one protocol.',
      'ch.sub': 'The same encrypted assist protocol spans desktop CLI, zero-install browser apps, and native Android—no public IP or firewall tweaks required.',
      'ch.c1Title': 'Standard MCP Tool Channel',
      'ch.c1Desc': '<code>remote help --mcp-stdio</code> exposes 21 remote tools over standard stdio MCP to Claude Code, Codex, or Doubao: exec, log tailing, regex grep, resumable transfers, and opt-in screen control.',
      'ch.c2Title': 'Classic SSH Tunnel',
      'ch.c2Desc': 'Prefer your own terminal? The same encrypted tunnel forwards the remote SSH port to localhost so you can run <code>ssh user@127.0.0.1 -p 2222</code> directly.',
      'ch.c3Title': 'Online Web (Control + Share)',
      'ch.c3Desc': 'Zero-install Go WASM apps in any browser: open <code>web.ifly.qzz.io</code> to control remote hosts, or open <code>/share</code> on the target device to share screen, camera, or folders directly (with WebRTC LAN direct streaming).',
      'ch.c3Action': 'Open Web Console',
      'ch.c3Share': 'Zero-Install Web Share',
      'ch.c4Title': 'Android Share App',
      'ch.c4Desc': 'Native zero-dependency APK (<code>arm64-v8a</code>) with one-tap assist code. Supports hardware H.265/H.264 screen streaming, Accessibility touch, storage browsing, and Android 11+ PC-free Wireless ADB elevation (<code>uid=2000</code> PTY / <code>logcat</code> / <code>dumpsys</code>).',
      'ch.c4Download': 'Scan / Download APK (CF)',
      'ch.c4Repo': 'Android Repo',
      'desk.badge': 'Opt-in · Off by Default',
      'desk.title': 'Add <code>--enable-desktop</code> for AI screen control &amp; low-latency remote desktop.',
      'desk.desc': 'Screen viewing and mouse/keyboard injection stay strictly off unless explicitly enabled on the target host. Unlocks <code>screen_capture</code>, <code>list_windows</code>, <code>focus_window</code>, and <code>input</code> (with region cropping &amp; clipboard text paste). WebUI streams over protocol v3 QUIC DATAGRAMs (AEAD + adaptive FEC/ABR), and the remote terminal prints a clear alert on first view or input—press <code>Ctrl+C</code> anytime to sever.',
      'desk.cmdLabel': 'Enable explicitly on target',
      'desk.p1': '<b>AI GUI Debugging:</b> Inspect error dialogs, focus windows, and click or type directly',
      'desk.p2': '<b>QUIC Datagram Stream:</b> Protocol v3 + RS(32+8) adaptive FEC, P2P direct preferred',
      'desk.p3': '<b>Explicit &amp; Visible:</b> Off by default, with live terminal alerts on first screen view or input',
      'how.eyebrow': 'Connection Path',
      'how.title': 'Three ways to connect, picked automatically.',
      'how.sub': 'Auto mode picks a signed relay node and attempts STUN P2P hole punching with seamless fallback; LAN <code>--standalone</code> keeps all traffic strictly local.',
      'how.modeP2p': 'P2P NAT Traversal',
      'how.modeRelay': 'Public / Self-Host Relay',
      'how.modeLan': 'LAN --standalone',
      'feat.eyebrow': 'Details',
      'feat.title': 'Small, restrained, out of your way.',
      'feat.sub': 'Built for ephemeral debugging: leave no background daemons behind when the session ends.',
      'feat.f1Title': 'Auto-expiring assist codes',
      'feat.f1Desc': 'Generated from an unambiguous 54-char alphabet, expiring in 30m by default with an absolute <code>--code-max-age 24h</code> cap.',
      'feat.f2Title': 'Signed directory & cert pinning',
      'feat.f2Desc': 'Auto mode verifies the official node list against an embedded root public key; explicit mode supports TOFU pinning or standard CA verification.',
      'feat.f3Title': '512 KiB resumable transfers',
      'feat.f3Desc': 'Uploads and downloads split into 512 KiB chunks with automatic retries and resume—reliable even for multi-MB log archives and core dumps.',
      'feat.f4Title': 'SHA256 verified in-place updates',
      'feat.f4Desc': '<code>install.sh</code> verifies <code>SHA256SUMS</code> before installing and compares <code>--version</code> to skip or update in place.',
      'feat.f5Title': 'Hardened self-hosted relay',
      'feat.f5Desc': 'Global + per-IP connection rate limits, read/write timeouts against slowloris, message size caps, and complete audit logging.',
      'feat.f6Title': 'Zero-dependency single binary',
      'feat.f6Desc': 'Compiled Go binaries with no runtime dependencies for Linux, macOS, and Windows across amd64 and arm64.',
      'cta.title': 'Send the code to your AI. Let it debug.',
      'cta.desc': '100% open source under MIT, single binary out of the box.',
      'cta.dlGh': 'Download {version} (GitHub)',
      'cta.dlCf': 'Download {version} (Cloudflare)',
      'cta.dlAndroid': 'Android App {androidVersion} (QR · Cloudflare)',
      'cta.webShare': 'Zero-Install Web Share (/share)',
      'cta.mcpDocGh': 'MCP_SETUP.md (GitHub)',
      'cta.mcpDocCf': 'MCP_SETUP.md (Cloudflare)',
      'qr.title': 'Download Android App',
      'qr.sub': 'Scan with your phone camera to download the APK directly (Android 8.0+, zero setup).',
      'qr.mirrorCf': 'Cloudflare Mirror (Recommended)',
      'qr.mirrorGh': 'GitHub Direct',
      'qr.scanHintCf': 'Mirror: Cloudflare Accelerated',
      'qr.scanHintGh': 'Mirror: GitHub Direct',
      'qr.fallback': 'Unable to render QR code. Use the download button below.',
      'qr.directDl': 'Download APK',
      'qr.allReleases': 'All Releases / SHA256',
      'footer.copy': 'Remote Assist Tool · MIT License · © 2026 kegechen',
      'footer.web': 'Web Console',
      'footer.webShare': 'Web Share',
      'footer.android': 'Android APK',
      'footer.androidGh': 'Android GitHub',
      'footer.docs': 'Chinese Docs',
      'footer.mcpCf': 'MCP_SETUP.md (CF)',
      'footer.deploy': 'Deployment Guide',
      'footer.iflyterm': 'iFlyTerm',
      'footer.blog': 'Back to Blog',
      'friend.eyebrow': 'Sister Project · Friend Link',
      'friend.desc': 'Carry your desktop terminal & AI chats in your pocket: zero-dependency Windows/macOS/Linux server + native Android app over E2EE relay.',
      'friend.cta': 'Explore →'
    }
  };

  const VERSION_RE = /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
  const MCP_DOC_URLS = {
    cf: 'https://gh.ifly.qzz.io/remote-assist-tool/master/MCP_SETUP.md',
    github: 'https://raw.githubusercontent.com/kegechen/remote-assist-tool/master/MCP_SETUP.md'
  };

  let currentLang = 'zh';
  let latestVersion = 'v2.0.3';
  let latestAndroidVersion = 'v0.0.1';
  let currentQrMirror = 'cf';
  try {
    const saved = localStorage.getItem('rat_lang');
    if (saved === 'en' || saved === 'zh') currentLang = saved;
  } catch {}

  function formatCopy(str) {
    let out = str;
    if (out.includes('{version}')) out = out.replaceAll('{version}', latestVersion);
    if (out.includes('{androidVersion}')) out = out.replaceAll('{androidVersion}', latestAndroidVersion);
    return out;
  }

  function applyVersionText(syncAndroidModal) {
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] && (dict[key].includes('{version}') || dict[key].includes('{androidVersion}'))) {
        el.textContent = formatCopy(dict[key]);
      }
    });
    if (syncAndroidModal) {
      const modal = document.getElementById('androidQrModal');
      if (modal && !modal.hidden) updateAndroidQrModal();
    }
  }

  function applyI18n(lang) {
    currentLang = lang;
    try { localStorage.setItem('rat_lang', lang); } catch {}
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict['meta.title'];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = formatCopy(dict[key]);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = formatCopy(dict[key]);
    });

    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';

    const brandEl = document.getElementById('ratBrand');
    if (brandEl) brandEl.title = lang === 'zh' ? '点击触发猫鼠彩蛋' : 'Click for Cat & Mouse Easter Egg';
    const replayEl = document.getElementById('replayDemo');
    if (replayEl) replayEl.title = lang === 'zh' ? '重播' : 'Replay';

    updateThemeTooltip();
    updateArchMode(currentArchMode);
    updateAndroidQrModal();
    runDemo(currentDemo);
  }

  // --- Auto-fetch Latest GitHub Release Tag (with 10m sessionStorage cache) ---
  async function fetchLatestRelease() {
    const CACHE_KEY = 'rat_latest_release';
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (
        cached &&
        typeof cached.tag === 'string' &&
        VERSION_RE.test(cached.tag) &&
        Date.now() - cached.ts < 10 * 60 * 1000
      ) {
        if (cached.tag !== latestVersion) {
          latestVersion = cached.tag;
          applyVersionText();
        }
        return;
      }
    } catch {}

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
      const res = await fetch('https://api.github.com/repos/kegechen/remote-assist-tool/releases/latest', {
        headers: { Accept: 'application/vnd.github+json' },
        signal: ctrl.signal
      });
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.tag_name === 'string' && VERSION_RE.test(data.tag_name)) {
        latestVersion = data.tag_name;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ tag: latestVersion, ts: Date.now() }));
        } catch {}
        applyVersionText(false);
      }
    } catch {
      // Offline or rate-limited: silently keep fallback version
    } finally {
      clearTimeout(timer);
    }
  }

  // --- Auto-fetch Latest Android Release Tag (with 10m sessionStorage cache) ---
  async function fetchLatestAndroidRelease() {
    const CACHE_KEY = 'rat_android_latest_release';
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (
        cached &&
        typeof cached.tag === 'string' &&
        VERSION_RE.test(cached.tag) &&
        Date.now() - cached.ts < 10 * 60 * 1000
      ) {
        if (cached.tag !== latestAndroidVersion) {
          latestAndroidVersion = cached.tag;
          applyVersionText(true);
        }
        return;
      }
    } catch {}

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
      const res = await fetch('https://api.github.com/repos/kegechen/remote-assist-android/releases/latest', {
        headers: { Accept: 'application/vnd.github+json' },
        signal: ctrl.signal
      });
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.tag_name === 'string' && VERSION_RE.test(data.tag_name)) {
        latestAndroidVersion = data.tag_name;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ tag: latestAndroidVersion, ts: Date.now() }));
        } catch {}
        applyVersionText(true);
      }
    } catch {
      // Offline or rate-limited: silently keep fallback version
    } finally {
      clearTimeout(timer);
    }
  }

  // --- Android QR Download Modal ---
  function getAndroidApkUrl(mirror) {
    const file = `remote-assist-android-${latestAndroidVersion}-arm64-v8a.apk`;
    if (mirror === 'github') {
      return `https://github.com/kegechen/remote-assist-android/releases/download/${latestAndroidVersion}/${file}`;
    }
    return `https://gh.ifly.qzz.io/remote-assist-android/download/${latestAndroidVersion}/${file}`;
  }

  function getAndroidReleasesUrl(mirror) {
    return mirror === 'github'
      ? 'https://github.com/kegechen/remote-assist-android/releases/latest'
      : 'https://gh.ifly.qzz.io/remote-assist-android/download/latest';
  }

  function updateAndroidQrModal() {
    const badge = document.getElementById('qrVersionBadge');
    const svgWrap = document.getElementById('qrSvgWrap');
    const urlEl = document.getElementById('qrUrlText');
    const dlBtn = document.getElementById('qrDownloadBtn');
    const relBtn = document.getElementById('qrReleasesBtn');
    const hintEl = document.getElementById('qrScanHint');
    if (!svgWrap || !urlEl) return;

    const apkUrl = getAndroidApkUrl(currentQrMirror);
    const relUrl = getAndroidReleasesUrl(currentQrMirror);

    if (badge) badge.textContent = `${latestAndroidVersion} · arm64-v8a`;
    urlEl.textContent = apkUrl;
    if (dlBtn) {
      dlBtn.href = apkUrl;
      dlBtn.classList.toggle('btn-cf', currentQrMirror === 'cf');
      dlBtn.classList.toggle('btn-primary', currentQrMirror !== 'cf');
    }
    if (relBtn) relBtn.href = relUrl;
    if (hintEl) {
      const key = currentQrMirror === 'cf' ? 'qr.scanHintCf' : 'qr.scanHintGh';
      hintEl.textContent = I18N[currentLang][key] || '';
    }

    document.querySelectorAll('[data-qr-src]').forEach((tab) => {
      const active = tab.getAttribute('data-qr-src') === currentQrMirror;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const copyBtn = document.getElementById('qrCopyBtn');
    if (copyBtn) resetCopyBtnState(copyBtn);

    let rendered = false;
    if (window.RatQR && typeof window.RatQR.toSvg === 'function') {
      try {
        svgWrap.innerHTML = window.RatQR.toSvg(apkUrl, 3);
        rendered = true;
      } catch {}
    }
    if (!rendered) {
      svgWrap.textContent = '';
      const fb = document.createElement('div');
      fb.className = 'qr-fallback';
      fb.textContent = I18N[currentLang]['qr.fallback'] || '';
      svgWrap.appendChild(fb);
    }
  }

  let lastQrTriggerEl = null;

  function setBackgroundInert(on) {
    document.querySelectorAll('body > nav, body > main, body > footer').forEach((el) => {
      if ('inert' in el) el.inert = on;
      if (on) el.setAttribute('aria-hidden', 'true');
      else el.removeAttribute('aria-hidden');
    });
  }

  function openAndroidQrModal(preferredMirror, triggerEl) {
    const modal = document.getElementById('androidQrModal');
    if (!modal) return;
    if (preferredMirror === 'cf' || preferredMirror === 'github') {
      currentQrMirror = preferredMirror;
    }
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
    if (lastQrTriggerEl && typeof lastQrTriggerEl.focus === 'function') {
      lastQrTriggerEl.focus();
    }
    lastQrTriggerEl = null;
  }

  function initAndroidQrModal() {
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
        if (src !== 'cf' && src !== 'github') return;
        currentQrMirror = src;
        updateAndroidQrModal();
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
  }

  // --- Theme Cycle (system -> light -> dark) ---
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

  document.getElementById('themeToggle').addEventListener('click', () => {
    const cur = window.getThemeMode ? window.getThemeMode() : 'system';
    const next = THEME_ORDER[(THEME_ORDER.indexOf(cur) + 1) % THEME_ORDER.length];
    if (window.setThemeMode) window.setThemeMode(next);
    updateThemeTooltip();
  });

  document.getElementById('langToggle').addEventListener('click', () => {
    applyI18n(currentLang === 'zh' ? 'en' : 'zh');
  });

  // --- Sticky Nav Scroll Border ---
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Copy Buttons (with per-button timer debounce) ---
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

  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const el = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!el) return;
      try {
        await navigator.clipboard.writeText(el.textContent.trim());
        const prev = copyTimers.get(btn);
        if (prev) clearTimeout(prev);
        btn.classList.add('copied');
        btn.textContent = I18N[currentLang]['common.copied'];
        copyTimers.set(btn, setTimeout(() => resetCopyBtnState(btn), 1600));
      } catch {
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
      }
    });
  });

  // --- Install Script Mirror Toggle (GitHub / Cloudflare) ---
  const INSTALL_URLS = {
    github: 'https://raw.githubusercontent.com/kegechen/remote-assist-tool/master/install.sh',
    cf: 'https://gh.ifly.qzz.io/remote-assist-tool/master/install.sh'
  };
  let currentInstallSrc = 'github';

  function getInstallCmd() {
    return `curl -fsSL ${INSTALL_URLS[currentInstallSrc]} | sh`;
  }

  document.querySelectorAll('[data-install-src]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const src = tab.getAttribute('data-install-src');
      if (!INSTALL_URLS[src]) return;
      currentInstallSrc = src;
      tab.parentElement.querySelectorAll('.seg-btn').forEach((b) => {
        const active = b === tab;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      const cmdEl = document.getElementById('installCmd');
      if (cmdEl) cmdEl.textContent = getInstallCmd();
      runDemo(currentDemo);
    });
  });

  // --- Interactive Hero Terminal Demo (Download -> Share -> Auto MCP Setup -> Debug) ---
  const DEMO_OS = {
    win: {
      file: 'remote-assist-cli-windows-amd64.exe',
      host: 'WIN11-DEV-04',
      code: 'W7M2-9X4P-Q8RN',
      logPath: 'C:\\\\app\\\\logs\\\\worker.log',
      logDisplay: 'C:\\app\\logs\\worker.log',
      latency: '11ms'
    },
    mac: {
      file: 'remote-assist-cli-darwin-arm64',
      host: 'MacBook-Pro.local',
      code: 'M4K8-3P9W-R2TN',
      logPath: '~/Library/Logs/app/worker.log',
      logDisplay: '~/Library/Logs/app/worker.log',
      latency: '9ms'
    },
    linux: {
      file: 'remote-assist-cli-linux-amd64',
      host: 'prod-worker-02',
      code: 'K7M2-9X4P-Q8RN',
      logPath: '/var/log/app/worker.log',
      logDisplay: '/var/log/app/worker.log',
      latency: '12ms'
    }
  };

  function getRemoteSetupSteps(osKey, lang, extraFlag) {
    const zh = lang === 'zh';
    const osCfg = DEMO_OS[osKey] || DEMO_OS.win;
    const dlUrl = currentInstallSrc === 'cf'
      ? 'https://gh.ifly.qzz.io/remote-assist-tool/download/latest'
      : 'https://github.com/kegechen/remote-assist-tool/releases/latest';
    const flagSuffix = extraFlag ? ` ${extraFlag}` : '';

    if (osKey === 'win') {
      return [
        {
          side: 'left',
          delay: 900,
          html: `<div class="t-box"><span class="t-muted">${zh ? '浏览器下载' : 'Browser'}:</span> <span class="t-url">${dlUrl}</span><br><span class="t-accent">↓</span> ${osCfg.file} <span class="t-accent">100%</span></div>`
        },
        {
          side: 'left',
          delay: 1050,
          html: `<span class="t-muted">PS&gt;</span> <span class="t-strong">.\\${osCfg.file}${flagSuffix}</span> <span class="t-muted">(${zh ? '双击默认 share' : 'double-click = share'})</span>`
        }
      ];
    }
    const installLine = extraFlag
      ? `${getInstallCmd()} -s -- share${flagSuffix}`
      : getInstallCmd();
    return [
      {
        side: 'left',
        delay: 950,
        html: `<span class="t-muted">$</span> <span class="t-strong">${installLine}</span>`
      },
      {
        side: 'left',
        delay: 1050,
        html: `<span class="t-accent">✓</span> ${osCfg.file} · SHA256SUMS OK → <span class="t-strong">remote share${flagSuffix}</span>`
      }
    ];
  }

  function getScenarios(lang) {
    const zh = lang === 'zh';
    const osCfg = DEMO_OS[currentDemoOs] || DEMO_OS.win;
    const mcpDocUrl = MCP_DOC_URLS[currentInstallSrc];

    return {
      mcp: {
        rightTag: 'LOCAL · AI Agent (MCP)',
        rightHost: zh ? '任意 MCP Agent · 自动配置' : 'Any MCP Agent · Auto Setup',
        steps: [
          ...getRemoteSetupSteps(currentDemoOs, lang, ''),
          {
            side: 'left',
            delay: 1350,
            html: `<div class="t-box t-box-accent">${zh ? '协助码' : 'Code'}: <span class="t-pill">${osCfg.code}</span> <span class="t-muted">(${zh ? '30m 有效 · 已复制' : 'TTL 30m · copied'})</span><br><span class="t-muted">${zh ? '本机标识' : 'Host'}: ${osCfg.host} · ${zh ? '仅出站连接' : 'outbound-only'}</span></div>`
          },
          {
            side: 'right',
            delay: 1650,
            html: `<div class="t-box"><span class="t-strong">${zh ? '用户:' : 'User:'}</span> ${zh
              ? `协助码 <span class="t-pill">${osCfg.code}</span>，帮我查一下报错。若尚未配置 remote-debug MCP，请先参考：<span class="t-url">${mcpDocUrl}</span>，按说明自动下载安装 remote 并配置 MCP，然后再连接。`
              : `Code <span class="t-pill">${osCfg.code}</span>, check the errors. If remote-debug MCP is not configured yet, follow <span class="t-url">${mcpDocUrl}</span> to auto-install remote, configure MCP, and then connect.`}</div>`
          },
          {
            side: 'right',
            delay: 1350,
            html: `<span class="t-accent">▶</span> ${zh ? '读取 MCP_SETUP.md → 自动安装 remote 并注册' : 'Reading MCP_SETUP.md → installing remote & registering'} <span class="t-strong">remote-debug</span> MCP <span class="t-accent">✓</span>`
          },
          {
            side: 'right',
            delay: 1100,
            html: `<span class="t-accent">▶ connect</span>({ code: "${osCfg.code}" })`
          },
          {
            side: 'left',
            delay: 950,
            html: `<span class="t-accent">✓</span> ToolHello v2 · P2P UDP direct (${osCfg.latency})`
          },
          {
            side: 'right',
            delay: 1100,
            html: `<span class="t-accent">▶ tail_log</span>({ path: "${osCfg.logPath}", lines: 80 })`
          },
          {
            side: 'left',
            delay: 950,
            html: `<span class="t-muted">[audit]</span> tail_log ${osCfg.logDisplay} → <span class="t-accent">200 OK</span>`
          },
          {
            side: 'right',
            delay: 1200,
            html: `<span class="t-strong">AI:</span> ${zh ? '已定位：worker PID 4812 在 10:42 触发缓存未释放，需要我直接帮你重启吗？' : 'Found: worker PID 4812 leaked cache at 10:42. Want me to restart it?'}`
          }
        ]
      },
      ssh: {
        rightTag: 'LOCAL · SSH Client',
        rightHost: 'Local Terminal',
        steps: [
          ...getRemoteSetupSteps(currentDemoOs, lang, '--ssh-port 22'),
          {
            side: 'left',
            delay: 1100,
            html: `${zh ? '协助码' : 'Code'}: <span class="t-pill">${osCfg.code}</span> <span class="t-muted">(SSH ready · ${osCfg.host})</span>`
          },
          {
            side: 'right',
            delay: 1000,
            html: `<span class="t-muted">$</span> <span class="t-strong">remote help --code ${osCfg.code} --legacy-ssh</span>`
          },
          {
            side: 'left',
            delay: 900,
            html: `<span class="t-accent">✓</span> peer joined · P2P UDP tunnel active (${osCfg.latency})`
          },
          {
            side: 'right',
            delay: 950,
            html: `<span class="t-accent">✓</span> forwarding <span class="t-strong">127.0.0.1:2222</span> → ${osCfg.host}:22`
          },
          {
            side: 'right',
            delay: 950,
            html: '<span class="t-muted">$</span> <span class="t-strong">ssh ops@127.0.0.1 -p 2222</span>'
          },
          {
            side: 'left',
            delay: 850,
            html: '<span class="t-muted">[audit]</span> ssh stream opened (127.0.0.1:22)'
          },
          {
            side: 'right',
            delay: 900,
            html: `<span class="t-muted">ops@${osCfg.host}:~$</span> uptime → load average: 0.14, 0.18, 0.15`
          }
        ]
      },
      lan: {
        rightTag: 'LOCAL · AI Agent (LAN)',
        rightHost: zh ? '局域网零外部依赖' : 'Same LAN · Zero Relay',
        steps: [
          ...getRemoteSetupSteps(currentDemoOs, lang, '--standalone'),
          {
            side: 'left',
            delay: 1000,
            html: `TLS listening: <span class="t-strong">192.168.1.23:8443</span> · ${zh ? '协助码' : 'Code'}: <span class="t-pill">${osCfg.code}</span>`
          },
          {
            side: 'right',
            delay: 1050,
            html: `<span class="t-accent">▶ connect</span>({ code: "${osCfg.code}", server: "192.168.1.23:8443" })`
          },
          {
            side: 'left',
            delay: 950,
            html: '<span class="t-accent">✓</span> LAN peer verified (TOFU cert pinned)'
          },
          {
            side: 'right',
            delay: 1000,
            html: '<span class="t-accent">▶ download_file</span>({ remote_path: "dumps/app.dmp" })'
          },
          {
            side: 'left',
            delay: 950,
            html: '<span class="t-muted">[audit]</span> download_file 48.2 MiB (512 KiB chunks)'
          },
          {
            side: 'right',
            delay: 950,
            html: `<span class="t-accent">✓</span> ${zh ? '0.9s 下载完成（局域网直传）' : 'Downloaded in 0.9s over LAN'}`
          }
        ]
      }
    };
  }

  let currentDemo = 'mcp';
  let currentDemoOs = 'win';
  let demoTimer = null;
  let demoStepIdx = 0;
  let demoStepsCache = [];
  let demoPlaying = true;

  function updateDemoToggleBtn() {
    const btn = document.getElementById('toggleDemo');
    if (!btn) return;
    btn.classList.toggle('playing', demoPlaying);
    const span = btn.querySelector('span');
    if (span) {
      span.textContent = I18N[currentLang][demoPlaying ? 'demo.pause' : 'demo.resume'];
    }
  }

  function scheduleDemoStep() {
    clearTimeout(demoTimer);
    if (!demoPlaying) return;
    const leftEl = document.getElementById('demoLeft');
    const rightEl = document.getElementById('demoRight');
    if (!leftEl || !rightEl) return;

    if (demoStepIdx >= demoStepsCache.length) {
      demoTimer = setTimeout(() => {
        if (demoPlaying) runDemo(currentDemo);
      }, 3600);
      return;
    }

    const step = demoStepsCache[demoStepIdx];
    const delay = demoStepIdx === 0 ? 180 : (step.delay || 900);
    demoTimer = setTimeout(() => {
      const div = document.createElement('div');
      div.className = 't-line';
      div.innerHTML = step.html;
      (step.side === 'left' ? leftEl : rightEl).appendChild(div);
      demoStepIdx++;
      scheduleDemoStep();
    }, delay);
  }

  function runDemo(mode) {
    currentDemo = mode;
    clearTimeout(demoTimer);

    const termCard = document.getElementById('termCard');
    if (termCard) termCard.dataset.os = currentDemoOs;

    const sc = getScenarios(currentLang)[mode];
    const leftEl = document.getElementById('demoLeft');
    const rightEl = document.getElementById('demoRight');
    if (!leftEl || !rightEl) return;
    leftEl.innerHTML = '';
    rightEl.innerHTML = '';

    const leftHostEl = document.getElementById('demoLeftHost');
    if (leftHostEl) leftHostEl.textContent = (DEMO_OS[currentDemoOs] || DEMO_OS.win).host;
    document.getElementById('demoRightTag').textContent = sc.rightTag;
    document.getElementById('demoRightHost').textContent = sc.rightHost;

    demoStepsCache = sc.steps;
    demoStepIdx = 0;
    updateDemoToggleBtn();

    if (demoPlaying) {
      scheduleDemoStep();
    } else {
      sc.steps.forEach((step) => {
        const div = document.createElement('div');
        div.className = 't-line';
        div.innerHTML = step.html;
        (step.side === 'left' ? leftEl : rightEl).appendChild(div);
      });
      demoStepIdx = sc.steps.length;
    }
  }

  document.querySelectorAll('[data-demo]').forEach((tab) => {
    tab.addEventListener('click', () => {
      tab.parentElement.querySelectorAll('.seg-btn').forEach((b) => {
        const active = b === tab;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      demoPlaying = true;
      runDemo(tab.getAttribute('data-demo'));
    });
  });

  document.querySelectorAll('[data-demo-os]').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentDemoOs = tab.getAttribute('data-demo-os');
      tab.parentElement.querySelectorAll('.seg-btn').forEach((b) => {
        const active = b === tab;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      demoPlaying = true;
      runDemo(currentDemo);
    });
  });

  const toggleDemoBtn = document.getElementById('toggleDemo');
  if (toggleDemoBtn) {
    toggleDemoBtn.addEventListener('click', () => {
      demoPlaying = !demoPlaying;
      updateDemoToggleBtn();
      if (demoPlaying) {
        if (demoStepIdx >= demoStepsCache.length) {
          runDemo(currentDemo);
        } else {
          scheduleDemoStep();
        }
      } else {
        clearTimeout(demoTimer);
      }
    });
  }

  document.getElementById('replayDemo').addEventListener('click', () => {
    demoPlaying = true;
    runDemo(currentDemo);
  });

  // --- Interactive Architecture Diagram ---
  const ARCH_MODES = {
    p2p: {
      status: { zh: 'P2P 直连 · 已建立', en: 'P2P Direct · Active' },
      relayNodeOpacity: '0.88',
      relayPathsOpacity: '0.55',
      relayStroke: '1.8',
      relayActive: false,
      directOpacity: '1',
      directStroke: '2.8',
      directActive: true,
      relayLabel: 'Signaling & STUN Hole Punching',
      directLabel: 'P2P UDP Direct · AEAD Encrypted',
      caption: {
        zh: '<b>P2P 优先模式：</b>先通过 Relay 完成配对与 STUN 地址交换，打洞成功后加密业务流量直接在两端点对点传输，延迟更低、不占中转带宽；打洞失败自动无缝回落 Relay。',
        en: '<b>P2P-First Mode:</b> Pairing and STUN address exchange go through the relay; once hole punching succeeds, encrypted traffic flows directly peer-to-peer with seamless relay fallback.'
      }
    },
    relay: {
      status: { zh: 'Relay 加密中转 · 已建立', en: 'Relay Tunnel · Active' },
      relayNodeOpacity: '1',
      relayPathsOpacity: '1',
      relayStroke: '2.8',
      relayActive: true,
      directOpacity: '0.2',
      directStroke: '1.5',
      directActive: false,
      relayLabel: 'TLS 1.3 + XChaCha20 AEAD Relay',
      directLabel: 'Direct P2P Bypassed / Unavailable',
      caption: {
        zh: '<b>公网 / 自建 Relay 模式：</b>适合对称型 NAT 或严格防火墙环境，两端仅需出站 TCP 8443。因协助码由 Relay 签发，敏感业务环境推荐自建 <code>remote-assist-relay</code> 掌控信任边界。',
        en: '<b>Public / Self-Hosted Relay Mode:</b> Works behind strict firewalls using outbound TCP 8443 only. Since the relay issues assist codes, self-hosting is recommended for sensitive environments.'
      }
    },
    standalone: {
      status: { zh: 'LAN 内嵌直连 · 零外部依赖', en: 'LAN Standalone · Zero Relay' },
      relayNodeOpacity: '0.2',
      relayPathsOpacity: '0.12',
      relayStroke: '1.4',
      relayActive: false,
      directOpacity: '1',
      directStroke: '2.8',
      directActive: true,
      relayLabel: 'External Relay Not Used',
      directLabel: 'LAN Direct TLS · In-Process :8443',
      caption: {
        zh: '<b>LAN --standalone 直连模式：</b>被协助端在进程内嵌自签名 TLS Relay（证书跨次复用支持指纹钉扎），流量完全留在局域网内，零外部依赖、零信任第三方。',
        en: '<b>LAN --standalone Mode:</b> Runs an embedded self-signed TLS relay inside the share process (with persistent cert for TOFU pinning). Zero external servers, 100% local traffic.'
      }
    }
  };

  let currentArchMode = 'p2p';

  function setPillActive(groupEl, isActive) {
    if (!groupEl) return;
    const rect = groupEl.querySelector('rect');
    const text = groupEl.querySelector('text');
    if (rect) rect.classList.toggle('svg-pill-active', isActive);
    if (text) text.classList.toggle('svg-pill-text-active', isActive);
    groupEl.style.opacity = isActive ? '1' : '0.68';
  }

  function updateArchMode(mode) {
    currentArchMode = mode;
    const cfg = ARCH_MODES[mode];

    const rNode = document.getElementById('svgRelayNode');
    const rPaths = document.getElementById('svgRelayPaths');
    const pL = document.getElementById('svgPathRelayL');
    const pR = document.getElementById('svgPathRelayR');
    const dGroup = document.getElementById('svgDirectGroup');
    const pD = document.getElementById('svgPathDirect');
    const rBadge = document.getElementById('svgRelayBadge');
    const dBadge = document.getElementById('svgDirectBadge');
    const rLabel = document.getElementById('svgRelayLabel');
    const dLabel = document.getElementById('svgDirectLabel');
    const status = document.getElementById('archStatus');
    const caption = document.getElementById('archCaption');

    if (rNode) rNode.style.opacity = cfg.relayNodeOpacity;
    if (rPaths) rPaths.style.opacity = cfg.relayPathsOpacity;
    if (pL) {
      pL.style.strokeWidth = cfg.relayStroke;
      pL.style.stroke = cfg.relayActive ? 'var(--accent)' : 'var(--ink3)';
    }
    if (pR) {
      pR.style.strokeWidth = cfg.relayStroke;
      pR.style.stroke = cfg.relayActive ? 'var(--accent)' : 'var(--ink3)';
    }
    if (dGroup) dGroup.style.opacity = cfg.directOpacity;
    if (pD) {
      pD.style.strokeWidth = cfg.directStroke;
      pD.style.stroke = cfg.directActive ? 'var(--accent)' : 'var(--ink3)';
    }

    setPillActive(rBadge, cfg.relayActive);
    setPillActive(dBadge, cfg.directActive);
    if (mode === 'standalone' && rBadge) rBadge.style.opacity = '0.35';
    if (mode === 'relay' && dBadge) dBadge.style.opacity = '0.38';

    if (rLabel) rLabel.textContent = cfg.relayLabel;
    if (dLabel) dLabel.textContent = cfg.directLabel;
    if (status) status.textContent = cfg.status[currentLang];
    if (caption) caption.innerHTML = cfg.caption[currentLang];
  }

  document.querySelectorAll('[data-arch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.parentElement.querySelectorAll('.seg-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      updateArchMode(btn.getAttribute('data-arch'));
    });
  });

  // --- Cute RAT Carrying Cheese along the Active Architecture Path ---
  function startTunnelRat() {
    const runner = document.getElementById('svgRatRunner');
    const flip = document.getElementById('svgRatFlip');
    const pDirect = document.getElementById('svgPathDirect');
    const pRelayL = document.getElementById('svgPathRelayL');
    const pRelayR = document.getElementById('svgPathRelayR');
    if (!runner || !flip || !pDirect || !pRelayL || !pRelayR) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      runner.setAttribute('transform', 'translate(460, 182)');
      return;
    }

    let progress = 0; // 0..2 (0..1 forward, 1..2 return)
    let lastTs = performance.now();

    function tick(now) {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const speed = currentArchMode === 'standalone' ? 0.42 : currentArchMode === 'relay' ? 0.28 : 0.34;
      progress = (progress + dt * speed) % 2;

      const forward = progress < 1;
      const u = forward ? progress : 2 - progress;
      let pt;

      if (currentArchMode === 'relay') {
        const lenL = pRelayL.getTotalLength();
        const lenR = pRelayR.getTotalLength();
        if (u < 0.45) {
          pt = pRelayL.getPointAtLength((u / 0.45) * lenL);
        } else if (u <= 0.55) {
          // Passing through Relay node smoothly
          const t = (u - 0.45) / 0.1;
          pt = { x: 340 + t * (580 - 340), y: 58 };
        } else {
          pt = pRelayR.getPointAtLength(((u - 0.55) / 0.45) * lenR);
        }
      } else {
        const len = pDirect.getTotalLength();
        pt = pDirect.getPointAtLength(u * len);
      }

      const hop = -Math.abs(Math.sin(now * 0.018)) * 2.4;
      runner.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${(pt.y - 8 + hop).toFixed(1)})`);
      flip.setAttribute('transform', forward ? 'scale(1, 1)' : 'scale(-1, 1)');
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // --- Cat & Mouse Easter Egg (Octocat vs RAT) ---
  function initCatAndMouse() {
    const ratLogo = document.getElementById('ratLogo');
    const ratBrand = document.getElementById('ratBrand');
    const ghIcon = document.getElementById('ghIcon');
    const stage = document.getElementById('chaseStage');
    const chaseRat = document.getElementById('chaseRat');
    const chaseCat = document.getElementById('chaseCat');
    const burrow = document.getElementById('chaseBurrow');

    const catEmote = document.getElementById('catEmote');

    let chaseRunning = false;
    let ghHoverTimer = null;

    function getPositions() {
      const navRect = nav.getBoundingClientRect();
      const ratRect = ratLogo ? ratLogo.getBoundingClientRect() : { left: 40 };
      const ghRect = ghIcon ? ghIcon.getBoundingClientRect() : { left: navRect.width - 120 };
      const burrowX = 14;
      const ratHomeX = Math.max(burrowX + 44, ratRect.left - navRect.left);
      const catHomeX = Math.min(navRect.width - 42, ghRect.left - navRect.left + 6);
      return { burrowX, ratHomeX, catHomeX };
    }

    function place(el, x, faceLeft, yOffset) {
      el.classList.toggle('face-left', !!faceLeft);
      el.style.transform = `translate(${x}px, ${yOffset || 0}px)`;
    }

    function resetStage() {
      burrow.classList.remove('peeking', 'visible');
      stage.classList.remove('active');
      chaseRat.classList.remove('running', 'creeping', 'emote', 'face-left');
      chaseCat.classList.remove('running', 'creeping', 'emote', 'face-left');
      chaseRat.style.opacity = '0';
      chaseCat.style.opacity = '0';
      if (ratLogo) {
        ratLogo.classList.remove('away');
        ratLogo.dataset.mood = 'curious';
      }
      if (ghIcon) ghIcon.classList.remove('away');
      chaseRunning = false;
    }

    // Scenario A: Click RAT logo -> RAT climbs down, slowly creeps right to Octocat,
    // spots Octocat (!), freezes briefly, visibly turns around, then runs back left
    // faster than Octocat into the far-left burrow; Octocat returns to its own icon!
    function runRatExploreSkit() {
      if (chaseRunning || !stage || !chaseRat || !chaseCat || !burrow) return;
      chaseRunning = true;
      const { burrowX, ratHomeX, catHomeX } = getPositions();
      const meetX = Math.max(ratHomeX + 80, catHomeX - 58);

      stage.classList.add('active');
      burrow.classList.add('visible');
      burrow.classList.remove('peeking');
      if (ratLogo) ratLogo.classList.add('away');

      // 1. RAT drops down from its logo spot (facing right)
      chaseRat.style.transition = 'none';
      chaseRat.style.opacity = '1';
      place(chaseRat, ratHomeX, false, -14);
      chaseCat.style.transition = 'none';
      chaseCat.style.opacity = '0';
      place(chaseCat, catHomeX, true, -14);
      void stage.offsetWidth;

      chaseRat.style.transition = 'transform 0.4s ease-out';
      place(chaseRat, ratHomeX, false, 0);

      // 2. RAT slowly creeps right toward Octocat (4.6s)
      setTimeout(() => {
        chaseRat.classList.add('creeping');
        chaseRat.style.transition = 'transform 4.6s linear';
        place(chaseRat, meetX, false, 0);
      }, 450);

      // 3. Reaches Octocat -> freezes & pops "!" (danger!), Octocat hops down with "!"
      setTimeout(() => {
        chaseRat.classList.remove('creeping');
        chaseRat.classList.add('emote');
        if (ghIcon) ghIcon.classList.add('away');
        chaseCat.style.opacity = '1';
        chaseCat.style.transition = 'transform 0.36s ease-out';
        place(chaseCat, catHomeX, true, 0);
        if (catEmote) catEmote.textContent = '!';
        chaseCat.classList.add('emote');
      }, 5100);

      // 4. RAT visibly turns around (faces left) BEFORE running!
      setTimeout(() => {
        chaseRat.classList.add('face-left');
      }, 5750);

      // 5. RAT runs left toward far-left burrow (3.2s linear)
      setTimeout(() => {
        chaseRat.classList.remove('emote');
        chaseRat.classList.add('running');
        chaseRat.style.transition = 'transform 3.2s linear';
        place(chaseRat, burrowX, true, 0);
      }, 5950);

      // 6. Octocat chases tightly right behind (3.35s linear, 160ms delay -> stays ~80-115px behind!)
      setTimeout(() => {
        chaseCat.classList.remove('emote');
        chaseCat.classList.add('running');
        chaseCat.style.transition = 'transform 3.35s linear';
        place(chaseCat, burrowX + 44, true, 0);
      }, 6110);

      // 7. RAT dives safely into far-left burrow
      setTimeout(() => {
        chaseRat.style.opacity = '0';
        chaseRat.classList.remove('running');
      }, 9150);

      // 8. Octocat arrives right after at burrow, stops confused (?)
      setTimeout(() => {
        chaseCat.classList.remove('running');
        if (catEmote) catEmote.textContent = '?';
        chaseCat.classList.add('emote');
      }, 9480);

      // 9. Octocat turns right and slowly strolls back to its GitHub icon (3.8s)
      setTimeout(() => {
        chaseCat.classList.remove('emote');
        chaseCat.classList.remove('face-left');
        chaseCat.classList.add('creeping');
        chaseCat.style.transition = 'transform 3.8s ease-in-out';
        place(chaseCat, catHomeX, false, 0);
      }, 10900);

      // 10. Octocat hops back into GitHub icon; RAT secretly peeks out of burrow!
      setTimeout(() => {
        chaseCat.classList.remove('creeping');
        chaseCat.style.transition = 'transform 0.35s ease-in, opacity 0.35s ease';
        place(chaseCat, catHomeX, false, -14);
        chaseCat.style.opacity = '0';
        if (ghIcon) ghIcon.classList.remove('away');
        burrow.classList.add('peeking');
      }, 14750);

      // 11. Clean up & RAT returns to logo
      setTimeout(() => {
        burrow.classList.remove('peeking');
        setTimeout(resetStage, 400);
      }, 17100);
    }

    // Scenario B: Hover GitHub Octocat -> Octocat hops down & strolls all the way close to RAT,
    // spots RAT right in front of it (!), RAT turns left & sprints into far-left burrow with
    // Octocat right on its tail, then Octocat returns to its own GitHub icon!
    function runCatStrollSkit() {
      if (chaseRunning || !stage || !chaseRat || !chaseCat || !burrow) return;
      chaseRunning = true;
      const { burrowX, ratHomeX, catHomeX } = getPositions();
      const spotX = ratHomeX + 90;

      stage.classList.add('active');
      burrow.classList.add('visible');
      burrow.classList.remove('peeking');
      if (ghIcon) ghIcon.classList.add('away');

      // 1. Octocat hops down from GitHub icon (facing left)
      chaseCat.style.transition = 'none';
      chaseCat.style.opacity = '1';
      place(chaseCat, catHomeX, true, -14);
      chaseRat.style.transition = 'none';
      chaseRat.style.opacity = '0';
      place(chaseRat, ratHomeX, false, -14);
      void stage.offsetWidth;

      chaseCat.style.transition = 'transform 0.4s ease-out';
      place(chaseCat, catHomeX, true, 0);

      // 2. Octocat strolls leisurely leftward all the way up to RAT (3.8s linear)
      setTimeout(() => {
        chaseCat.classList.add('creeping');
        chaseCat.style.transition = 'transform 3.8s linear';
        place(chaseCat, spotX, true, 0);
      }, 450);

      // 3. Reaches right in front of RAT (~90px away) -> both pop "!" & RAT drops down!
      setTimeout(() => {
        chaseCat.classList.remove('creeping');
        if (catEmote) catEmote.textContent = '!';
        chaseCat.classList.add('emote');
        if (ratLogo) ratLogo.classList.add('away');
        chaseRat.style.opacity = '1';
        chaseRat.classList.add('emote');
        chaseRat.style.transition = 'transform 0.3s ease-out';
        place(chaseRat, ratHomeX, false, 0);
      }, 4300);

      // 4. RAT visibly turns left BEFORE bolting
      setTimeout(() => {
        chaseRat.classList.add('face-left');
      }, 4880);

      // 5. Scared RAT dashes left into far-left burrow (0.95s linear)
      setTimeout(() => {
        chaseRat.classList.remove('emote');
        chaseRat.classList.add('running');
        chaseRat.style.transition = 'transform 0.95s linear';
        place(chaseRat, burrowX, true, 0);
      }, 5060);

      // 6. Octocat chases tightly right behind (1.25s linear, 120ms delay)
      setTimeout(() => {
        chaseCat.classList.remove('emote');
        chaseCat.classList.add('running');
        chaseCat.style.transition = 'transform 1.25s linear';
        place(chaseCat, burrowX + 44, true, 0);
      }, 5180);

      // 7. RAT safely vanishes into burrow
      setTimeout(() => {
        chaseRat.style.opacity = '0';
        chaseRat.classList.remove('running');
      }, 6010);

      // 8. Octocat arrives right after at burrow with ?
      setTimeout(() => {
        chaseCat.classList.remove('running');
        if (catEmote) catEmote.textContent = '?';
        chaseCat.classList.add('emote');
      }, 6450);

      // 9. Octocat turns right and strolls back to its GitHub icon (3.8s)
      setTimeout(() => {
        chaseCat.classList.remove('emote');
        chaseCat.classList.remove('face-left');
        chaseCat.classList.add('creeping');
        chaseCat.style.transition = 'transform 3.8s ease-in-out';
        place(chaseCat, catHomeX, false, 0);
      }, 7800);

      // 10. Octocat hops back home; RAT peeks out of burrow!
      setTimeout(() => {
        chaseCat.classList.remove('creeping');
        chaseCat.style.transition = 'transform 0.35s ease-in, opacity 0.35s ease';
        place(chaseCat, catHomeX, false, -14);
        chaseCat.style.opacity = '0';
        if (ghIcon) ghIcon.classList.remove('away');
        burrow.classList.add('peeking');
      }, 11650);

      // 11. Clean up & RAT returns to logo
      setTimeout(() => {
        burrow.classList.remove('peeking');
        setTimeout(resetStage, 400);
      }, 14000);
    }

    if (ghIcon && ratLogo) {
      ghIcon.addEventListener('mouseenter', () => {
        if (!chaseRunning) ratLogo.dataset.mood = 'panic';
        ghHoverTimer = setTimeout(runCatStrollSkit, 650);
      });
      ghIcon.addEventListener('mouseleave', () => {
        clearTimeout(ghHoverTimer);
        if (!chaseRunning) ratLogo.dataset.mood = 'curious';
      });
    }

    if (ratBrand) {
      ratBrand.addEventListener('click', (e) => {
        e.preventDefault();
        runRatExploreSkit();
      });
    }

    // Final CTA Burrow Mascot Easter Egg
    const finalMascot = document.getElementById('finalMascot');
    const bubble = document.getElementById('mascotBubble');
    if (finalMascot && bubble) {
      let idx = 0;
      let bubbleTimer = null;
      const lines = {
        zh: ['P2P 打洞成功！🧀', '嘘，别告诉章鱼猫我在这 🤫', '协助码 30 分钟后自动失效'],
        en: ['P2P burrow dug! 🧀', "Shh, don't tell Octocat 🤫", 'Assist code expires in 30m']
      };
      finalMascot.addEventListener('click', () => {
        finalMascot.classList.toggle('ducked');
        const list = lines[currentLang] || lines.zh;
        bubble.textContent = list[idx % list.length];
        idx++;
        bubble.classList.add('show');
        clearTimeout(bubbleTimer);
        bubbleTimer = setTimeout(() => {
          bubble.classList.remove('show');
          finalMascot.classList.remove('ducked');
        }, 2200);
      });
    }
  }

  // --- Subtle Apple-Style Scroll Reveal ---
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    els.forEach((el) => io.observe(el));
  }

  // --- Initialize ---
  initAndroidQrModal();
  applyI18n(currentLang);
  fetchLatestRelease();
  fetchLatestAndroidRelease();
  startTunnelRat();
  initCatAndMouse();
  initScrollReveal();
})();
