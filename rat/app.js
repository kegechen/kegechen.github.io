/* ==========================================================================
   Remote Assist Tool — Interactive Behavior, Theme Toggle & ZH/EN i18n
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    zh: {
      'meta.title': 'Remote Assist Tool：一个协助码，AI Agent 与 SSH 直达任意远端',
      'nav.channels': '通道',
      'nav.how': '连接路径',
      'nav.mcp': 'MCP 接入',
      'nav.security': '安全模型',
      'nav.features': '特性',
      'nav.cli': '上手与自建',
      'nav.download': '下载',
      'common.copy': '复制',
      'common.copied': '已复制',
      'hero.title': '一个协助码，直达任意远端。<span>AI Agent 与 SSH 都能用。</span>',
      'hero.lede': '无需公网 IP，无需配置 OpenSSH。远端运行 <code>remote</code> 拿到协助码，本地的 Claude Code、Codex、Cursor 或 SSH 就能通过分层加密隧道直接排查日志、执行命令和传输文件。',
      'hero.ctaDownload': '下载 {version}',
      'hero.ctaMcp': '接入 AI Agent (MCP)',
      'hero.meta': '开源 MIT 协议 · Linux / macOS / Windows 单文件 · <a href="https://github.com/kegechen/remote-assist-tool/releases/latest" target="_blank" rel="noopener noreferrer">含 SHA256 校验</a>',
      'demo.tabMcp': 'MCP 调试',
      'demo.tabSsh': 'SSH 隧道',
      'demo.tabLan': 'LAN 直连',
      'demo.replay': '重播',
      'agents.label': '支持任意 MCP 客户端与经典 SSH',
      'ch.eyebrow': '两种通道',
      'ch.title': 'AI 远程调试，或经典 SSH，一个工具全包。',
      'ch.sub': '客户端两端用同一个二进制：远端跑 <code>share</code>，本地跑 <code>help</code>。无需在被协助机器上折腾防火墙或安装额外服务端。',
      'ch.c1Title': '标准 MCP 工具通道',
      'ch.c1Desc': '运行 <code>remote help --mcp-stdio</code> 即成标准 stdio MCP Server，向 Claude Code、Codex 等暴露 12 个远程工具：执行命令、翻日志、正则检索、分块上传下载。',
      'ch.c2Title': '经典 SSH 隧道',
      'ch.c2Desc': '习惯自己进终端？同一条加密隧道直接把远端 SSH 端口映射到本机回环地址，直接 <code>ssh user@127.0.0.1 -p 2222</code> 登入。',
      'ch.c3Title': '浏览器 WebUI 控制台',
      'ch.c3Desc': '提供可选的 <code>remote-assist-webui</code>，在后台复用同一套 MCP 工具，不接 AI 也能在浏览器里直接查看进程、浏览文件与运行命令。',
      'how.eyebrow': '连接路径',
      'how.title': '三种连法，按网络自动选最好的。',
      'how.sub': '公网自动选签名节点并尝试 STUN 打洞直连，失败无缝回落中转；局域网用 <code>--standalone</code>，流量不离内网。',
      'how.modeP2p': 'P2P NAT 穿透',
      'how.modeRelay': '公网 / 自建 Relay',
      'how.modeLan': 'LAN --standalone',
      'mcp.eyebrow': 'MCP 接入',
      'mcp.title': '配一次 MCP，换机器也不用重启。',
      'mcp.sub': '采用 Bootstrap 模式：配置里不写协助码、也不写死服务器地址。每次排障直接把协助码发给 AI，换台机器再说新码即可。',
      'mcp.p1': '<b>自然语言直接连。</b>远端跑 <code>remote share</code> 时已把整段协助信息复制到剪贴板，直接粘贴给 AI 说“连上去”，它会自动调用 <code>connect</code> 完成握手。',
      'mcp.p2': '<b>不用重启 Agent。</b>协助码过期、网络中断或换一台机器，远端重新生成码后再发给 AI 即可，会话不断、上下文不丢。',
      'mcp.p3': '<b>交给 AI 自动装。</b>首次配置可直接把仓库里的 <a href="https://github.com/kegechen/remote-assist-tool/blob/master/MCP_SETUP.md" target="_blank" rel="noopener noreferrer"><code>MCP_SETUP.md</code></a> 发给你的助手，由它自动下载并注册 <code>remote-debug</code>。',
      'mcp.toolsTitle': '内置 12 个远程调试工具',
      'mcp.colTool': '工具名',
      'mcp.colArgs': '主要参数',
      'mcp.colDesc': '说明',
      'tool.connect': '凭协助码动态配对，支持指定自建 Relay 或 LAN 地址',
      'tool.exec': '直接传 argv 执行（不经过 shell），受黑/白名单护栏保护',
      'tool.tail': '读取日志文件末尾 N 行，快速定位最新报错',
      'tool.grep': '远端正则全文检索，默认上限 1000 条匹配',
      'tool.rw': '分页读取（支持文本/二进制）与小文件写入/追加',
      'tool.xfer': '512 KiB 分块传输，自动重试与断点续传，适合大日志与 dump',
      'tool.fs': '列出目录结构、查看文件元信息或按通配符查找路径',
      'tool.proc': '查看并过滤远端运行中的进程列表',
      'sec.eyebrow': '安全模型',
      'sec.title': '安全模型透明，信任边界讲清楚。',
      'sec.sub': '不做模糊的黑盒承诺。协助码由哪台 Relay 签发，哪台 Relay 就在信任边界内——敏感环境随时可以 30 秒自建私有 Relay。',
      'sec.s1': '<b>分层加密 + 抗重放。</b>Relay 链路走 TLS，MCP 工具通道额外以协助码派生密钥做 XChaCha20-Poly1305 AEAD，协议 v2 强制 AAD 绑定与抗重放校验。',
      'sec.s2': '<b>默认不降级。</b>仅在用户显式允许兼容旧版时才放宽协议下限，并打印醒目告警，绝不静默降级安全性。',
      'sec.s3': '<b>被协助端零监听、实时可见。</b><code>share</code> 只主动发起出站连接；每条远程工具调用都会实时显示在本机终端上，随时 Ctrl+C 切断。',
      'sec.s4': '<b>防手滑护栏。</b>支持 <code>--deny-exec</code>（默认拦截 rm/shutdown/reboot/mkfs/dd）、<code>--allow-exec</code> 白名单与 <code>--root</code> 目录约束。',
      'sec.cardTitle': '带护栏启动 share 示例',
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
      'cli.eyebrow': '上手与自建',
      'cli.title': '三步上手，也能 30 秒自建。',
      'cli.sub': '公共节点开箱即用；如果需要更低延迟或自己掌控信任边界，下载单文件 <code>remote-assist-relay</code> 即可自托管。',
      'cli.quickTitle': '快速协助（3 步）',
      'cli.relayTitle': '自建私有 Relay 服务器',
      'cmp.title': '与类似工具的定位差异',
      'cmp.colFeature': '特性',
      'cmp.r1': '核心定位',
      'cmp.r1v': '<strong>SSH / MCP 远程协助</strong>',
      'cmp.frp1': '反向代理',
      'cmp.zt1': '虚拟局域网',
      'cmp.ng1': '内网穿透',
      'cmp.r2': '配置复杂度',
      'cmp.r2v': '<strong>极低（一个协助码）</strong>',
      'cmp.med': '中等',
      'cmp.low': '低',
      'cmp.r3': 'AI 原生集成',
      'cmp.r3v': '<strong>✓ 标准 MCP（12 工具）</strong>',
      'cmp.r4': '连接方式',
      'cmp.r4v': 'Relay / P2P / LAN 直连',
      'cmp.frp4': '仅 Relay',
      'cmp.zt4': 'P2P 优先',
      'cmp.ng4': '仅 Relay',
      'cmp.r5': '自建服务',
      'cmp.yes': '✓ 单文件自托管',
      'cmp.yesSimple': '✓ 支持',
      'cmp.zt5': '有自托管版',
      'cmp.ng5': '依赖官方',
      'cmp.r6': '单次临时协助',
      'cmp.r6v': '✓ 专为临时设计，自动过期',
      'cmp.long': '偏长期',
      'cmp.temp': '✓ 临时',
      'cta.title': '把协助码发给 AI，剩下的交给它。',
      'cta.desc': '完全开源，MIT 协议，单文件开箱即用。从 GitHub Releases 下载 {version}，或用一行命令安装。',
      'cta.download': '前往 GitHub Releases ({version})',
      'cta.mirror': 'Cloudflare（加速下载）',
      'cta.mcpDoc': '查看 MCP_SETUP.md',
      'footer.copy': 'Remote Assist Tool · MIT License · © 2026 kegechen',
      'footer.docs': '中文文档',
      'footer.deploy': '部署指南'
    },
    en: {
      'meta.title': 'Remote Assist Tool: One Assist Code for AI Agents & SSH',
      'nav.channels': 'Channels',
      'nav.how': 'Routing',
      'nav.mcp': 'MCP',
      'nav.security': 'Security',
      'nav.features': 'Features',
      'nav.cli': 'Quick Start',
      'nav.download': 'Download',
      'common.copy': 'Copy',
      'common.copied': 'Copied',
      'hero.title': 'One assist code, any remote host.<span>For both AI agents and SSH.</span>',
      'hero.lede': 'No public IP, no OpenSSH setup. Run <code>remote</code> on the target machine to get a code—then Claude Code, Codex, Cursor, or SSH connects over a layered encrypted tunnel to inspect logs, run commands, and transfer files.',
      'hero.ctaDownload': 'Download {version}',
      'hero.ctaMcp': 'Connect AI Agent (MCP)',
      'hero.meta': 'MIT Open Source · Single binary for Linux / macOS / Windows · <a href="https://github.com/kegechen/remote-assist-tool/releases/latest" target="_blank" rel="noopener noreferrer">SHA256SUMS verified</a>',
      'demo.tabMcp': 'MCP Debug',
      'demo.tabSsh': 'SSH Tunnel',
      'demo.tabLan': 'LAN Direct',
      'demo.replay': 'Replay',
      'agents.label': 'Works with any MCP client and classic SSH',
      'ch.eyebrow': 'Two Channels',
      'ch.title': 'AI remote debugging or classic SSH—in one binary.',
      'ch.sub': 'Both sides use the exact same binary: <code>share</code> on the remote host, <code>help</code> locally. Zero firewall changes or extra daemons.',
      'ch.c1Title': 'Standard MCP Tool Channel',
      'ch.c1Desc': '<code>remote help --mcp-stdio</code> exposes 12 remote tools over standard stdio MCP to Claude Code, Codex, or Cursor: exec, log tailing, regex grep, and resumable file transfer.',
      'ch.c2Title': 'Classic SSH Tunnel',
      'ch.c2Desc': 'Prefer your own terminal? The same encrypted tunnel forwards the remote SSH port to localhost so you can run <code>ssh user@127.0.0.1 -p 2222</code> directly.',
      'ch.c3Title': 'Browser WebUI Console',
      'ch.c3Desc': 'Optional <code>remote-assist-webui</code> wraps the same MCP tools in a local browser UI—inspect processes, browse files, and run commands without an AI agent.',
      'how.eyebrow': 'Connection Path',
      'how.title': 'Three ways to connect, picked automatically.',
      'how.sub': 'Auto mode picks a signed relay node and attempts STUN P2P hole punching with seamless fallback; LAN <code>--standalone</code> keeps all traffic strictly local.',
      'how.modeP2p': 'P2P NAT Traversal',
      'how.modeRelay': 'Public / Self-Host Relay',
      'how.modeLan': 'LAN --standalone',
      'mcp.eyebrow': 'MCP Integration',
      'mcp.title': 'Configure MCP once. Switch hosts without restarting.',
      'mcp.sub': 'Bootstrap mode keeps codes and server addresses out of your config. Just paste the assist code into your AI chat whenever you need to connect.',
      'mcp.p1': '<b>Connect in natural language.</b> <code>remote share</code> copies the full assist block to your clipboard—paste it to your AI and it calls <code>connect</code> automatically.',
      'mcp.p2': '<b>Zero agent restarts.</b> When a code expires or you switch to another machine, simply paste the new code in the same conversation.',
      'mcp.p3': '<b>Let your AI install it.</b> Hand <a href="https://github.com/kegechen/remote-assist-tool/blob/master/MCP_SETUP.md" target="_blank" rel="noopener noreferrer"><code>MCP_SETUP.md</code></a> to your assistant and it will download <code>remote</code> and register <code>remote-debug</code> for you.',
      'mcp.toolsTitle': '12 Built-in Remote MCP Tools',
      'mcp.colTool': 'Tool',
      'mcp.colArgs': 'Key Arguments',
      'mcp.colDesc': 'Description',
      'tool.connect': 'Dynamic pairing by assist code, with optional custom/LAN server',
      'tool.exec': 'Direct argv execution (no shell), protected by allow/deny guardrails',
      'tool.tail': 'Read the last N lines of a log file to pinpoint recent errors',
      'tool.grep': 'Remote regex search with glob filters (up to 1000 matches)',
      'tool.rw': 'Paginated file read (text/binary) and small file write/append',
      'tool.xfer': '512 KiB chunked transfer with auto-retry and resume for logs & dumps',
      'tool.fs': 'List directories, inspect file metadata, or match paths with globs',
      'tool.proc': 'List and filter running processes on the remote host',
      'sec.eyebrow': 'Security Model',
      'sec.title': 'Transparent security. Honest trust boundaries.',
      'sec.sub': 'No vague promises. Whichever relay issues the assist code is inside your trust boundary—self-host your own relay in 30 seconds for sensitive environments.',
      'sec.s1': '<b>Layered encryption + anti-replay.</b> TLS on the relay link plus XChaCha20-Poly1305 AEAD derived from the assist code on the MCP channel, with v2 AAD binding.',
      'sec.s2': '<b>Safe defaults, no silent downgrade.</b> Legacy compatibility requires explicit opt-in and prints prominent warnings—never silently weakened.',
      'sec.s3': '<b>Outbound-only, live visibility.</b> <code>share</code> opens zero listening ports and prints every remote tool call live to your terminal. Press Ctrl+C anytime to sever.',
      'sec.s4': '<b>Slip-up guardrails.</b> Built-in <code>--deny-exec</code> (blocks rm/shutdown/reboot/mkfs/dd by default), <code>--allow-exec</code> allowlist, and <code>--root</code> path confinement.',
      'sec.cardTitle': 'Starting share with guardrails',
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
      'cli.eyebrow': 'Quick Start & Self-Host',
      'cli.title': 'Up in 3 steps. Self-hosted in 30 seconds.',
      'cli.sub': 'Works out of the box with public nodes, or deploy your own <code>remote-assist-relay</code> binary to own the trust boundary.',
      'cli.quickTitle': 'Quick Assist (3 Steps)',
      'cli.relayTitle': 'Self-Hosted Private Relay',
      'cmp.title': 'How it compares',
      'cmp.colFeature': 'Feature',
      'cmp.r1': 'Core focus',
      'cmp.r1v': '<strong>SSH / MCP Remote Assist</strong>',
      'cmp.frp1': 'Reverse proxy',
      'cmp.zt1': 'Virtual LAN',
      'cmp.ng1': 'Ingress tunnel',
      'cmp.r2': 'Setup effort',
      'cmp.r2v': '<strong>Minimal (1 code)</strong>',
      'cmp.med': 'Medium',
      'cmp.low': 'Low',
      'cmp.r3': 'Native AI / MCP',
      'cmp.r3v': '<strong>✓ Standard MCP (12 tools)</strong>',
      'cmp.r4': 'Transport',
      'cmp.r4v': 'Relay / P2P / LAN Direct',
      'cmp.frp4': 'Relay only',
      'cmp.zt4': 'P2P first',
      'cmp.ng4': 'Relay only',
      'cmp.r5': 'Self-hosting',
      'cmp.yes': '✓ Single binary',
      'cmp.yesSimple': '✓ Supported',
      'cmp.zt5': 'Self-host fork',
      'cmp.ng5': 'Hosted only',
      'cmp.r6': 'Ephemeral design',
      'cmp.r6v': '✓ Auto-expiring sessions',
      'cmp.long': 'Long-lived',
      'cmp.temp': '✓ Ephemeral',
      'cta.title': 'Send the code to your AI. Let it debug.',
      'cta.desc': '100% open source under MIT, single binary out of the box. Grab {version} from GitHub Releases or install in one line.',
      'cta.download': 'GitHub Releases ({version})',
      'cta.mirror': 'Cloudflare (Fast Mirror)',
      'cta.mcpDoc': 'Read MCP_SETUP.md',
      'footer.copy': 'Remote Assist Tool · MIT License · © 2026 kegechen',
      'footer.docs': 'Chinese Docs',
      'footer.deploy': 'Deployment Guide'
    }
  };

  let currentLang = 'zh';
  let latestVersion = 'v1.4.1';
  try {
    const saved = localStorage.getItem('rat_lang');
    if (saved === 'en' || saved === 'zh') currentLang = saved;
  } catch {}

  function formatCopy(str) {
    return str.includes('{version}') ? str.replaceAll('{version}', latestVersion) : str;
  }

  function applyI18n(lang) {
    currentLang = lang;
    try { localStorage.setItem('rat_lang', lang); } catch {}
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict['meta.title'];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = formatCopy(dict[key]);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = formatCopy(dict[key]);
    });

    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';

    updateThemeTooltip();
    updateArchMode(currentArchMode);
    runDemo(currentDemo);
  }

  // --- Auto-fetch Latest GitHub Release Tag (with 10m sessionStorage cache) ---
  async function fetchLatestRelease() {
    const CACHE_KEY = 'rat_latest_release';
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (cached && cached.tag && Date.now() - cached.ts < 10 * 60 * 1000) {
        if (cached.tag !== latestVersion) {
          latestVersion = cached.tag;
          applyI18n(currentLang);
        }
        return;
      }
    } catch {}

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch('https://api.github.com/repos/kegechen/remote-assist-tool/releases/latest', {
        headers: { Accept: 'application/vnd.github+json' },
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.tag_name === 'string' && /^v\d+\.\d+\.\d+/.test(data.tag_name)) {
        latestVersion = data.tag_name;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ tag: latestVersion, ts: Date.now() }));
        } catch {}
        applyI18n(currentLang);
      }
    } catch {
      // Offline or rate-limited: silently keep fallback version
    }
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

  // --- Copy Buttons ---
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const el = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!el) return;
      try {
        await navigator.clipboard.writeText(el.textContent.trim());
        btn.classList.add('copied');
        btn.textContent = I18N[currentLang]['common.copied'];
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = I18N[currentLang]['common.copy'];
        }, 1600);
      } catch {
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
      }
    });
  });

  // --- MCP Config Tabs ---
  const MCP_CONFIGS = {
    claude: `claude mcp add --transport stdio --scope user remote-debug -- remote help --mcp-stdio`,
    codex: `codex mcp add remote-debug -- remote help --mcp-stdio\n\n# ~/.codex/config.toml\n[mcp_servers.remote-debug]\ncommand = "remote"\nargs = ["help", "--mcp-stdio"]`,
    json: `{\n  "mcpServers": {\n    "remote-debug": {\n      "command": "remote",\n      "args": ["help", "--mcp-stdio"]\n    }\n  }\n}`
  };

  document.querySelectorAll('[data-config]').forEach((tab) => {
    tab.addEventListener('click', () => {
      tab.parentElement.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('mcpConfigCode').textContent = MCP_CONFIGS[tab.getAttribute('data-config')];
    });
  });

  // --- Interactive Hero Terminal Demo ---
  function getScenarios(lang) {
    const zh = lang === 'zh';
    return {
      mcp: {
        leftHost: 'prod-worker-02 · linux/arm64',
        rightTag: 'LOCAL · MCP Agent',
        rightHost: 'Claude Code',
        bridge: 'TLS + XChaCha20-Poly1305 · P2P',
        steps: [
          { side: 'left', html: '<span class="t-muted">$</span> <span class="t-strong">remote share --root /var/log/app</span>' },
          { side: 'left', html: `${zh ? '协助码' : 'Code'}: <span class="t-pill">K7M2-9X4P-Q8RN</span> <span class="t-muted">(${zh ? '30m 有效 · 已复制' : 'TTL 30m · copied'})</span>` },
          { side: 'right', html: `<span class="t-strong">${zh ? '用户:' : 'User:'}</span> ${zh ? '协助码 K7M2-9X4P-Q8RN，帮我查一下 OOM 报错' : 'Code K7M2-9X4P-Q8RN, check OOM logs'}` },
          { side: 'right', html: '<span class="t-accent">▶ connect</span>({ code: "K7M2-9X4P-Q8RN" })' },
          { side: 'left', html: '<span class="t-accent">✓</span> ToolHello v2 · P2P UDP direct (11ms)' },
          { side: 'right', html: '<span class="t-accent">▶ tail_log</span>({ path: "/var/log/app/worker.log", lines: 80 })' },
          { side: 'left', html: '<span class="t-muted">[audit]</span> tail_log /var/log/app/worker.log → 200 OK' },
          { side: 'right', html: `<span class="t-strong">AI:</span> ${zh ? '已定位：worker PID 4812 在 10:42 触发缓存未释放。' : 'Found: worker PID 4812 leaked cache at 10:42.'}` }
        ]
      },
      ssh: {
        leftHost: 'edge-box-07 (Ubuntu 24.04)',
        rightTag: 'LOCAL · SSH Client',
        rightHost: 'macOS Terminal',
        bridge: 'TLS 1.3 · P2P Direct',
        steps: [
          { side: 'left', html: '<span class="t-muted">$</span> <span class="t-strong">remote share --ssh-port 22</span>' },
          { side: 'left', html: `${zh ? '协助码' : 'Code'}: <span class="t-pill">M4N8-2V6T-R3WJ</span> <span class="t-muted">(SSH ready)</span>` },
          { side: 'right', html: '<span class="t-muted">$</span> <span class="t-strong">remote help --code M4N8-2V6T-R3WJ</span>' },
          { side: 'left', html: '<span class="t-accent">✓</span> peer joined · P2P UDP tunnel active' },
          { side: 'right', html: '<span class="t-accent">✓</span> forwarding <span class="t-strong">127.0.0.1:2222</span> → edge-box-07:22' },
          { side: 'right', html: '<span class="t-muted">$</span> <span class="t-strong">ssh ops@127.0.0.1 -p 2222</span>' },
          { side: 'left', html: '<span class="t-muted">[audit]</span> ssh stream opened (127.0.0.1:22)' },
          { side: 'right', html: '<span class="t-muted">ops@edge-box-07:~$</span> uptime → load average: 0.14, 0.18, 0.15' }
        ]
      },
      lan: {
        leftHost: '192.168.1.23 (Windows 11)',
        rightTag: 'LOCAL · AI Agent (LAN)',
        rightHost: zh ? '局域网零外部依赖' : 'Same LAN · Zero Relay',
        bridge: 'In-Process TLS · LAN Direct',
        steps: [
          { side: 'left', html: '<span class="t-muted">&gt;</span> <span class="t-strong">remote share --standalone</span>' },
          { side: 'left', html: 'TLS listening: <span class="t-strong">192.168.1.23:8443</span>' },
          { side: 'left', html: `${zh ? '协助码' : 'Code'}: <span class="t-pill">P9Q3-7K2L-X5HM</span>` },
          { side: 'right', html: '<span class="t-accent">▶ connect</span>({ code: "P9Q3-7K2L-X5HM", server: "192.168.1.23:8443" })' },
          { side: 'left', html: '<span class="t-accent">✓</span> LAN peer verified (TOFU cert pinned)' },
          { side: 'right', html: '<span class="t-accent">▶ download_file</span>({ remote_path: "C:\\\\dumps\\\\app.dmp" })' },
          { side: 'left', html: '<span class="t-muted">[audit]</span> download_file 48.2 MiB (512 KiB chunks)' },
          { side: 'right', html: `<span class="t-accent">✓</span> ${zh ? '0.9s 下载完成（局域网直传）' : 'Downloaded in 0.9s over LAN'}` }
        ]
      }
    };
  }

  let currentDemo = 'mcp';
  let demoTimers = [];

  function runDemo(mode) {
    currentDemo = mode;
    demoTimers.forEach(clearTimeout);
    demoTimers = [];

    const sc = getScenarios(currentLang)[mode];
    const leftEl = document.getElementById('demoLeft');
    const rightEl = document.getElementById('demoRight');
    leftEl.innerHTML = '';
    rightEl.innerHTML = '';

    document.getElementById('demoLeftHost').textContent = sc.leftHost;
    document.getElementById('demoRightTag').textContent = sc.rightTag;
    document.getElementById('demoRightHost').textContent = sc.rightHost;
    document.getElementById('demoBridgeText').textContent = sc.bridge;

    sc.steps.forEach((step, idx) => {
      const t = setTimeout(() => {
        const div = document.createElement('div');
        div.className = 't-line';
        div.innerHTML = step.html;
        (step.side === 'left' ? leftEl : rightEl).appendChild(div);
      }, idx * 240);
      demoTimers.push(t);
    });
  }

  document.querySelectorAll('[data-demo]').forEach((tab) => {
    tab.addEventListener('click', () => {
      tab.parentElement.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      tab.classList.add('active');
      runDemo(tab.getAttribute('data-demo'));
    });
  });

  document.getElementById('replayDemo').addEventListener('click', () => runDemo(currentDemo));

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
      pL.style.stroke = cfg.relayActive ? 'var(--ink)' : 'var(--ink3)';
    }
    if (pR) {
      pR.style.strokeWidth = cfg.relayStroke;
      pR.style.stroke = cfg.relayActive ? 'var(--ink)' : 'var(--ink3)';
    }
    if (dGroup) dGroup.style.opacity = cfg.directOpacity;
    if (pD) {
      pD.style.strokeWidth = cfg.directStroke;
      pD.style.stroke = cfg.directActive ? 'var(--ink)' : 'var(--ink3)';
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
      btn.parentElement.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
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

  // --- Initialize ---
  applyI18n(currentLang);
  fetchLatestRelease();
  startTunnelRat();
  initCatAndMouse();
})();
