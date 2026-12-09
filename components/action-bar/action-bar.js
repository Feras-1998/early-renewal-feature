"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * <action-bar> — top action bar for pages that hide the native navigation bar.
 *
 * Properties
 *   avatar               Avatar image URL. Empty shows a yellow circle with a person icon.
 *   showBack             Show the back arrow (default true).
 *   showActions          Show search, bell, help and avatar on the right (default true).
 *   autoBack             Call wx.navigateBack when the back arrow is tapped (default true).
 *   showNotificationDot  Show a red dot on the bell (default false).
 *   safeArea             Pad the bar below the system status bar (default true).
 *
 * Events
 *   bind:back  bind:search  bind:notification  bind:help  bind:avatar
 *
 * Language: the accessibility labels come from i18n, and in Arabic (RTL) the bar
 * flips and the back arrow is mirrored to point right.
 */
const index_1 = require("../../i18n/index");
Component({
    options: {
        addGlobalClass: false,
    },
    properties: {
        avatar: { type: String, value: '' },
        showBack: { type: Boolean, value: true },
        showActions: { type: Boolean, value: true },
        autoBack: { type: Boolean, value: true },
        showNotificationDot: { type: Boolean, value: false },
        safeArea: { type: Boolean, value: true },
    },
    data: {
        isRtl: false,
        labels: {},
    },
    lifetimes: {
        attached() {
            this.setData({
                isRtl: (0, index_1.isRtl)(),
                labels: {
                    back: (0, index_1.t)('actionBar.back'),
                    search: (0, index_1.t)('actionBar.search'),
                    notifications: (0, index_1.t)('actionBar.notifications'),
                    help: (0, index_1.t)('actionBar.help'),
                    profile: (0, index_1.t)('actionBar.profile'),
                },
            });
        },
    },
    methods: {
        onBackTap() {
            this.triggerEvent('back');
            if (this.data.autoBack && getCurrentPages().length > 1) {
                wx.navigateBack({ delta: 1 });
            }
        },
        onSearchTap() {
            this.triggerEvent('search');
        },
        onNotificationTap() {
            this.triggerEvent('notification');
        },
        onHelpTap() {
            this.triggerEvent('help');
        },
        onAvatarTap() {
            this.triggerEvent('avatar');
        },
    },
});
