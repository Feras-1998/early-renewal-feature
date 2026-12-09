import { MONEY_DECIMALS } from '../../utils/config';
import { formatMoney } from '../../utils/money';
import { pageI18n, t } from '../../i18n/index';

Page({
  data: {
    ...pageI18n('insufficientBalance'),
    moneyDecimals: MONEY_DECIMALS,
    user: { balance: 0 } as IUser,
    userSubscription: { total: 0 } as IUserSubscription,
    bodyText: '',
  },
  onLoad() {
    this.setData(pageI18n('insufficientBalance'));
    const app = getApp<IAppOption>();
    const { user, userSubscription } = app.globalData;
    if (user && userSubscription) {
      const missing = formatMoney(userSubscription.total - user.balance);
      const bodyText = t('insufficientBalance.body', { amount: missing, currency: t('common.currency') });
      this.setData({ user, userSubscription, bodyText });
    }
  },
  onRecharge() {
    console.log('recharge my line');
  },
  goToPayLater() {
    wx.navigateTo({ url: '/pages/renew-pay-later/renew-pay-later' });
  },
});
