import { pageI18n } from '../../i18n/index';

Page({
  data: {
    ...pageI18n('tooEarly'),
  },
  onLoad() {
    this.setData(pageI18n('tooEarly'));
  },
  onBackToMyLine() {
    console.log('back to my line');
  },
  onBackToWelcome() {
    console.log('back to welcome');
  },
});
