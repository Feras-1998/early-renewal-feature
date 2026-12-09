import { pageI18n } from '../../i18n/index';

Page({
  data: {
    ...pageI18n('alreadyDue'),
  },
  onLoad() {
    this.setData(pageI18n('alreadyDue'));
  },
  onRecharge() {
    console.log('recharge my line');
  },
  onBackToMyLine() {
    console.log('back to my line');
  },
});
