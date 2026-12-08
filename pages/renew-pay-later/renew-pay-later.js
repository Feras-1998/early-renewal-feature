"use strict";
Page({
    data: {
        user: { msisdn: '', balance: 0 },
        userSubscription: { name: '', plan: '', dueAmount: 0, serviceFees: 0, total: 0 },
    },
    onLoad() {
        const app = getApp();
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
