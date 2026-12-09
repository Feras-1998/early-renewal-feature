import { MONEY_DECIMALS } from '../../utils/config';
import { pageI18n, toggleLang } from '../../i18n/index';

Page({
  data: {
    ...pageI18n('index'),
    moneyDecimals: MONEY_DECIMALS,
    user: { msisdn: '', balance: 0, lastRenewal: new Date(), isActive: false } as IUser,
    userSubscription: { name: '', plan: '', dueAmount: 0, serviceFees: 0, total: 0 } as IUserSubscription,
  },
  onLoad() {
    this.setData(pageI18n('index'));
    const app = getApp<IAppOption>();
    const { user, userSubscription } = app.globalData;
    if (user && userSubscription) {
      this.setData({ user, userSubscription });
    }
  },
  onShow() {

  },
  onSwitchLang() {
    toggleLang();
  },
  onBack() {
    console.log('action-bar: back');
  },
  onSearch() {
    console.log('action-bar: search');
  },
  onNotification() {
    console.log('action-bar: notification');
  },
  onHelp() {
    console.log('action-bar: help');
  },
  onAvatar() {
    console.log('action-bar: avatar');
  },
  goToPayLater() {
    if (!this.data.user.isActive) {
      wx.navigateTo({ url: '/pages/already-due/already-due' });
      return;
    }

    if (this.data.user.balance < this.data.userSubscription.total) {
      wx.navigateTo({ url: '/pages/insufficient-balance/insufficient-balance' });
      return;
    }

    const now = new Date();
    const lastRenewal = new Date(this.data.user.lastRenewal);
    lastRenewal.setDate(lastRenewal.getDate() + 1);
    console.log('lastRenewal', lastRenewal);
    if (lastRenewal > now) {
      wx.navigateTo({ url: '/pages/too-early/too-early' });
      return;
    }

    wx.navigateTo({ url: '/pages/renew-pay-later/renew-pay-later' });
  }
});
