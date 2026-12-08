"use strict";
Page({
    data: {
        user: { balance: 0 },
        userSubscription: { total: 0 },
    },
    onLoad() {
        const app = getApp();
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
