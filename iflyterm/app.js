/* ==========================================================================
   iFlyTerm — Interactive Demo Stage, Architecture Switcher, QR Modal & i18n
   ========================================================================== */

(function () {
  'use strict';

  const REPO = 'kegechen/iflyterm';
  const CF_PREFIX = 'https://gh.ifly.qzz.io/';
  const VERSION_RE = /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

  let currentLang = 'zh';
  let latestVersion = 'v1.0.1';
  let currentQrMirror = 'cf';
  let currentInstallOs = 'win';
  let currentWebCmd = 'open';
  let currentDemo = 'sync';
  let currentDemoCli = 'agy';
  let currentDemoOs = 'win';
  let currentArchMode = 'relay';
  let demoPaused = false;
  let demoTimers = [];
  let demoRunSeq = 0;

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
      'hero.badge': '{version} · 桌面终端 × Web 工作台 × Android · 4 大 AI CLI',
      'hero.title': '把桌面终端与 AI 对话，装进口袋。<span>离开工位，思路不断线。</span>',
      'hero.lede': '零入侵镜像本机终端，浏览器与手机端原生接力 <code>agy</code>、<code>Claude Code</code>、<code>Codex</code> 与 <code>pi</code>。纯本地免装 App 即可用 Web 工作台，内置<b>官方零信任 E2EE 公网中转</b>（免自建服务器）与 <b>P2P 局域网直连加速</b>，亦支持自建中转与内置 Tailscale。',
      'cta.dlAndroid': 'Android 客户端 {version}（扫码 · CF 加速）',
      'cta.dlWinCf': 'Windows 服务端 {version}（CF 加速）',
      'cta.dlAllGh': '全部平台包 / SHA256（GitHub Releases）',
      'cta.dlAllCf': '全部平台包 / SHA256（CF 加速）',
      'install.web': 'Web & 连接',
      'install.webOpen': '打开工作台',
      'install.webTerm': '原始终端',
      'install.webLogin': '公网中转登录',
      'install.webLan': '局域网访问',
      'install.relay': '自建 Relay',
      'hero.meta': 'MITNC-1.1 开源协议 · Windows / macOS / Linux 零依赖单文件 + Web 工作台 + 原生 Android · <a href="https://github.com/kegechen/iflyterm/releases/latest" target="_blank" rel="noopener noreferrer">官方签名与 SHA256SUMS 校验</a>',
      'demo.tabSync': '输入 agy · 三端实时同步',
      'demo.tabCollab': '会话角色 & 跨会话协同',
      'demo.tabReview': '待确认审批 & 跨端发图',
      'demo.tryLabel': '点一下或在任意一端（终端 / Web / 手机）直接输入体验三端同步：',
      'demo.tryAgy': '输入 agy',
      'demo.tryClaude': '输入 claude',
      'demo.tryReply': '发一条消息',
      'demo.tryReview': '触发待确认审批',
      'demo.termPlaceholder': '键入 agy / claude / codex / pi 或任意消息回车…',
      'demo.webPlaceholder': '在 Web 输入消息或 agy / claude 回车…',
      'demo.mobilePlaceholder': '发消息三端同步…',
      'demo.runBtn': '运行 ↵',
      'mock.term': '切换终端视图',
      'mock.monitor': '监控与定时闹钟',
      'mock.role': '角色设定',
      'mock.share': '导出高清分享卡片',
      'mock.more': '更多操作',
      'mock.localPath': '选本机路径（零上传）',
      'mock.image': '添加图片',
      'mock.attach': '附件',
      'mock.send': '发送',
      'mock.back': '返回列表',
      'mock.p2p': 'P2P 局域网直连',
      'mock.quote': '引用',
      'mock.copy': '复制',
      'mock.shareCard': '分享',
      'demo.pause': '暂停',
      'demo.resume': '继续',
      'demo.replay': '重播',
      'exp.eyebrow': '{version} 旗舰特性 · 全端体验',
      'exp.title': '不只是镜像终端，而是重塑多 Agent 协同工作台。',
      'exp.sub': '桌面保持原有工作流不动，Web 工作台与原生 Android 同步提供三端实时联动、角色边界、5 态感知与零上传本地路径直选。',
      'exp.c1Title': '三端实时同步 & 浏览器接力',
      'exp.c1Desc': '桌面终端 × Web 对话工作台 × Android 毫秒级同步，桌面 CLI 原工作流零侵入；支持手机端一键<b>「在浏览器中继续对话」</b>与顺滑 xterm.js 原始终端视图。',
      'exp.c2Title': '会话角色与可控边界',
      'exp.c2Desc': '内置<b>话事人 / 架构师 / 评审官 / 研发</b> 4 预设与自定义角色，基础提示词可编辑并一键恢复默认；支持临时附加约束、<code>#xxxx</code> 跨会话协同与可选 <code>guard_write</code> 写保护。',
      'exp.c3Title': '5 态感知 & 定时闹钟监控',
      'exp.c3Desc': '主会话、子 Agent 与后台任务统一 <b>5 态感知</b>（运行中 / 待确认 / 等待中 / 空闲 / 异常），实时展示 Context Token、脉冲日志与活跃<b>定时任务倒计时</b>胶囊。',
      'exp.c4Title': '零上传选路径 & 跨端引用发图',
      'exp.c4Desc': '本机 <code>127.0.0.1</code> 原生弹窗<b>零上传直选文件/目录路径</b>、切换会话自动保留草稿附件；支持手机拍图直传终端与跨端选中文本引用卡片。',
      'exp.c5Title': '4 大终端 AI CLI 原生接力',
      'exp.c5Desc': '原生接力 <code>agy</code>、<code>Claude Code</code>、<code>Codex</code> 与 <code>pi</code>：统一品牌图标、一键新建会话与自动历史接管，提供实时 <code>/</code> 命令补全与多主机 &lt;50ms 热切。',
      'exp.c6Title': 'P2P 局域网加速 & 高清分享卡',
      'exp.c6Desc': '同局域网自动触发 <b>P2P QUIC mTLS 直连降延迟</b>；长对话一键生成深浅主题<b>高清 PNG 分享卡</b>，支持文件/代码单击直开预览、断点下载与 OpenPeon 独立语音播报。',
      'relay.badge': '官方零信任 E2EE 中转 · 免自建 / 无需 VPN',
      'relay.title': '内置官方公网 E2EE 中转：一行命令跨网直连，中继节点零明文可见。',
      'relay.desc': '无需自己买 VPS 或部署中继——首次运行按提示完成 GitHub 授权即可签发个人 Ed25519 通行证（支持多主机绑定、每周后台静默自动续期与手机端随时解绑管理）。中继仅为不可信哑管道，手机与电脑直建 <b>TLS 1.3 双向 SPKI 指纹钉扎 mTLS</b>，同局域网更会自动触发 <b>P2P QUIC mTLS 直连加速</b>，并完整保留 <code>--relay-url</code> 自建单文件 <code>tailterm-relay</code> 能力。',
      'relay.cmdLabel': '电脑端一键开启官方公网 E2EE 配对（首次自动引导授权）',
      'relay.p1': '<b>开箱即用 · 多主机随行：</b>GitHub 授权获取个人通行证，新电脑支持手机扫码免浏览器秒批，手机端随时解绑管理',
      'relay.p2': '<b>零明文泄露 · 自动 P2P 加速：</b>公网中继仅转发密文帧，同局域网自动切换 P2P QUIC mTLS 直连，<code>devices revoke</code> 毫秒级吊销',
      'relay.p3': '<b>高清浏览器扫码 · 完整保留自建：</b>小屏终端自动弹浏览器高清 SVG 二维码（<code>--browser-qr</code>），支持 <code>--relay-url</code> 自建节点',
      'web.eyebrow': 'Web 工作台与连接指南',
      'web.title': '浏览器零安装直连，三种连接按需选择。',
      'web.sub': '不装手机 App、不做配对也能在电脑浏览器里直接使用完整 Web 对话工作台；需要跨网远控时，三种连接方式一目了然。',
      'web.pill': 'Web 对话工作台 · 纯本地免装 App',
      'web.wbTitle': '安装即得桌面 Web 工作台，手机浏览器无缝接力',
      'web.wbDesc': '安装脚本支持 <code>-Mode none</code> / <code>--mode none</code> 纯本地部署，无需配对手机即可常驻守护并在浏览器中管理全部 AI 会话与终端。',
      'web.p1': '<b>一条命令直达目标视图：</b><code>iflyterm url --open</code> 直开对话工作台，<code>--terminal</code> 切原始终端，<code>--current</code> 定位当前会话，<code>--no-token</code> 生成脱敏链接。',
      'web.p2': '<b>局域网安全放行：</b>默认仅监听本机回环 + Token 鉴权防越权；需同网段设备访问时按需启用 <code>iflyterm web --bind 0.0.0.0 --allow-lan</code>（严格仅放行私网）。',
      'web.p3': '<b>零上传选路径 &amp; 跨端无缝接力：</b>本机 <code>127.0.0.1</code> 支持原生弹窗零上传直插文件/目录路径、跨会话保留草稿附件，并与手机端「在浏览器中继续对话」无缝接力。',
      'web.cmdPanelTitle': 'Web 工作台高频命令（点击一键复制）',
      'web.cmd1Label': '启动后台守护',
      'web.cmd2Label': '一键打开 Web 对话工作台',
      'web.cmd3Label': '切换原始终端视图',
      'web.cmd4Label': '精准定位当前会话',
      'web.cmd5Label': '输出脱敏链接（隐藏 Token）',
      'web.cmd6Label': '局域网安全访问（仅放行私网）',
      'act.eyebrow': '三种连接方式',
      'act.m1Badge': '01 · 本地与局域网直连',
      'act.m1Title': '纯本地直用与局域网直连',
      'act.m1Desc': '安装脚本支持 <code>-Mode none</code> / <code>--mode none</code> 纯本地部署，免配对直开 Web 工作台；同局域网设备开启 <code>--allow-lan</code> 并运行 <code>iflyterm pair --direct</code> 即可零跳直连。',
      'act.m1Cmd1Label': '一键打开本机 Web 工作台',
      'act.m1Cmd2Label': '局域网直连配对',
      'act.m2Badge': '02 · 官方公网 E2EE 中转',
      'act.m2Title': '官方公网 E2EE 中转连接',
      'act.m2Desc': '运行 <code>iflyterm relay login</code>（或 <code>iflyterm pair --relay --wait</code>），前往 <code>auth.ifly.qzz.io/authorize</code> 完成 GitHub 授权即可跨网端到端加密连接；同局域网自动切换 <b>P2P QUIC mTLS 直连加速</b>。',
      'act.m2Cmd1Label': '公网中转登录',
      'act.m2Cmd2Label': '开启公网 E2EE 配对',
      'act.m2Link': '打开 GitHub 授权页 →',
      'act.m3Badge': '03 · Tailscale 与自建中转',
      'act.m3Title': '内置 Tailscale 与自建私有中转',
      'act.m3Desc': '运行 <code>iflyterm pair</code> 接入内置 Tailscale，或自建开源 <code>tailterm-relay</code> 私有中继；小屏终端自动弹出浏览器高清 SVG 二维码（<code>--browser-qr</code>）。',
      'act.m3Cmd1Label': '内置 Tailscale / 浏览器高清码',
      'act.m3Cmd2Label': '连接自建私有中转',
      'act.tipHtml': '<b>配对与加速小贴士：</b><code>iflyterm pair</code> 在小屏终端下会自动弹出浏览器高清 SVG 二维码（也可显式传 <code>--browser-qr</code>）；手机与电脑同处局域网时自动触发 <b>P2P QUIC mTLS 直连加速</b>，无需手动切换路线。',
      'tr.eyebrow': '三种连接模式',
      'tr.title': '公网、Tailscale、局域网，每台主机独立选用。',
      'tr.sub': '无需改变电脑网络环境：家里电脑走零信任公网中转，公司内网机器走内置 Tailscale，同一 Wi-Fi 下自动触发 P2P 加速或局域网直连。',
      'tr.modeRelay': '零信任 E2EE 中转',
      'tr.modeTsnet': '内置 Tailscale (tsnet)',
      'tr.modeDirect': '局域网 / 反代直连',
      'sec.eyebrow': '安全与工程细节',
      'sec.title': '为长期日常使用打磨每一处边界。',
      'sec.sub': '把你的开发机暴露给手机不是小事——从密码学钉扎、文件下载防护到自升级强校验，每一层默认按 Fail-Closed 设计。',
      'sec.f1Title': '指纹钉扎与 MITM 变更告警',
      'sec.f1Desc': '配对时核对电脑 64 位 SPKI 公钥指纹并本地钉扎；若相同节点 ID 出现指纹变化立即弹出高危警告，阻断中间人冒充。',
      'sec.f2Title': '一行命令全自动安装与交互引导',
      'sec.f2Desc': 'Go 纯静态编译，覆盖 Win/macOS/Linux；一行命令通过 Cloudflare 加速下载并校验 SHA-256，支持纯本地 <code>-Mode none</code> / <code>--mode none</code>，或交互选择中转 / Tailscale / 局域网直连并自动托管后台服务。',
      'sec.f3Title': '文件传输纵深防护',
      'sec.f3Desc': '下载接口拦截 <code>.ssh</code>、<code>.aws</code>、<code>.env</code>、密钥与符号链接逃逸，防 FIFO 阻塞与 TOCTOU；图片上传按魔数严控格式并自动定期清理。',
      'sec.f4Title': '全端三级加速自升级 + 强校验',
      'sec.f4Desc': '手机与电脑服务端均支持 Cloudflare 优先加速与自动降级；电脑服务端强制验证 <b>Ed25519 签名（<code>.sig</code>）</b>与 SHA-256 并支持下次启动自动切换，Android 端校验 SHA-256 与官方 APK 签名。',
      'sec.f5Title': '克制统一的深浅主题卡片',
      'sec.f5Desc': '浅色/深色/跟随系统一键切换，全应用零原生割裂弹窗，统一底部卡片交互；公网短时抖动原地静默重连不打扰。',
      'sec.f6Title': '全开源与自动化正式构建',
      'sec.f6Desc': '服务端、中继与 Android 源码全部 MITNC-1.1 开源；GitHub Actions 自动跑三端 -race 单测、编 16KB 页对齐 .so 并签署正式 APK。',
      'cta.title': '离开工位，不中断每一次构建与对话。',
      'cta.desc': '完全开源，MITNC-1.1 协议，支持本机 Web 工作台免装 App 直用，也可扫码装上 Android 随时连上主力开发机。',
      'cta.finalQr': '扫码下载 Android APK',
      'cta.finalRepo': 'GitHub 仓库',
      'friend.eyebrow': '友情链接 · 姊妹项目',
      'friend.desc': '一个协助码，让 AI Agent (MCP)、Web 端与 SSH 加密直达任意远端主机，支持低延迟远程协助与桌面调试。',
      'friend.cta': '前往了解 →',
      'footer.copy': 'iFlyTerm · MITNC-1.1 License · © 2026 kegechen',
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
      'hero.badge': '{version} · Desktop Terminal × Web Workbench × Android · 4 AI CLIs',
      'hero.title': 'Carry your desktop terminal & AI chats.<span>Never lose momentum away from your desk.</span>',
      'hero.lede': 'Zero-intrusion terminal mirroring across browser and Android for <code>agy</code>, <code>Claude Code</code>, <code>Codex</code>, and <code>pi</code>. Run the local Web Workbench without installing any app, or connect remotely via the built-in <b>Official Zero-Trust E2EE Relay</b> with automatic <b>P2P LAN QUIC acceleration</b>.',
      'cta.dlAndroid': 'Android App {version} (QR · Cloudflare)',
      'cta.dlWinCf': 'Windows Server {version} (Cloudflare)',
      'cta.dlAllGh': 'All Platforms / SHA256 (GitHub Releases)',
      'cta.dlAllCf': 'All Platforms / SHA256 (Cloudflare)',
      'install.web': 'Web & Connect',
      'install.webOpen': 'Open Web',
      'install.webTerm': 'Raw Terminal',
      'install.webLogin': 'Public Relay',
      'install.webLan': 'LAN Access',
      'install.relay': 'Self-Host Relay',
      'hero.meta': 'MITNC-1.1 Open Source · Zero-dependency Go binaries (Win/macOS/Linux) + Web Workbench + Native Android · <a href="https://github.com/kegechen/iflyterm/releases/latest" target="_blank" rel="noopener noreferrer">Official Signed &amp; SHA256SUMS</a>',
      'demo.tabSync': 'Type agy · 3-Screen Sync',
      'demo.tabCollab': 'Session Roles & Cross-Session Sync',
      'demo.tabReview': 'Approval Gate & Cross-Device Media',
      'demo.tryLabel': 'Click a trigger or type in any screen (Terminal / Web / Mobile) to sync all 3:',
      'demo.tryAgy': 'Run agy',
      'demo.tryClaude': 'Run claude',
      'demo.tryReply': 'Send a message',
      'demo.tryReview': 'Trigger Approval',
      'demo.termPlaceholder': 'Type agy / claude / codex / pi or a message…',
      'demo.webPlaceholder': 'Type in Web or run agy / claude…',
      'demo.mobilePlaceholder': 'Message to sync all 3…',
      'demo.runBtn': 'Run ↵',
      'mock.term': 'Switch to Terminal',
      'mock.monitor': 'Monitor & Timers',
      'mock.role': 'Session Role',
      'mock.share': 'Share PNG Card',
      'mock.more': 'More Actions',
      'mock.localPath': 'Pick Local Path (Zero-Upload)',
      'mock.image': 'Attach Image',
      'mock.attach': 'Attach',
      'mock.send': 'Send',
      'mock.back': 'Back to List',
      'mock.p2p': 'P2P LAN Direct',
      'mock.quote': 'Quote',
      'mock.copy': 'Copy',
      'mock.shareCard': 'Share',
      'demo.pause': 'Pause',
      'demo.resume': 'Resume',
      'demo.replay': 'Replay',
      'exp.eyebrow': '{version} Flagship Features · Cross-Device',
      'exp.title': 'More than mirrored terminals—a multi-agent workbench.',
      'exp.sub': 'Keep your desktop CLI untouched while Web and Android deliver 3-screen sync, role guardrails, 5-state telemetry, and zero-upload local path picking.',
      'exp.c1Title': '3-Screen Live Sync & Browser Handoff',
      'exp.c1Desc': 'Millisecond sync across Desktop Terminal, Web Workbench, and Android with zero CLI intrusion—hand off mobile sessions via <b>Continue in Browser</b> or switch to smooth xterm.js PTY.',
      'exp.c2Title': 'Session Roles & Controlled Guardrails',
      'exp.c2Desc': 'Four built-in presets (<b>Coordinator / Architect / Reviewer / Engineer</b>) plus custom roles, editable preset prompts with one-click reset, <code>#xxxx</code> cross-session sync, and optional <code>guard_write</code> protection.',
      'exp.c3Title': '5-State Telemetry & Live Countdown Timers',
      'exp.c3Desc': 'Unified <b>5-state awareness</b> (Running / Approval / Waiting / Idle / Error) across main sessions, subagents, and background tasks, with Context Token readouts, pulse logs, and live <b>timer countdowns</b>.',
      'exp.c4Title': 'Zero-Upload Path Picker & Cross-Device Media',
      'exp.c4Desc': 'Local <code>127.0.0.1</code> opens the native picker to insert file/folder paths without uploading, keeps per-session draft attachments, sends phone screenshots to PTY, and supports quote cards.',
      'exp.c5Title': '4 Terminal AI CLIs, Native Sync',
      'exp.c5Desc': 'First-class support for <code>agy</code>, <code>Claude Code</code>, <code>Codex</code>, and <code>pi</code>—with unified CLI icons, one-click launcher, history takeover, <code>/</code> completion, and &lt;50ms multi-host swap.',
      'exp.c6Title': 'P2P LAN Acceleration & HD Share Cards',
      'exp.c6Desc': 'Automatic <b>P2P QUIC mTLS direct boost</b> on shared Wi-Fi, one-tap Light/Dark <b>HD PNG Share Cards</b>, in-app file/code preview, resumable HTTP Range downloads, and OpenPeon voice alerts.',
      'relay.badge': 'Official Zero-Trust E2EE Relay · No VPS/VPN',
      'relay.title': 'Built-in public E2EE relay: one command across any network, zero plaintext visibility.',
      'relay.desc': 'No VPS required—authorize with GitHub on first run to issue your personal Ed25519 passport (multi-host binding, weekly silent auto-renewal, one-tap mobile host management). The relay stays an untrusted dumb pipe while phone and PC negotiate <b>TLS 1.3 mutual SPKI-pinned mTLS</b> with automatic <b>P2P QUIC mTLS LAN boost</b>, and <code>--relay-url</code> self-hosting remains supported.',
      'relay.cmdLabel': 'Start official public E2EE pairing (auto-prompts first-time GitHub auth)',
      'relay.p1': '<b>Zero-Config Multi-Host:</b> Sign in with GitHub once; approve additional PCs by scanning in-app QR and manage hosts anytime from mobile',
      'relay.p2': '<b>Zero Plaintext · Auto P2P Boost:</b> Public relay forwards only ciphertext frames and auto-upgrades to P2P QUIC mTLS on the same LAN; revoke phones via <code>devices revoke</code>',
      'relay.p3': '<b>HD Browser QR &amp; Self-Hosting:</b> Auto-opens crisp browser SVG QR on small terminals (<code>--browser-qr</code>); point <code>--relay-url</code> to your own relay anytime',
      'web.eyebrow': 'Web Workbench & Connection Guide',
      'web.title': 'Browser-ready out of the box, three effortless ways to connect.',
      'web.sub': 'Run the full Web Chat Workbench locally with zero mobile app or pairing required—and pick the connection path that fits when you need remote access.',
      'web.pill': 'Web Chat Workbench · Local-First, No App Needed',
      'web.wbTitle': 'Instant desktop Web Workbench with seamless mobile browser handoff',
      'web.wbDesc': 'Installers support <code>-Mode none</code> / <code>--mode none</code> for pure local setup—run the background daemon and manage every AI session and terminal right from your browser.',
      'web.p1': '<b>One command to any view:</b> <code>iflyterm url --open</code> opens Chat, <code>--terminal</code> opens raw PTY, <code>--current</code> jumps to the active session, and <code>--no-token</code> prints a redacted URL.',
      'web.p2': '<b>Safe LAN opt-in:</b> Bound to loopback + token auth by default; expose safely to private LAN devices with <code>iflyterm web --bind 0.0.0.0 --allow-lan</code> (RFC1918 private networks only).',
      'web.p3': '<b>Zero-upload picker &amp; cross-device handoff:</b> Local <code>127.0.0.1</code> inserts native file/folder paths without uploading, keeps per-session drafts &amp; attachments, and hands off seamlessly via "Continue in Browser".',
      'web.cmdPanelTitle': 'Web Workbench Quick Commands (One-Click Copy)',
      'web.cmd1Label': 'Start local Web daemon',
      'web.cmd2Label': 'Open Web Chat Workbench',
      'web.cmd3Label': 'Open raw terminal view',
      'web.cmd4Label': 'Jump to current session',
      'web.cmd5Label': 'Print redacted URL (no token)',
      'web.cmd6Label': 'Enable safe LAN access (private net only)',
      'act.eyebrow': 'Three Connection Paths',
      'act.m1Badge': '01 · Local & LAN Direct',
      'act.m1Title': 'Local Workbench & LAN Direct',
      'act.m1Desc': 'Use <code>-Mode none</code> / <code>--mode none</code> for pure local browser sessions without pairing; on local Wi-Fi, opt in to <code>--allow-lan</code> and run <code>iflyterm pair --direct</code> for zero-hop direct access.',
      'act.m1Cmd1Label': 'Open local Web Workbench',
      'act.m1Cmd2Label': 'Direct LAN pairing',
      'act.m2Badge': '02 · Official E2EE Relay',
      'act.m2Title': 'Official Public E2EE Relay',
      'act.m2Desc': 'Run <code>iflyterm relay login</code> (or <code>iflyterm pair --relay --wait</code>) and authorize with GitHub at <code>auth.ifly.qzz.io/authorize</code> for end-to-end encrypted remote access, with auto <b>P2P QUIC mTLS LAN acceleration</b>.',
      'act.m2Cmd1Label': 'Public relay login',
      'act.m2Cmd2Label': 'Start public E2EE pairing',
      'act.m2Link': 'Open GitHub Authorization Page →',
      'act.m3Badge': '03 · Tailscale & Self-Host',
      'act.m3Title': 'Embedded Tailscale & Self-Host Relay',
      'act.m3Desc': 'Run <code>iflyterm pair</code> to connect over embedded Tailscale, or self-host the open-source <code>tailterm-relay</code>; narrow terminals auto-open a crisp browser SVG QR (<code>--browser-qr</code>).',
      'act.m3Cmd1Label': 'Embedded Tailscale / Browser SVG QR',
      'act.m3Cmd2Label': 'Connect to self-hosted relay',
      'act.tipHtml': '<b>Pairing &amp; Speed Tip:</b> <code>iflyterm pair</code> auto-opens a crisp browser SVG QR on narrow terminals (<code>--browser-qr</code>), and devices on the same LAN automatically trigger <b>P2P QUIC mTLS direct acceleration</b>.',
      'tr.eyebrow': 'Three Transport Modes',
      'tr.title': 'Public Relay, Embedded Tailscale, or LAN—chosen per host.',
      'tr.sub': 'Match every machine to its network: zero-trust relay for home workstations, embedded tsnet for private tailnets, or auto P2P / direct LAN on local Wi-Fi.',
      'tr.modeRelay': 'Zero-Trust E2EE Relay',
      'tr.modeTsnet': 'Embedded Tailscale (tsnet)',
      'tr.modeDirect': 'LAN / Reverse Proxy',
      'sec.eyebrow': 'Security & Craft',
      'sec.title': 'Engineered fail-closed for daily developer machines.',
      'sec.sub': 'From cryptographic fingerprint pinning to file-transfer sandboxing and verified self-updates, every boundary is hardened by default.',
      'sec.f1Title': 'SPKI Pinning & MITM Change Alerts',
      'sec.f1Desc': 'Verify and pin the host 64-hex Ed25519 SPKI fingerprint on pairing; any unexpected fingerprint change on the same node triggers a high-severity warning.',
      'sec.f2Title': 'One-Line Auto Installer & Setup Wizard',
      'sec.f2Desc': 'Static Go binaries for Windows, macOS, and Linux: one command downloads via Cloudflare with SHA-256 verification, supports local-only <code>-Mode none</code> / <code>--mode none</code>, or configures Relay, Tailscale, and LAN Direct daemons automatically.',
      'sec.f3Title': 'Hardened File & Image Transfers',
      'sec.f3Desc': 'Downloads block <code>.ssh</code>, <code>.aws</code>, <code>.env</code>, symlink escapes, FIFOs, and TOCTOU; image uploads enforce raster magic bytes and automatic retention pruning.',
      'sec.f4Title': 'Verified Full-Stack Self-Updates',
      'sec.f4Desc': 'Both Android and desktop servers use Cloudflare-first 3-tier mirrors: desktop daemons enforce Fail-Closed <b>Ed25519 (<code>.sig</code>)</b> + SHA-256 verification and stage updates silently, while Android verifies SHA-256 and official APK signing.',
      'sec.f5Title': 'Unified DayNight Sheet UI',
      'sec.f5Desc': 'System, Light, and Dark themes with zero jarring native AlertDialogs; brief network blips reconnect quietly in place without intrusive popups.',
      'sec.f6Title': '100% Open Source & Signed CI',
      'sec.f6Desc': 'Server, relay, and Android app under MITNC-1.1; GitHub Actions runs 3-OS -race tests, builds 16KB-aligned libtsnetbridge.so, and signs every official APK.',
      'cta.title': 'Step away from your desk. Stay in flow.',
      'cta.desc': '100% open source under MITNC-1.1. Launch the local Web Workbench immediately or scan to install the Android app.',
      'cta.finalQr': 'Scan to Download Android APK',
      'cta.finalRepo': 'GitHub Repo',
      'friend.eyebrow': 'Sister Project · Friend Link',
      'friend.desc': 'One assist code to connect AI Agents (MCP), online Web console, and SSH to any remote machine with low-latency desktop debugging.',
      'friend.cta': 'Explore →',
      'footer.copy': 'iFlyTerm · MITNC-1.1 License · © 2026 kegechen',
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

  const WEB_QUICK_CMDS = {
    open: 'iflyterm url --open',
    term: 'iflyterm url --terminal --open',
    login: 'iflyterm relay login',
    lan: 'iflyterm web --bind 0.0.0.0 --allow-lan'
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
    const isWeb = os === 'web';
    const subbar = document.getElementById('installWebSubbar');
    if (subbar) subbar.hidden = !isWeb;
    const codeEl = document.getElementById('installCmd');
    if (codeEl) {
      codeEl.textContent = isWeb
        ? (WEB_QUICK_CMDS[currentWebCmd] || WEB_QUICK_CMDS.open)
        : (INSTALL_CMDS[os] || INSTALL_CMDS.win);
    }
    document.querySelectorAll('[data-install-os]').forEach((b) => {
      const active = b.getAttribute('data-install-os') === os;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-web-cmd]').forEach((b) => {
      const active = b.getAttribute('data-web-cmd') === currentWebCmd;
      b.classList.toggle('active', active);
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

  // --- Interactive Live 3-Screen Promo Stage (Terminal × Web × Android) ---
  const OS_META = {
    win: { host: 'WIN11-WORK · ConPTY', prompt: 'PS D:\\src\\app>', miniPrompt: 'PS>' },
    mac: { host: 'MacBook-M3 · POSIX PTY', prompt: 'dev@macbook ~/app %', miniPrompt: '%' },
    linux: { host: 'ubuntu-arm64 · POSIX PTY', prompt: 'dev@arm64:~/app$', miniPrompt: '$' }
  };

  const CLI_META = {
    agy: { cmd: 'agy', label: 'Antigravity CLI', dot: '#3b82f6', shortId: '#3e11', titleZh: 'QUIC 握手排查', titleEn: 'QUIC Handshake', roleZh: '话事人', roleEn: 'Lead' },
    claude: { cmd: 'claude', label: 'Claude Code', dot: '#d97706', shortId: '#5a24', titleZh: '架构重构方案', titleEn: 'Arch Refactor', roleZh: '架构师', roleEn: 'Architect' },
    codex: { cmd: 'codex', label: 'Codex CLI', dot: '#10b981', shortId: '#8c09', titleZh: '代码变更评审', titleEn: 'Diff Review', roleZh: '评审官', roleEn: 'Reviewer' },
    pi: { cmd: 'pi', label: 'pi Agent', dot: '#8b5cf6', shortId: '#b412', titleZh: '构建脚本优化', titleEn: 'Build Script', roleZh: '研发', roleEn: 'Engineer' }
  };

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderDemoToolCardHtml({ name, cmd, duration, outputLines, defaultOpen = false, lang = 'zh' }) {
    const open = !!defaultOpen;
    const hint = lang === 'zh' ? '点击展开/收起工具输出' : 'Click to expand/collapse output';
    const preText = `$ ${cmd}\n${outputLines.join('\n')}`;
    return `<div class="demo-tool-card" data-open="${open ? 'true' : 'false'}">`
      + `<button type="button" class="demo-tool-head" data-toggle-tool aria-expanded="${open ? 'true' : 'false'}" title="${escapeHtml(hint)}">`
      + `<span class="demo-tool-ok" aria-hidden="true">✓</span>`
      + `<span class="demo-tool-name">${escapeHtml(name)}</span>`
      + `<code class="demo-tool-summary">${escapeHtml(cmd)}</code>`
      + `<span class="demo-tool-dur">${escapeHtml(duration)}</span>`
      + `<span class="demo-tool-chev" aria-hidden="true">${open ? '▾' : '▸'}</span>`
      + `</button>`
      + `<div class="demo-tool-body"${open ? '' : ' hidden'}>`
      + `<pre class="demo-tool-pre">${escapeHtml(preText)}</pre>`
      + `</div></div>`;
  }

  function renderMsgFooterHtml(lang, compact = false) {
    const d = I18N[lang] || I18N.zh;
    const quoteTip = escapeHtml(d['mock.quote']);
    const copyTip = escapeHtml(d['mock.copy']);
    const shareTip = escapeHtml(d['mock.shareCard']);
    const labelHtml = (txt) => (compact ? '' : `<span>${txt}</span>`);
    return `<div class="m-msg-footer${compact ? ' is-compact' : ''}">`
      + `<span class="m-msg-time">15:42</span>`
      + `<div class="m-msg-actions" aria-label="Message actions">`
      + `<button type="button" class="m-msg-ico" title="${quoteTip}" aria-label="${quoteTip}">`
      + `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 8H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2.5v1.5a2.5 2.5 0 0 1-2.5 2.5M19.5 8H16a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2.5v1.5a2.5 2.5 0 0 1-2.5 2.5"/></svg>`
      + labelHtml(quoteTip)
      + `</button>`
      + `<button type="button" class="m-msg-ico" title="${copyTip}" aria-label="${copyTip}">`
      + `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
      + labelHtml(copyTip)
      + `</button>`
      + `<button type="button" class="m-msg-ico" title="${shareTip}" aria-label="${shareTip}">`
      + `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.4"/><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="19" r="2.4"/><path d="m8.2 13.2 7.6 4.5M15.8 6.3 8.2 10.8"/></svg>`
      + labelHtml(shareTip)
      + `</button>`
      + `</div></div>`;
  }

  function renderWebSidebarHtml(cliKey, mode, lang) {
    const zh = lang === 'zh';
    const c = CLI_META[cliKey] || CLI_META.agy;
    const title1 = zh ? c.titleZh : c.titleEn;
    const role1 = zh ? c.roleZh : c.roleEn;
    const title2 = zh ? 'Android 客户端' : 'Android App';
    const role2 = zh ? '研发' : 'Dev';
    const title3 = zh ? '服务端守护' : 'Server Daemon';
    const role3 = zh ? '架构师' : 'Arch';
    const state1 = mode === 'review' ? (zh ? '待确认' : 'Approval') : (zh ? '运行中' : 'Live');
    const state1Cls = mode === 'review' ? 'ws-warn-tag' : 'ws-live-tag';
    return `
      <div class="ws-card active">
        <div class="ws-card-top"><span class="ws-cli-dot" style="background:${c.dot}"></span><b>${c.shortId}</b><span class="ws-sid">${escapeHtml(title1)}</span></div>
        <div class="ws-card-meta"><span class="role-pill-mini role-amber">${escapeHtml(role1)}</span><span class="${state1Cls}">● ${escapeHtml(state1)}</span></div>
      </div>
      <div class="ws-card ${mode === 'collab' ? 'peer-hi' : ''}">
        <div class="ws-card-top"><span class="ws-cli-dot" style="background:#0ea5e9"></span><b>#7001</b><span class="ws-sid">${escapeHtml(title2)}</span></div>
        <div class="ws-card-meta"><span class="role-pill-mini role-sky">${escapeHtml(role2)}</span><span class="ws-idle-tag">${mode === 'collab' ? (zh ? '● 协同中' : '● Synced') : (zh ? '空闲' : 'Idle')}</span></div>
      </div>
      <div class="ws-card">
        <div class="ws-card-top"><span class="ws-cli-dot" style="background:#6366f1"></span><b>#69d1</b><span class="ws-sid">${escapeHtml(title3)}</span></div>
        <div class="ws-card-meta"><span class="role-pill-mini role-indigo">${escapeHtml(role3)}</span><span class="ws-idle-tag">${zh ? '空闲' : 'Idle'}</span></div>
      </div>`;
  }

  function buildDemoSteps(mode, os, lang, cliKey) {
    const c = CLI_META[cliKey] || CLI_META.agy;
    const zh = lang === 'zh';
    const title = zh ? c.titleZh : c.titleEn;
    const role = zh ? c.roleZh : c.roleEn;

    if (mode === 'sync') {
      const userPrompt = zh
        ? '排查下 QUIC 局域网握手延迟，并确认路由单测通过'
        : 'Inspect LAN QUIC handshake latency and verify router tests';
      const aiReply = zh
        ? '已定位完成：同局域网自动触发 <b>P2P QUIC mTLS</b> 后，首包 RTT 从 38ms 降至 <b>4.2ms</b>，三端 WebSocket 实时同步无感知切换。'
        : 'Root cause confirmed: auto <b>P2P QUIC mTLS</b> drops LAN RTT from 38ms to <b>4.2ms</b> with seamless 3-screen sync.';
      const readToolWeb = renderDemoToolCardHtml({
        name: 'read_file',
        cmd: 'server/router.go (L42-L58)',
        duration: '0.1s',
        outputLines: [
          '42: func (r *Router) DialPreferred(ctx context.Context) error {',
          '43:     return r.dialLANQuicWithFallback(ctx, 180*time.Millisecond)'
        ],
        defaultOpen: false,
        lang
      });
      const testToolWeb = renderDemoToolCardHtml({
        name: 'run_command',
        cmd: 'go test ./server -run TestSync',
        duration: '0.4s',
        outputLines: [
          'ok  iflyterm/server  0.42s',
          'PASS · P2P LAN RTT=4.2ms (relay=38ms)'
        ],
        defaultOpen: true,
        lang
      });
      const testToolMobile = renderDemoToolCardHtml({
        name: 'run_command',
        cmd: 'go test ./server -run TestSync',
        duration: '0.4s',
        outputLines: [
          'ok  iflyterm/server  0.42s',
          'PASS · P2P LAN RTT=4.2ms'
        ],
        defaultOpen: false,
        lang
      });
      return {
        title,
        shortId: c.shortId,
        role,
        webState: zh ? '运行中' : 'Live',
        phoneState: zh ? '运行中' : 'Running',
        rightHost: zh ? 'P2P 局域网加速' : 'P2P LAN Boost',
        typeCmd: c.cmd,
        steps: [
          { side: 'left', delay: 520, html: `<span class="t-green">✓</span> <span class="t-strong">${c.label}</span> <span class="t-muted">ready · ${c.shortId} · ${escapeHtml(role)}</span>` },
          { side: 'left', delay: 740, html: `<span class="t-accent">⇄</span> <span class="t-muted">${zh ? '已同步至 Web (127.0.0.1:7681) 与 Android (P2P QUIC)' : 'Synced to Web (127.0.0.1:7681) & Android (P2P QUIC)'}</span>` },
          { side: 'web', delay: 860, html: `<div class="m-user">${userPrompt}</div>` },
          { side: 'right', delay: 900, html: `<div class="m-user">${userPrompt}</div>` },
          { side: 'left', delay: 1120, html: `<div class="t-box t-box-accent"><span class="t-accent">● run_command</span> go test ./server -run TestSync<br><span class="t-green">ok</span>  iflyterm/server  0.42s</div>` },
          { side: 'web', delay: 1240, html: readToolWeb },
          { side: 'web', delay: 1380, html: testToolWeb },
          { side: 'right', delay: 1340, html: testToolMobile },
          { side: 'web', delay: 1680, html: `<div class="m-ai">${aiReply}<div class="m-mini-stat"><span>Relay: 38ms</span><span class="t-green">P2P LAN: 4.2ms</span><span>E2EE ✓</span></div>${renderMsgFooterHtml(lang, false)}</div>` },
          { side: 'right', delay: 1760, html: `<div class="m-ai">${aiReply}${renderMsgFooterHtml(lang, true)}</div>` }
        ]
      };
    }

    if (mode === 'collab') {
      const msg = zh
        ? '派单给 <span class="code-mention">#7001</span>（研发会话）：补上虚拟 PID 兼容并跑一遍回归测试'
        : 'Dispatch to <span class="code-mention">#7001</span> (Dev session): patch virtual PID compatibility and run regression tests';
      const reply = zh
        ? '已派发协同任务 <code>[REQ-3e11-01]</code> 给 <span class="code-mention">#7001</span>，当前会话开启 <code>guard_write</code> 仅统筹评审、不改仓库代码。'
        : 'Dispatched <code>[REQ-3e11-01]</code> to <span class="code-mention">#7001</span>; <code>guard_write</code> keeps this session review-only.';
      const statusTool = renderDemoToolCardHtml({
        name: 'run_command',
        cmd: 'git status -s',
        duration: '0.2s',
        outputLines: [
          'M server/router.go',
          'M docs/USER_GUIDE.md'
        ],
        defaultOpen: false,
        lang
      });
      return {
        title,
        shortId: c.shortId,
        role: zh ? `${role} 🔒` : `${role} 🔒`,
        webState: zh ? '⚡ 与 #7001 协同' : '⚡ Synced #7001',
        phoneState: zh ? '与 #7001 协同' : 'With #7001',
        rightHost: 'E2EE · Team Sync',
        typeCmd: `${c.cmd} --role coordinator`,
        steps: [
          { side: 'left', delay: 540, html: `<span class="t-green">✓</span> <span class="t-muted">Session ${c.shortId} · Role: ${escapeHtml(role)} (guard_write)</span>` },
          { side: 'left', delay: 880, html: `<div class="t-box"><span class="t-accent">→ /api/agy/send</span> #7001 (Android Dev)<br><span class="t-muted">[ACK REQ-3e11-01] #7001 accepted task</span></div>` },
          { side: 'web', delay: 920, html: `<div class="m-user">${msg}</div>` },
          { side: 'right', delay: 980, html: `<div class="m-user">${msg}</div>` },
          { side: 'web', delay: 1320, html: statusTool },
          { side: 'right', delay: 1360, html: statusTool },
          { side: 'web', delay: 1680, html: `<div class="m-ai">${reply}<div class="m-team-chip">⚡ ${zh ? '与 #7001 协同' : 'Collaborating with #7001'}</div>${renderMsgFooterHtml(lang, false)}</div>` },
          { side: 'right', delay: 1740, html: `<div class="m-ai">${reply}<div class="m-team-chip">⚡ ${zh ? '与 #7001 协同' : 'Collaborating with #7001'}</div>${renderMsgFooterHtml(lang, true)}</div>` }
        ]
      };
    }

    // mode === 'review' (Approval Gate & Cross-Device Media / Zero-Upload Path)
    const userAttach = zh
      ? '结合这张截图与本地设计文档，发布前帮我推送 <code>release/v1.0.1</code>'
      : 'Check this screenshot and local spec, then push <code>release/v1.0.1</code>';
    const gateCmd = 'git push origin release/v1.0.1';
    return {
      title,
      shortId: c.shortId,
      role,
      webState: zh ? '⚠ 待确认' : '⚠ Approval',
      phoneState: zh ? '待确认 · 5 态' : 'Approval · 5-State',
      rightHost: zh ? 'P2P 局域网加速' : 'P2P LAN Boost',
      typeCmd: c.cmd,
      steps: [
        { side: 'web', delay: 520, html: `<div class="m-user"><div class="m-thumb-chip">📁 ./docs/USER_GUIDE.md · ${zh ? '零上传直选' : 'Zero-Upload'}</div>${userAttach}</div>` },
        { side: 'right', delay: 580, html: `<div class="m-user"><div class="m-thumb-chip">🖼️ ui_check.png · 218 KB</div>${userAttach}</div>` },
        { side: 'left', delay: 860, html: `<div class="t-box"><span class="t-accent">↳</span> ${zh ? '已注入本地路径与手机截图到当前会话' : 'Injected local path & mobile screenshot into PTY'}</div>` },
        { side: 'left', delay: 1180, html: `<div class="t-box t-box-warn"><span class="t-warn">⚠ 等待人工确认：</span><code>${gateCmd}</code><br><span class="t-muted">${zh ? '已向 Web 工作台与 Android 推送待确认卡片' : 'Approval prompt pushed to Web & Android'}</span></div>` },
        { side: 'web', delay: 1420, html: `<div class="m-gate-card"><div class="m-gate-head"><span>⚠ ${zh ? '待确认 · 高危命令审批' : 'Approval · Sensitive Command'}</span><span class="t-muted">${zh ? '5 态' : '5-State'}</span></div><div class="m-gate-cmd">$ ${gateCmd}</div><div class="m-quick-actions"><button type="button" class="m-act-pill m-act-approve" data-demo-approve="allow">${zh ? '✓ 允许执行' : '✓ Approve'}</button><button type="button" class="m-act-pill m-act-deny" data-demo-approve="deny">${zh ? '✕ 拒绝' : '✕ Deny'}</button></div></div>` },
        { side: 'right', delay: 1520, html: `<div class="m-gate-card"><div class="m-gate-head"><span>⚠ ${zh ? '待确认审批' : 'Approval Needed'}</span><span class="t-muted">00:18</span></div><div class="m-gate-cmd">$ ${gateCmd}</div><div class="m-quick-actions"><button type="button" class="m-act-pill m-act-approve" data-demo-approve="allow">${zh ? '✓ 批准' : '✓ Allow'}</button><button type="button" class="m-act-pill m-act-deny" data-demo-approve="deny">${zh ? '✕ 拒绝' : '✕ Deny'}</button></div></div>` }
      ]
    };
  }

  function clearDemoTimers() {
    demoRunSeq++;
    demoTimers.forEach((id) => clearTimeout(id));
    demoTimers = [];
  }

  function updateTryChipState(cmdKey) {
    document.querySelectorAll('[data-try-cmd]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-try-cmd') === cmdKey);
    });
  }

  function appendStageItem(side, html) {
    const targetId = side === 'left' ? 'demoLeft' : (side === 'web' ? 'demoWeb' : 'demoRight');
    const host = document.getElementById(targetId);
    if (!host) return;
    const el = document.createElement('div');
    el.className = side === 'left' ? 't-line' : 'm-item';
    el.innerHTML = html;
    host.appendChild(el);
    host.scrollTop = host.scrollHeight;
  }

  function runDemo(mode, cliOverride) {
    if (cliOverride && CLI_META[cliOverride]) currentDemoCli = cliOverride;
    currentDemo = mode;
    clearDemoTimers();

    const left = document.getElementById('demoLeft');
    const web = document.getElementById('demoWeb');
    const webSidebar = document.getElementById('demoWebSidebar');
    const right = document.getElementById('demoRight');
    const leftHost = document.getElementById('demoLeftHost');
    const rightHost = document.getElementById('demoRightHost');
    const webShortId = document.getElementById('webShortId');
    const webSessionTitle = document.getElementById('webSessionTitle');
    const webRolePill = document.getElementById('webRolePill');
    const webStatePill = document.getElementById('webStatePill');
    const hostPill = document.getElementById('phoneHostPill');
    const phoneRolePill = document.getElementById('phoneRolePill');
    const statePill = document.getElementById('phoneStatePill');
    const miniPrompt = document.getElementById('termPromptMini');
    const card = document.getElementById('stageCard');
    if (!left || !right) return;

    const mySeq = demoRunSeq;
    const meta = OS_META[currentDemoOs] || OS_META.win;
    const plan = buildDemoSteps(mode, currentDemoOs, currentLang, currentDemoCli);
    if (card) card.dataset.os = currentDemoOs;
    if (leftHost) leftHost.textContent = meta.host;
    if (rightHost) rightHost.textContent = plan.rightHost;
    if (miniPrompt) miniPrompt.textContent = meta.miniPrompt;
    if (webShortId) webShortId.textContent = plan.shortId;
    if (webSessionTitle) webSessionTitle.textContent = plan.title;
    if (webRolePill) webRolePill.textContent = plan.role;
    if (webStatePill) {
      webStatePill.textContent = plan.webState;
      webStatePill.classList.toggle('is-warn', mode === 'review');
    }
    if (hostPill) hostPill.textContent = plan.shortId;
    if (phoneRolePill) phoneRolePill.textContent = plan.role;
    if (statePill) {
      statePill.textContent = plan.phoneState;
      statePill.classList.toggle('is-warn', mode === 'review');
    }
    if (webSidebar) webSidebar.innerHTML = renderWebSidebarHtml(currentDemoCli, mode, currentLang);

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
    updateTryChipState(mode === 'sync' ? currentDemoCli : mode);

    left.innerHTML = '';
    if (web) web.innerHTML = '';
    right.innerHTML = '';

    // First line in terminal: typewriter effect for command entry (instant when paused)
    const cmdLine = document.createElement('div');
    cmdLine.className = 't-line';
    const cmdSpan = document.createElement('span');
    cmdSpan.className = 't-strong';
    cmdLine.innerHTML = `<span class="t-muted">${escapeHtml(meta.prompt)}</span> `;
    cmdLine.appendChild(cmdSpan);
    left.appendChild(cmdLine);

    if (demoPaused) {
      cmdSpan.textContent = plan.typeCmd;
      plan.steps.forEach((step) => appendStageItem(step.side, step.html));
      return;
    }

    const chars = Array.from(plan.typeCmd);
    const stepMs = Math.min(85, Math.max(24, Math.floor(380 / Math.max(1, chars.length))));
    chars.forEach((ch, idx) => {
      const t = setTimeout(() => {
        if (demoPaused || mySeq !== demoRunSeq) return;
        cmdSpan.textContent += ch;
      }, 90 + idx * stepMs);
      demoTimers.push(t);
    });

    plan.steps.forEach((step) => {
      const t = setTimeout(() => {
        if (demoPaused || mySeq !== demoRunSeq) return;
        appendStageItem(step.side, step.html);
      }, step.delay);
      demoTimers.push(t);
    });
  }

  function handleUnifiedDemoSubmit(raw, source = 'terminal') {
    const cmd = String(raw || '').trim().slice(0, 120);
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    demoPaused = false;
    updatePauseBtn();

    if (lower === 'agy' || lower === 'claude' || lower === 'codex' || lower === 'pi') {
      runDemo('sync', lower);
      return;
    }
    if (lower === 'collab') {
      runDemo('collab');
      return;
    }
    if (lower === 'review') {
      runDemo('review');
      return;
    }

    // Live interactive message echoed across Terminal × Web × Android from any input source
    const zh = currentLang === 'zh';
    const lang = currentLang;
    const text = lower === 'reply'
      ? (zh ? '顺手把 Android 端的刷新动画也对齐一下' : 'Also align the refresh animation on Android')
      : cmd;
    const safeText = escapeHtml(text);
    const c = CLI_META[currentDemoCli] || CLI_META.agy;
    const srcTag = source === 'web' ? '[Web]' : (source === 'mobile' ? '[Android]' : '');
    const termPrefix = srcTag ? `<span class="t-accent">› ${srcTag}</span>` : '<span class="t-accent">›</span>';
    const ack = zh
      ? `收到！<code>${c.cmd}</code> 已核对仓库状态，并在终端、Web 与 Android 三端实时同步。`
      : `Got it! <code>${c.cmd}</code> checked repo status and synced across Terminal, Web & Android.`;
    const quickTool = renderDemoToolCardHtml({
      name: 'run_command',
      cmd: 'git status -s',
      duration: '0.2s',
      outputLines: [
        'M server/router.go',
        'M docs/USER_GUIDE.md'
      ],
      defaultOpen: false,
      lang
    });

    const seq = demoRunSeq;
    appendStageItem('left', `${termPrefix} <span class="t-strong">${safeText}</span>`);
    appendStageItem('web', `<div class="m-user">${safeText}</div>`);
    appendStageItem('right', `<div class="m-user">${safeText}</div>`);
    const t = setTimeout(() => {
      if (seq !== demoRunSeq) return;
      appendStageItem('left', `<div class="t-box"><span class="t-accent">● run_command</span> git status -s<br><span class="t-green">✓</span> <span class="t-muted">M server/router.go · M docs/USER_GUIDE.md</span></div>`);
      appendStageItem('web', quickTool);
      appendStageItem('right', quickTool);
      appendStageItem('web', `<div class="m-ai">${ack}${renderMsgFooterHtml(lang, false)}</div>`);
      appendStageItem('right', `<div class="m-ai">${ack}${renderMsgFooterHtml(lang, true)}</div>`);
    }, 320);
    demoTimers.push(t);
    updateTryChipState(lower === 'reply' ? 'reply' : currentDemoCli);
  }

  function handleDemoApprovalAction(decision, clickedBtn) {
    if (clickedBtn && clickedBtn.disabled) return;
    const zh = currentLang === 'zh';
    const allowed = decision === 'allow';
    const stage = document.getElementById('stageCard');
    if (stage) {
      stage.querySelectorAll('[data-demo-approve]').forEach((b) => {
        b.disabled = true;
        if (b.getAttribute('data-demo-approve') === decision) {
          b.classList.add('is-chosen');
        }
      });
    }
    const webStatePill = document.getElementById('webStatePill');
    const statePill = document.getElementById('phoneStatePill');
    if (webStatePill) {
      webStatePill.textContent = allowed ? (zh ? '已批准' : 'Approved') : (zh ? '已拒绝' : 'Denied');
      webStatePill.classList.remove('is-warn');
    }
    if (statePill) {
      statePill.textContent = allowed ? (zh ? '已批准' : 'Approved') : (zh ? '已拒绝' : 'Denied');
      statePill.classList.remove('is-warn');
    }
    const sidebarStatus = document.querySelector('#demoWebSidebar .ws-card.active .ws-warn-tag');
    if (sidebarStatus) {
      sidebarStatus.className = allowed ? 'ws-live-tag' : 'ws-idle-tag';
      sidebarStatus.textContent = allowed ? (zh ? '● 运行中' : '● Live') : (zh ? '● 已拒绝' : '● Denied');
    }
    const line = allowed
      ? `<span class="t-green">✓</span> <span class="t-muted">${zh ? '远端已批准，继续执行 git push origin release/v1.0.1' : 'Approved remotely — continuing git push origin release/v1.0.1'}</span>`
      : `<span class="t-warn">✕</span> <span class="t-muted">${zh ? '远端已拒绝执行，已安全中止命令' : 'Denied remotely — command safely aborted'}</span>`;
    const bubble = allowed
      ? `<div class="m-tool"><span>✓ <b>${zh ? '已批准执行' : 'Approved'}</b> · release/v1.0.1</span><span class="t-green">OK</span></div>`
      : `<div class="m-tool"><span>✕ <b>${zh ? '已拒绝执行' : 'Denied'}</b> · ${zh ? '命令未运行' : 'Aborted'}</span><span class="t-muted">—</span></div>`;
    appendStageItem('left', line);
    appendStageItem('web', bubble);
    appendStageItem('right', bubble);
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
      zh: '<b>推荐公网模式（免自建 / 无需 VPN）：</b>内置官方零信任公网中转（GitHub 授权签发个人通行证，每周静默续期），也完整支持自建开源 <code>tailterm-relay</code>；双方在不可信中继之上直接协商 <b>TLS 1.3 双向 Ed25519 SPKI 指纹钉扎 mTLS</b> + yamux，中继节点零明文可见，同局域网自动触发 <b>P2P QUIC mTLS 直连加速</b>。',
      en: '<b>Recommended over Public Internet (No VPS/VPN):</b> Uses the built-in official zero-trust relay (GitHub-authorized personal passport with weekly silent renewal) or your own <code>tailterm-relay</code>—phone and PC negotiate end-to-end <b>TLS 1.3 mutual Ed25519 SPKI-pinned mTLS</b> over yamux with zero plaintext visibility and auto <b>P2P QUIC mTLS LAN boost</b>.'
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
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k] !== undefined) el.setAttribute('placeholder', formatCopy(dict[k]));
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const k = el.getAttribute('data-i18n-title');
      if (dict[k] !== undefined) el.setAttribute('title', formatCopy(dict[k]));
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

  document.querySelectorAll('[data-web-cmd]').forEach((b) => {
    b.addEventListener('click', () => {
      currentWebCmd = b.getAttribute('data-web-cmd') || 'open';
      updateInstallCmd('web');
    });
  });

  document.querySelectorAll('[data-demo]').forEach((b) => {
    b.addEventListener('click', () => {
      demoPaused = false;
      updatePauseBtn();
      runDemo(b.getAttribute('data-demo'));
    });
  });

  document.querySelectorAll('[data-try-cmd]').forEach((b) => {
    b.addEventListener('click', () => {
      handleUnifiedDemoSubmit(b.getAttribute('data-try-cmd'), 'terminal');
    });
  });

  const stageCardEl = document.getElementById('stageCard');
  if (stageCardEl) {
    stageCardEl.addEventListener('click', (e) => {
      const toolBtn = e.target.closest('[data-toggle-tool]');
      if (toolBtn) {
        const card = toolBtn.closest('.demo-tool-card');
        if (!card) return;
        const nextOpen = card.getAttribute('data-open') !== 'true';
        card.setAttribute('data-open', nextOpen ? 'true' : 'false');
        toolBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        const chev = toolBtn.querySelector('.demo-tool-chev');
        if (chev) chev.textContent = nextOpen ? '▾' : '▸';
        const body = card.querySelector('.demo-tool-body');
        if (body) body.hidden = !nextOpen;
        return;
      }
      const approveBtn = e.target.closest('[data-demo-approve]');
      if (approveBtn) {
        handleDemoApprovalAction(approveBtn.getAttribute('data-demo-approve'), approveBtn);
      }
    });
  }

  function wireDemoForm(formId, inputId, source) {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    if (!form || !input) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      handleUnifiedDemoSubmit(val, source);
    });
  }
  wireDemoForm('termDemoForm', 'termDemoInput', 'terminal');
  wireDemoForm('webDemoForm', 'webDemoInput', 'web');
  wireDemoForm('mobileDemoForm', 'mobileDemoInput', 'mobile');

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
