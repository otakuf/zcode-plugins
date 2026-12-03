# ZCode Plugins

Plugins for ZCode, connected as a GitHub marketplace.

[Read in Russian](README.md) · [Changelog](CHANGELOG.en.md)

## Repository layout

```text
zcode-plugins/
├── marketplace.json        # marketplace catalog (plugin list)
├── CHANGELOG.md            # plugin change history (ru)
├── CHANGELOG.en.md         # plugin change history (en)
├── assets/                 # screenshots and icons for the docs
│   └── img/
├── continue-work-button/   # each plugin lives in its own folder
│   ├── .zcode-plugin/
│   │   └── plugin.json     # plugin manifest
│   └── extension/
│       └── main.mjs        # extension code
└── README.md
```

To add a new plugin: create a `<plugin-name>/` folder and add an entry to `marketplace.json` (`source: "./<plugin-name>"`, with version and description matching the manifest).

## Plugins

### continue-work-button (v0.2.0)

![The "Continue" button in the chat composer](assets/img/continue-work-button.png)

A **"⚡ Continue"** button in the chat composer. One click sends a configurable prompt straight into the current session (if the agent is busy, the prompt is queued).

Settings: **Settings → Plugins → continue-work-button → Configure**

| Setting | Description | Default |
|---|---|---|
| Button label | Text shown on the button (up to 40 chars) | `Продолжить` |
| Tooltip | Hover tooltip (up to 200 chars) | `Продолжить работу` |
| Prompt text | What gets sent to the chat on click | `Продолжить работу` |

Setting changes apply immediately (the button and prompt are re-read on every click). On first use the plugin asks for `sessions.write` consent — confirm once.

## Connecting the repository in ZCode

1. In ZCode, open **Plugin Marketplace → 添加 / Add → 添加插件市场 / Add Plugin Marketplace**.
2. Paste the repository URL: `https://github.com/otakuf/zcode-plugins` (the SSH address `git@github.com:otakuf/zcode-plugins.git` works too).
3. **个人 / Personal → otakuf-zcode-plugins** → pick the plugin → **安装 / Install**.

**Updating after changes:**

1. On the marketplace page → gear icon → **市场源 / Marketplace Sources** → **刷新该市场 / Refresh**.
2. **个人 / Personal** → plugin details → **更新 / Update** (appears once the version in `marketplace.json` and the manifest has been bumped).

## Versioning

Any change to a plugin's code or manifest requires a semantic version bump in `continue-work-button/.zcode-plugin/plugin.json` **and** syncing the same version into its `marketplace.json` entry. Without a version bump ZCode will not offer an update.
