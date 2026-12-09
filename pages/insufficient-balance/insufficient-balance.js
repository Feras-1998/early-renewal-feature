"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("../../utils/config");
const money_1 = require("../../utils/money");
const index_1 = require("../../i18n/index");
Page({
    data: {
        ...(0, index_1.pageI18n)('insufficientBalance'),
        moneyDecimals: config_1.MONEY_DECIMALS,
        user: { balance: 0 },
        userSubscription: { total: 0 },
        bodyText: '',
    },
    onLoad() {
        this.setData((0, index_1.pageI18n)('insufficientBalance'));
        const app = getApp();
        const { user, userSubscription } = app.globalData;
        if (user && userSubscription) {
            const missing = (0, money_1.formatMoney)(userSubscription.total - user.balance);
            const bodyText = (0, index_1.t)('insufficientBalance.body', { amount: missing, currency: (0, index_1.t)('common.currency') });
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
