// Example of a client part of level "ui".
//
// This module runs inside the Fream client itself, in every window, main window, chat, overlay, with the full
// access of the client, sign it, or the admin confirms it in the plugin menu before it is loaded
//
// The client imports the module and calls activate(fream) once per window, everything registered through the
// object "fream", areas, page replacements, interceptors, theme, navigation is undone automatically when the plugin
// stops, activate may return a function for own cleanup, or the module exports deactivate()
//
// Rules of thumb for own plugins
// * Use the docking points below instead of changing the page directly. Direct changes to the DOM work, but may
//   break with any Fream update
// * Keep activate short. A plugin whose activate takes longer than 10 seconds or crashes the client is
//   skipped on the next start, settings, plugins, "retry", the client option --safe-mode starts without ui plugins
// * Texts in both languages of the client, see text() below

/**
 * Starts the plugin UI
 * @param fream: object plugin SDK
 */
export async function activate(fream) {
    // fream.info holds pluginId, version, window, locale and areas, the names of all docking areas
    // This demo only uses the main window
    if (fream.info.window !== 'main') return;

    const de = fream.info.locale.startsWith('de');
    /**
     * Helper Method: English or German text
     * @param en: string English
     * @param deText: string German
     * @return string
     */
    const text = (en, deText) => (de ? deText : en);

    // 1. A box in a named area, the callback gets an empty element in that place and the context of the place
    //    game areas pass the gameId, and may return a cleanup function, available areas are navbar.end,
    //    footer.end, catalog.top, catalog.game.bottom, library.top, library.game.top, library.game.bottom,
    //    profile.top, settings.top, downloads.top and chat.top
    fream.areas.add('library.top', (el) => {
        el.innerHTML = `<div style="margin:0 0 16px;padding:10px 14px;border-radius:6px;background:var(--fream-bg-raised, #2a3f5a);color:var(--fream-text, #c6d4df)">
            <b style="color:var(--fream-text-strong, #fff)">${text('Example UI plugin', 'Beispiel UI Plugin')}</b>
            ${text('This box was inserted into the area "library.top".', 'Dieser Kasten steckt im Bereich "library.top".')}
        </div>`;
    });

    // 2. A small label in the navigation bar
    fream.areas.add('navbar.end', (el) => {
        el.style.cssText = 'display:inline-flex;align-items:center;margin-right:8px;font-size:12px;color:var(--fream-accent, #66c0f4)';
        el.textContent = 'UI';
    });

    // 3. A switch in the settings, settings of a plugin are a JSON object per scope. "device" stays on this device,
    //    "user" belongs to the account, the page replacement below is read once on start, so the switch reloads
    const settings = await fream.settings.get('device');
    fream.areas.add('settings.top', (el) => {
        el.innerHTML = `<label style="display:flex;gap:8px;align-items:center;margin:0 0 12px;color:var(--fream-text, #c6d4df)">
            <input type="checkbox" ${settings.replaceDownloads ? 'checked' : ''}>
            ${text('Example UI: replace the downloads page', 'Beispiel UI: Download Seite ersetzen')}</label>`;
        el.querySelector('input').addEventListener('change', async (e) => {
            await fream.settings.set('device', { ...settings, replaceDownloads: e.target.checked });
            location.reload();
        });
    });

    // 4. Replace a whole page, addressed by the route id of SvelteKit, routes with parameters look like
    //    '/screens/library/game/[id]', the values arrive in ctx.params, ctx.route and ctx.url are set as well
    if (settings.replaceDownloads) {
        fream.pages.replace('/screens/downloads', (el, ctx) => {
            el.innerHTML = `<div style="padding:24px;color:var(--fream-text, #c6d4df)">
                <h2 style="color:var(--fream-text-strong, #fff)">${text('Downloads (replaced by Example UI)', 'Downloads (ersetzt durch Beispiel UI)')}</h2>
                <p>${text('Route', 'Route')}: ${ctx.route}</p></div>`;
        });
    }

    // 5. Notifications pass through every interceptor before they are shown, return a changed copy, the same
    //    object, or null to swallow the notification
    fream.notifications.intercept((n) => ({ ...n, action: '[UI] ' + n.action }));

    // 6. An entry in the navigation
    fream.nav.add({ label: text('UI demo', 'UI Demo'), href: '/screens/settings' });

    // More calls of this object, not used here
    //   fream.theme.set({ '--fream-accent': '#f0a030' })   colours of the whole client
    //   await fream.api('/hello')                         own backend, /api/plugins/<id>/hello
    //   await fream.server.request('/api/gm/games')       any Fream endpoint with the login of the user
    //   await fream.invoke('command', args)               commands of the client core
    //   fream.toast(title, body), fream.navigate('/screens/library'), fream.on('message', fn)
    //   fream.file('image.png')                           address of a file of the plugin
}
