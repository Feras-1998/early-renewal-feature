import { MONEY_DECIMALS } from '../../utils/config';
import { pageI18n } from '../../i18n/index';

Page({
  data: {
    ...pageI18n('renewPayLater'),
    moneyDecimals: MONEY_DECIMALS,
    user: { msisdn: '', balance: 0 } as IUser,
    userSubscription: { name: '', plan: '', dueAmount: 0, serviceFees: 0, total: 0 } as IUserSubscription,
  },
  onLoad() {
    this.setData(pageI18n('renewPayLater'));
    const app = getApp<IAppOption>();
    const { user, userSubscription } = app.globalData;
    if (user && userSubscription) {
      this.setData({ user, userSubscription });
    }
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
});
