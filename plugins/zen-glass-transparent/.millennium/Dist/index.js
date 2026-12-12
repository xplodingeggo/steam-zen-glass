const MILLENNIUM_IS_CLIENT_MODULE = !0, pluginName = "zen-glass-transparent";
/* Steam opens its main window ("SP Desktop") with createflags Hidden|Resizable only, so the
 * composer flattens the page onto opaque black. Context menus use
 * Composited (256) | TransparentParentWindow (4194304); add both to the main window.
 * Must run in SharedJSContext before the main window is created. */
(function () {
    const EXTRA = 256 | 4194304;
    if (window.__zgTransparentMain) return;
    window.__zgTransparentMain = { patched: [] };
    const origOpen = window.open;
    window.open = function (url, name, features) {
        try {
            if (typeof url === "string" && /^SP Desktop/.test(String(name || "")) && /createflags=\d+/.test(url)) {
                url = url.replace(/createflags=(\d+)/, (m, v) => "createflags=" + ((+v) | EXTRA));
                window.__zgTransparentMain.patched.push(String(name));
                console.log("[zen-glass-transparent] patched " + name + ": " + url.slice(0, 60));
            }
        } catch (e) { console.error("[zen-glass-transparent]", e); }
        return origOpen.call(this, url, name, features);
    };
    console.log("[zen-glass-transparent] window.open hook installed");
})();
(window.PLUGIN_LIST || (window.PLUGIN_LIST = {}))[pluginName] = { default: async () => {} };
