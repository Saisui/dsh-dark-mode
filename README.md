# dsh-dark-mode

Adds a light/dark appearance switch to the DeepSeek Harness web GUI, at the foot of the sidebar beside Settings.

- **Expanded sidebar**: a labelled row showing the current appearance, `Light` or `Dark` (中文：浅色 / 深色).
- **Collapsed rail**: a 36 px round icon button — sun for light, moon for dark.
- Clicking switches between the built-in `light` and `dark` themes through the Client theme service, so the choice is saved as the normal theme preference.
- Accessible as a switch: the name is `Dark mode` (深色模式) and its state reports whether dark mode is on.

Pressing it once while the preference is `system` turns it into an explicit light/dark preference. To follow the operating system again, use Settings > General > Appearance.

The switch only affects this profile's saved theme preference; it adds no model requests and reads no session data.

## Install

```sh
pnpm add dsh-dark-mode
```

Then install it into the running profile with **Plugins** > **Add plugin** and the package name `dsh-dark-mode`, or `plugin_manager` `install_bundle` with that name.

### Install from GitHub

No build step is needed; the published files are plain JavaScript.

Pinned commit (recommended; verified against DSH 0.2.3-alpha.3 — no Git required):

```
plugin_manager  install_bundle  target: https://github.com/Saisui/dsh-dark-mode/archive/e2aa69c24cbf6f6e777a4b2e563c6c2b031ea79e.tar.gz
```

Rolling `main`:

```
plugin_manager  install_bundle  target: https://github.com/Saisui/dsh-dark-mode/archive/refs/heads/main.tar.gz
```

A Git spec such as `github:Saisui/dsh-dark-mode#<sha>` also works, but DSH first runs a bounded `git ls-remote` pre-check (5 s by default). On a network where Git is slow or stalls, use an archive URL above, or raise `githubConnectionTimeoutMs` on the plugin-manager row.

Requires DSH `^0.2.3-alpha.3`.
