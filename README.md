# Zen Glass for Steam

A frosted glass theme for the Steam client, based on the transparent look of [Zen Browser](https://zen-browser.app). Steam's backgrounds are cleared so the Windows 11 acrylic blur shows through, with a dark navy tint on top.

## What you need

On Linux, skip this list and see [Linux](#linux) below.

- Windows 11 with **Transparency effects** turned on (Settings → Personalization → Colors)
- [Millennium](https://steambrew.app)
- The [Window Styler (DWMX)](https://steambrew.app/plugin/b4c58634419b) plugin. It provides the actual blur. Without it the theme just looks dark.

If DWMX doesn't blur anything on your setup (common on 64-bit Millennium), see [ejalxndr/dwmx#18](https://github.com/ejalxndr/dwmx/pull/18) for a fix.

## Install

1. Download or clone this repo into `Steam\millennium\themes\zen-glass`
2. In Steam, open Millennium → Themes and pick **Zen Glass**
3. Make sure DWMX is enabled under Millennium → Plugins

## Linux

DWMX is Windows only. On Linux the blur comes from your compositor, and Steam needs three changes before its window can be transparent at all. Tested on Arch with niri, xwayland-satellite and an NVIDIA RTX 2080 Ti (driver 620), Millennium 3.7.0.

1. **Install the theme where Millennium looks for it.** Clone this repo into `~/.local/share/Steam/steamui/skins/zen-glass` and pick it in Millennium → Themes.

2. **Use the OpenGL browser composer and allow GPU compositing.** Steam's default "system" composer refuses transparent windows, and Steam also turns transparency off whenever Chromium's GPU blocklist disables hardware acceleration. Edit the last line of `~/.local/share/Steam/ubuntu12_64/steamwebhelper_sniper_wrap.sh`:

   ```bash
   exec ./steamwebhelper -composer-mode=2 --ignore-gpu-blocklist "$@"
   ```

   The OpenGL composer needs `GLX_EXT_texture_from_pixmap`. NVIDIA's driver doesn't provide it under XWayland, so on NVIDIA also add these two lines above the `exec` to run the composer on Mesa (llvmpipe, software rendering):

   ```bash
   export __GLX_VENDOR_LIBRARY_NAME=mesa
   export LIBGL_ALWAYS_SOFTWARE=1
   ```

   Steam client updates can overwrite this file. If the window goes solid again, check it first.

3. **Install the `zen-glass-transparent` plugin.** Steam creates its main window without the `TransparentParentWindow` flag, so it stays opaque even when everything else allows alpha. The plugin in [`plugins/zen-glass-transparent`](plugins/zen-glass-transparent) adds that flag (and `Composited`) when Steam opens the main window. Copy the folder to `~/.local/share/millennium/plugins/`, enable it in Millennium → Plugins, and restart Steam.

Then add a blur rule for Steam in your compositor. For niri:

```kdl
window-rule {
    match app-id=r#"(?i)^steam$"#
    background-effect {
        blur true
    }
}
```

To check it worked, look in `~/.local/share/Steam/logs/webhelper.txt` after a restart. There should be no `Browser requested transparent background, but it is not supported` lines, and the `SP Desktop_uid0` popup should be created with `createflags=4194578`.

## Tweaking

Colors are CSS variables at the top of each file:

- `css/glass.css`: the Steam client (library, game pages, downloads, menus, dialogs, friends)
- `css/webkit.css`: the store and community pages

The main one is `--zg-tint`. Raise its last number to make the window darker, or lower it to see more of what's behind.

## Known issues

- Steam's class names change with updates, so a panel might turn solid again after a Steam update. Open an issue with a screenshot and I'll take a look.
- Only covers the desktop client. Big Picture isn't themed.

## License

[MIT](LICENSE). Use it, change it, and share your own versions, just keep the credit.
