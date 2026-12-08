export type InstallKind = "cask" | "formula" | "direct";

export type Category = {
  slug: string;
  name: string;
  blurb: string;
};

export type App = {
  slug: string;
  name: string;
  category: string;
  kind: InstallKind;
  /** Homebrew token, for cask and formula apps. */
  token?: string;
  url: string;
  blurb: string;
  price: "Free" | "Paid" | "Free + paid" | "Subscription";
  openSource?: boolean;
  pick?: boolean;
  tags?: string[];
};

export const categories: Category[] = [
  { slug: "browsers", name: "Browsers", blurb: "Your window to the web, beyond Safari." },
  { slug: "terminals", name: "Terminals", blurb: "Fast, modern terminal emulators." },
  { slug: "editors", name: "Code editors", blurb: "Where the code gets written." },
  { slug: "cli", name: "Command line tools", blurb: "The everyday CLI kit, installed as Homebrew formulae." },
  { slug: "ai", name: "AI", blurb: "Chat apps and local model runners." },
  { slug: "productivity", name: "Productivity", blurb: "Launchers, notes and tasks." },
  { slug: "utilities", name: "Utilities", blurb: "Small apps that fix what macOS leaves out." },
  { slug: "communication", name: "Communication", blurb: "Chat, calls and meetings." },
  { slug: "media", name: "Media", blurb: "Play, stream, record and convert." },
  { slug: "design", name: "Design", blurb: "UI, 3D, vector and photo tools." },
  { slug: "devtools", name: "Developer tools", blurb: "Containers, APIs and databases." },
  { slug: "security", name: "Security", blurb: "Passwords, encryption and firewalls." },
];

export const apps: App[] = [
  // Browsers
  { slug: "google-chrome", name: "Google Chrome", category: "browsers", kind: "cask", token: "google-chrome", url: "https://www.google.com/chrome/", blurb: "The most used browser, with the best DevTools.", price: "Free", pick: true, tags: ["web", "devtools"] },
  { slug: "firefox", name: "Firefox", category: "browsers", kind: "cask", token: "firefox", url: "https://www.mozilla.org/firefox/", blurb: "Independent, privacy-minded browser from Mozilla.", price: "Free", openSource: true, tags: ["privacy", "web"] },
  { slug: "arc", name: "Arc", category: "browsers", kind: "cask", token: "arc", url: "https://arc.net", blurb: "Sidebar tabs, spaces and a calmer way to browse.", price: "Free", tags: ["web", "tabs"] },
  { slug: "brave", name: "Brave", category: "browsers", kind: "cask", token: "brave-browser", url: "https://brave.com", blurb: "Chromium browser with ad and tracker blocking built in.", price: "Free", openSource: true, tags: ["privacy", "adblock"] },
  { slug: "zen", name: "Zen Browser", category: "browsers", kind: "cask", token: "zen", url: "https://zen-browser.app", blurb: "Firefox-based browser with vertical tabs and split view.", price: "Free", openSource: true, tags: ["web", "tabs", "firefox"] },
  { slug: "vivaldi", name: "Vivaldi", category: "browsers", kind: "cask", token: "vivaldi", url: "https://vivaldi.com", blurb: "Endlessly configurable browser for power users.", price: "Free", tags: ["web"] },
  { slug: "orion", name: "Orion", category: "browsers", kind: "cask", token: "orion", url: "https://kagi.com/orion/", blurb: "WebKit browser from Kagi that runs Chrome and Firefox extensions.", price: "Free", tags: ["web", "webkit", "privacy"] },

  // Terminals
  { slug: "ghostty", name: "Ghostty", category: "terminals", kind: "cask", token: "ghostty", url: "https://ghostty.org", blurb: "Fast, native, GPU-accelerated terminal.", price: "Free", openSource: true, pick: true, tags: ["shell", "gpu"] },
  { slug: "iterm2", name: "iTerm2", category: "terminals", kind: "cask", token: "iterm2", url: "https://iterm2.com", blurb: "The long-time Terminal.app replacement, packed with features.", price: "Free", openSource: true, tags: ["shell"] },
  { slug: "warp", name: "Warp", category: "terminals", kind: "cask", token: "warp", url: "https://www.warp.dev", blurb: "Terminal with blocks, an editor-like input and AI built in.", price: "Free + paid", tags: ["shell", "ai"] },
  { slug: "kitty", name: "kitty", category: "terminals", kind: "cask", token: "kitty", url: "https://sw.kovidgoyal.net/kitty/", blurb: "Scriptable GPU terminal with tiling layouts.", price: "Free", openSource: true, tags: ["shell", "gpu"] },
  { slug: "wezterm", name: "WezTerm", category: "terminals", kind: "cask", token: "wezterm", url: "https://wezterm.org", blurb: "Cross-platform terminal and multiplexer configured in Lua.", price: "Free", openSource: true, tags: ["shell", "multiplexer"] },

  // Editors
  { slug: "visual-studio-code", name: "Visual Studio Code", category: "editors", kind: "cask", token: "visual-studio-code", url: "https://code.visualstudio.com", blurb: "The default code editor, with an extension for everything.", price: "Free", openSource: true, pick: true, tags: ["code", "ide", "vscode"] },
  { slug: "cursor", name: "Grok Build", category: "editors", kind: "cask", token: "grok-build-app", url: "https://www.cursor.com", blurb: "AI code editor, formerly Cursor.", price: "Free + paid", tags: ["cursor", "code", "ai", "ide"] },
  { slug: "zed", name: "Zed", category: "editors", kind: "cask", token: "zed", url: "https://zed.dev", blurb: "Very fast editor written in Rust, with multiplayer editing.", price: "Free", openSource: true, tags: ["code", "rust"] },
  { slug: "sublime-text", name: "Sublime Text", category: "editors", kind: "cask", token: "sublime-text", url: "https://www.sublimetext.com", blurb: "Lightweight, snappy text editor.", price: "Paid", tags: ["code", "text"] },
  { slug: "jetbrains-toolbox", name: "JetBrains Toolbox", category: "editors", kind: "cask", token: "jetbrains-toolbox", url: "https://www.jetbrains.com/toolbox-app/", blurb: "One place to install and update IntelliJ, WebStorm and friends.", price: "Free + paid", tags: ["ide", "java", "intellij"] },
  { slug: "bbedit", name: "BBEdit", category: "editors", kind: "cask", token: "bbedit", url: "https://www.barebones.com/products/bbedit/", blurb: "Classic Mac text editor for prose and code.", price: "Free + paid", tags: ["text"] },

  // CLI (formulae)
  { slug: "git", name: "git", category: "cli", kind: "formula", token: "git", url: "https://git-scm.com", blurb: "A newer git than the one macOS ships.", price: "Free", openSource: true, pick: true, tags: ["vcs"] },
  { slug: "gh", name: "GitHub CLI", category: "cli", kind: "formula", token: "gh", url: "https://cli.github.com", blurb: "Pull requests, issues and repos from the terminal.", price: "Free", openSource: true, tags: ["git", "github"] },
  { slug: "node", name: "Node.js", category: "cli", kind: "formula", token: "node", url: "https://nodejs.org", blurb: "JavaScript runtime and npm.", price: "Free", openSource: true, tags: ["javascript", "npm"] },
  { slug: "pnpm", name: "pnpm", category: "cli", kind: "formula", token: "pnpm", url: "https://pnpm.io", blurb: "Fast, disk-efficient package manager for Node.", price: "Free", openSource: true, tags: ["javascript", "npm"] },
  { slug: "uv", name: "uv", category: "cli", kind: "formula", token: "uv", url: "https://docs.astral.sh/uv/", blurb: "Very fast Python package and project manager.", price: "Free", openSource: true, tags: ["python", "pip"] },
  { slug: "mise", name: "mise", category: "cli", kind: "formula", token: "mise", url: "https://mise.jdx.dev", blurb: "One version manager for Node, Python, Ruby and more.", price: "Free", openSource: true, tags: ["nvm", "asdf", "versions"] },
  { slug: "ripgrep", name: "ripgrep", category: "cli", kind: "formula", token: "ripgrep", url: "https://github.com/BurntSushi/ripgrep", blurb: "grep, but much faster and git-aware.", price: "Free", openSource: true, tags: ["search", "grep", "rg"] },
  { slug: "fzf", name: "fzf", category: "cli", kind: "formula", token: "fzf", url: "https://github.com/junegunn/fzf", blurb: "Fuzzy finder for files, history and anything else.", price: "Free", openSource: true, tags: ["search", "fuzzy"] },
  { slug: "bat", name: "bat", category: "cli", kind: "formula", token: "bat", url: "https://github.com/sharkdp/bat", blurb: "cat with syntax highlighting and git markers.", price: "Free", openSource: true, tags: ["cat"] },
  { slug: "jq", name: "jq", category: "cli", kind: "formula", token: "jq", url: "https://jqlang.org", blurb: "Slice and filter JSON on the command line.", price: "Free", openSource: true, tags: ["json"] },
  { slug: "starship", name: "Starship", category: "cli", kind: "formula", token: "starship", url: "https://starship.rs", blurb: "Fast, good-looking prompt for any shell.", price: "Free", openSource: true, tags: ["prompt", "zsh", "shell"] },
  { slug: "tmux", name: "tmux", category: "cli", kind: "formula", token: "tmux", url: "https://github.com/tmux/tmux", blurb: "Terminal multiplexer: panes, windows and sessions that persist.", price: "Free", openSource: true, tags: ["multiplexer", "shell"] },
  { slug: "mas", name: "mas", category: "cli", kind: "formula", token: "mas", url: "https://github.com/mas-cli/mas", blurb: "Install Mac App Store apps from the command line.", price: "Free", openSource: true, tags: ["app store"] },

  // AI
  { slug: "claude", name: "Claude", category: "ai", kind: "cask", token: "claude", url: "https://claude.ai/download", blurb: "Anthropic's assistant as a desktop app.", price: "Free + paid", pick: true, tags: ["chat", "llm", "assistant"] },
  { slug: "chatgpt", name: "ChatGPT", category: "ai", kind: "cask", token: "chatgpt", url: "https://openai.com/chatgpt/desktop/", blurb: "OpenAI's assistant as a desktop app.", price: "Free + paid", tags: ["chat", "llm", "assistant"] },
  { slug: "ollama", name: "Ollama", category: "ai", kind: "cask", token: "ollama-app", url: "https://ollama.com", blurb: "Run open models locally with one command.", price: "Free", openSource: true, tags: ["local", "llm"] },
  { slug: "lm-studio", name: "LM Studio", category: "ai", kind: "cask", token: "lm-studio", url: "https://lmstudio.ai", blurb: "Download and chat with local models through a friendly UI.", price: "Free", tags: ["local", "llm"] },

  // Productivity
  { slug: "raycast", name: "Raycast", category: "productivity", kind: "cask", token: "raycast", url: "https://www.raycast.com", blurb: "Spotlight replacement with extensions, snippets and a clipboard history.", price: "Free + paid", pick: true, tags: ["launcher", "spotlight", "alfred"] },
  { slug: "alfred", name: "Alfred", category: "productivity", kind: "cask", token: "alfred", url: "https://www.alfredapp.com", blurb: "Veteran launcher with workflows.", price: "Free + paid", tags: ["launcher", "spotlight"] },
  { slug: "obsidian", name: "Obsidian", category: "productivity", kind: "cask", token: "obsidian", url: "https://obsidian.md", blurb: "Markdown notes stored as plain files you own.", price: "Free", pick: true, tags: ["notes", "markdown", "knowledge"] },
  { slug: "notion", name: "Notion", category: "productivity", kind: "cask", token: "notion", url: "https://www.notion.com", blurb: "Docs, wikis and databases in one workspace.", price: "Free + paid", tags: ["notes", "wiki", "docs"] },
  { slug: "todoist", name: "Todoist", category: "productivity", kind: "cask", token: "todoist-app", url: "https://www.todoist.com", blurb: "Simple, fast to-do lists that sync everywhere.", price: "Free + paid", tags: ["tasks", "todo"] },
  { slug: "things", name: "Things 3", category: "productivity", kind: "direct", url: "https://apps.apple.com/app/things-3/id904280696", blurb: "Beautiful personal task manager. Mac App Store only.", price: "Paid", tags: ["tasks", "todo", "app store"] },
  { slug: "notion-calendar", name: "Notion Calendar", category: "productivity", kind: "cask", token: "notion-calendar", url: "https://www.notion.com/product/calendar", blurb: "Calendar for Google accounts that links events to Notion pages.", price: "Free", tags: ["calendar", "schedule", "meetings", "notion"] },

  // Utilities
  { slug: "rectangle", name: "Rectangle", category: "utilities", kind: "cask", token: "rectangle", url: "https://rectangleapp.com", blurb: "Snap windows to halves and corners with shortcuts.", price: "Free", openSource: true, pick: true, tags: ["windows", "tiling"] },
  { slug: "aerospace", name: "AeroSpace", category: "utilities", kind: "cask", token: "nikitabobko/tap/aerospace", url: "https://github.com/nikitabobko/AeroSpace", blurb: "i3-style tiling window manager.", price: "Free", openSource: true, tags: ["windows", "tiling", "i3"] },
  { slug: "cleanshot", name: "CleanShot X", category: "utilities", kind: "cask", token: "cleanshot", url: "https://cleanshot.com", blurb: "Screenshots and screen recording done right.", price: "Paid", tags: ["screenshot", "recording"] },
  { slug: "shottr", name: "Shottr", category: "utilities", kind: "cask", token: "shottr", url: "https://shottr.cc", blurb: "Tiny, fast screenshot tool with OCR and annotations.", price: "Free + paid", tags: ["screenshot", "ocr"] },
  { slug: "maccy", name: "Maccy", category: "utilities", kind: "cask", token: "maccy", url: "https://maccy.app", blurb: "Lightweight clipboard history.", price: "Free", openSource: true, tags: ["clipboard"] },
  { slug: "stats", name: "Stats", category: "utilities", kind: "cask", token: "stats", url: "https://github.com/exelban/stats", blurb: "CPU, memory and network stats in the menu bar.", price: "Free", openSource: true, tags: ["menu bar", "monitor"] },
  { slug: "the-unarchiver", name: "The Unarchiver", category: "utilities", kind: "cask", token: "the-unarchiver", url: "https://theunarchiver.com", blurb: "Opens RAR, 7z and every other archive.", price: "Free", tags: ["zip", "rar", "archive"] },
  { slug: "alt-tab", name: "AltTab", category: "utilities", kind: "cask", token: "alt-tab", url: "https://alt-tab-macos.netlify.app", blurb: "Windows-style window switcher with previews.", price: "Free", openSource: true, tags: ["windows", "switcher"] },
  { slug: "localsend", name: "LocalSend", category: "utilities", kind: "cask", token: "localsend", url: "https://localsend.org", blurb: "AirDrop-like file sharing with any device.", price: "Free", openSource: true, tags: ["airdrop", "share", "files"] },
  { slug: "amphetamine", name: "Amphetamine", category: "utilities", kind: "direct", url: "https://apps.apple.com/app/amphetamine/id937984704", blurb: "Keep your Mac awake. Mac App Store only.", price: "Free", tags: ["sleep", "caffeine", "app store"] },
  { slug: "betterdisplay", name: "BetterDisplay", category: "utilities", kind: "cask", token: "betterdisplay", url: "https://betterdisplay.pro/", blurb: "Sharper scaling, brightness and resolution control for any display.", price: "Free + paid", tags: ["display", "monitor", "hidpi", "brightness"] },
  { slug: "logi-options-plus", name: "Logi Options+", category: "utilities", kind: "cask", token: "logi-options+", url: "https://www.logitech.com/en-us/software/logi-options-plus.html", blurb: "Buttons, gestures and settings for Logitech mice and keyboards.", price: "Free", tags: ["logitech", "mouse", "keyboard", "drivers"] },

  // Communication
  { slug: "slack", name: "Slack", category: "communication", kind: "cask", token: "slack", url: "https://slack.com", blurb: "Team chat.", price: "Free + paid", tags: ["chat", "work"] },
  { slug: "discord", name: "Discord", category: "communication", kind: "cask", token: "discord", url: "https://discord.com", blurb: "Voice, video and chat communities.", price: "Free + paid", tags: ["chat", "voice"] },
  { slug: "zoom", name: "Zoom", category: "communication", kind: "cask", token: "zoom", url: "https://zoom.us", blurb: "Video meetings.", price: "Free + paid", tags: ["video", "meetings"] },
  { slug: "telegram", name: "Telegram", category: "communication", kind: "cask", token: "telegram", url: "https://telegram.org", blurb: "Fast, cloud-synced messaging.", price: "Free", tags: ["chat", "messaging"] },
  { slug: "whatsapp", name: "WhatsApp", category: "communication", kind: "cask", token: "whatsapp", url: "https://www.whatsapp.com/download", blurb: "WhatsApp on your desktop.", price: "Free", tags: ["chat", "messaging"] },
  { slug: "signal", name: "Signal", category: "communication", kind: "cask", token: "signal", url: "https://signal.org", blurb: "End-to-end encrypted messaging.", price: "Free", openSource: true, tags: ["chat", "privacy", "encrypted"] },

  // Media
  { slug: "iina", name: "IINA", category: "media", kind: "cask", token: "iina", url: "https://iina.io", blurb: "Modern video player built for macOS.", price: "Free", openSource: true, tags: ["video", "player", "mpv"] },
  { slug: "vlc", name: "VLC", category: "media", kind: "cask", token: "vlc", url: "https://www.videolan.org/vlc/", blurb: "Plays every format you throw at it.", price: "Free", openSource: true, tags: ["video", "player"] },
  { slug: "spotify", name: "Spotify", category: "media", kind: "cask", token: "spotify", url: "https://www.spotify.com/download/", blurb: "Music and podcasts.", price: "Free + paid", tags: ["music", "podcasts"] },
  { slug: "obs", name: "OBS Studio", category: "media", kind: "cask", token: "obs", url: "https://obsproject.com", blurb: "Record and stream your screen.", price: "Free", openSource: true, tags: ["recording", "streaming"] },
  { slug: "handbrake", name: "HandBrake", category: "media", kind: "cask", token: "handbrake-app", url: "https://handbrake.fr", blurb: "Convert and compress video.", price: "Free", openSource: true, tags: ["video", "convert"] },
  { slug: "cap", name: "Cap", category: "media", kind: "cask", token: "cap", url: "https://cap.so/", blurb: "Screen recorder that makes shareable video links.", price: "Free + paid", openSource: true, tags: ["screen recording", "video", "loom"] },
  { slug: "kap", name: "Kap", category: "media", kind: "cask", token: "kap", url: "https://getkap.co/", blurb: "Small screen recorder that exports GIF, MP4 and WebM.", price: "Free", openSource: true, tags: ["screen recording", "gif", "video"] },

  // Design
  { slug: "figma", name: "Figma", category: "design", kind: "cask", token: "figma", url: "https://www.figma.com", blurb: "Collaborative interface design.", price: "Free + paid", tags: ["ui", "prototype"] },
  { slug: "blender", name: "Blender", category: "design", kind: "cask", token: "blender", url: "https://www.blender.org", blurb: "Full 3D suite: modelling, animation, rendering.", price: "Free", openSource: true, tags: ["3d", "animation"] },
  { slug: "inkscape", name: "Inkscape", category: "design", kind: "cask", token: "inkscape", url: "https://inkscape.org", blurb: "Vector graphics editor.", price: "Free", openSource: true, tags: ["vector", "svg"] },
  { slug: "pixelmator-pro", name: "Pixelmator Pro", category: "design", kind: "direct", url: "https://apps.apple.com/app/pixelmator-pro/id1289583905", blurb: "Mac-native photo editor. Mac App Store only.", price: "Paid", tags: ["photo", "image", "app store"] },
  { slug: "imageoptim", name: "ImageOptim", category: "design", kind: "cask", token: "imageoptim", url: "https://imageoptim.com/mac", blurb: "Drag in images, get smaller files.", price: "Free", openSource: true, tags: ["image", "compress"] },

  // Dev tools
  { slug: "orbstack", name: "OrbStack", category: "devtools", kind: "cask", token: "orbstack", url: "https://orbstack.dev", blurb: "Light, fast Docker and Linux machines.", price: "Free + paid", pick: true, tags: ["docker", "containers", "linux"] },
  { slug: "docker", name: "Docker Desktop", category: "devtools", kind: "cask", token: "docker-desktop", url: "https://www.docker.com/products/docker-desktop/", blurb: "The official Docker app.", price: "Free + paid", tags: ["docker", "containers"] },
  { slug: "postman", name: "Postman", category: "devtools", kind: "cask", token: "postman", url: "https://www.postman.com", blurb: "Build and test HTTP APIs.", price: "Free + paid", tags: ["api", "http", "rest"] },
  { slug: "bruno", name: "Bruno", category: "devtools", kind: "cask", token: "bruno", url: "https://www.usebruno.com", blurb: "Offline API client that stores collections in git.", price: "Free + paid", openSource: true, tags: ["api", "http", "rest"] },
  { slug: "tableplus", name: "TablePlus", category: "devtools", kind: "cask", token: "tableplus", url: "https://tableplus.com", blurb: "Native GUI for Postgres, MySQL, SQLite and more.", price: "Free + paid", tags: ["database", "sql", "postgres"] },
  { slug: "proxyman", name: "Proxyman", category: "devtools", kind: "cask", token: "proxyman", url: "https://proxyman.com", blurb: "Inspect and debug HTTP(S) traffic.", price: "Free + paid", tags: ["http", "proxy", "debug"] },
  { slug: "xcode", name: "Xcode", category: "devtools", kind: "direct", url: "https://apps.apple.com/app/xcode/id497799835", blurb: "Apple's IDE for iOS and Mac apps. Mac App Store only.", price: "Free", tags: ["ios", "swift", "app store"] },

  // Security
  { slug: "1password", name: "1Password", category: "security", kind: "cask", token: "1password", url: "https://1password.com", blurb: "Password manager for people and teams.", price: "Subscription", tags: ["passwords", "passkeys"] },
  { slug: "bitwarden", name: "Bitwarden", category: "security", kind: "cask", token: "bitwarden", url: "https://bitwarden.com", blurb: "Open source password manager.", price: "Free + paid", openSource: true, tags: ["passwords", "passkeys"] },
  { slug: "keepassxc", name: "KeePassXC", category: "security", kind: "cask", token: "keepassxc", url: "https://keepassxc.org", blurb: "Offline password database.", price: "Free", openSource: true, tags: ["passwords", "offline"] },
  { slug: "lulu", name: "LuLu", category: "security", kind: "cask", token: "lulu", url: "https://objective-see.org/products/lulu.html", blurb: "Outbound firewall: see and block what phones home.", price: "Free", openSource: true, tags: ["firewall", "network"] },
  { slug: "mullvad", name: "Mullvad VPN", category: "security", kind: "cask", token: "mullvad-vpn", url: "https://mullvad.net", blurb: "Privacy-first VPN, no account email needed.", price: "Subscription", openSource: true, tags: ["vpn", "privacy"] },
  { slug: "openvpn-connect", name: "OpenVPN Connect", category: "security", kind: "cask", token: "openvpn-connect", url: "https://openvpn.net/client/", blurb: "Official OpenVPN client for work and school VPNs.", price: "Free", tags: ["vpn", "work", "network"] },
];

export const appBySlug = new Map(apps.map((a) => [a.slug, a]));
export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
export type Mix = {
  slug: string;
  name: string;
  blurb: string;
  apps: string[];
};

export const mixes: Mix[] = [
  {
    slug: "essentials",
    name: "Essentials",
    blurb: "What almost everyone adds to a new Mac first: a browser, a better Spotlight, window snapping and a few quiet fixes.",
    apps: ["google-chrome", "raycast", "rectangle", "maccy", "the-unarchiver", "iina", "localsend", "bitwarden", "stats"],
  },
  {
    slug: "developer",
    name: "Developer",
    blurb: "An editor, a fast terminal, containers and the command line tools you reach for every day.",
    apps: ["google-chrome", "ghostty", "visual-studio-code", "raycast", "rectangle", "orbstack", "tableplus", "git", "gh", "node", "pnpm", "ripgrep", "fzf", "starship"],
  },
  {
    slug: "designer",
    name: "Designer",
    blurb: "Interface, vector, 3D and photo tools, plus the screenshot and image helpers that save time.",
    apps: ["figma", "arc", "raycast", "rectangle", "cleanshot", "imageoptim", "inkscape", "blender", "pixelmator-pro"],
  },
  {
    slug: "student",
    name: "Student",
    blurb: "Notes, tasks, calls and the apps for winding down after class.",
    apps: ["google-chrome", "notion", "obsidian", "todoist", "zoom", "discord", "spotify", "vlc", "the-unarchiver"],
  },
  {
    slug: "ai",
    name: "AI",
    blurb: "Chat assistants, local models and an AI code editor.",
    apps: ["claude", "chatgpt", "ollama", "lm-studio", "cursor", "raycast"],
  },
  {
    slug: "minimal",
    name: "Minimal",
    blurb: "Six small, free apps that fix what macOS leaves out, and nothing else.",
    apps: ["firefox", "rectangle", "maccy", "iina", "keepassxc", "the-unarchiver"],
  },
];

export const mixBySlug = new Map(mixes.map((m) => [m.slug, m]));
export const defaultMix = mixes[0];
export const defaultPicks = defaultMix.apps;

export function lowerName(c: Category) {
  return c.name === c.name.toUpperCase() ? c.name : c.name.toLowerCase();
}

export function appsIn(categorySlug: string) {
  return apps.filter((a) => a.category === categorySlug);
}
