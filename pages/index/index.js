"use strict";
const app = getApp();
Page({
    data: {
        avatar: '',
        subscription: {
            name: '',
            plan: '',
            msisdn: ''
        }
    },
    onLoad() {
        console.log("app.globalData", app);
        this.setData({ subscription: app.globalData.subscription });
    },
    onShow() {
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
