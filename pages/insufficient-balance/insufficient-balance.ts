import { MONEY_DECIMALS } from '../../utils/config';

Page({
  data: {
    moneyDecimals: MONEY_DECIMALS,
    user: { balance: 0 } as IUser,
    userSubscription: { total: 0 } as IUserSubscription,
  },
  onLoad() {
    const app = getApp<IAppOption>();
    const { user, userSubscription } = app.globalData;
    if (user && userSubscription) {
      this.setData({ user, userSubscription });
    }
  },
  onRecharge() {
    console.log('recharge my line');
  },
  goToPayLater() {
    wx.navigateTo({ url: '/pages/renew-pay-later/renew-pay-later' });
  },
});
