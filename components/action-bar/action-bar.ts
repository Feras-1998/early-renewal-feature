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
import { isRtl, t } from '../../i18n/index';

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
    labels: {} as Record<string, string>,
  },

  lifetimes: {
    attached() {
      this.setData({
        isRtl: isRtl(),
        labels: {
          back: t('actionBar.back'),
          search: t('actionBar.search'),
          notifications: t('actionBar.notifications'),
          help: t('actionBar.help'),
          profile: t('actionBar.profile'),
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
