"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("../../utils/config");
const index_1 = require("../../i18n/index");
Page({
    data: {
        ...(0, index_1.pageI18n)('renewPayLater'),
        moneyDecimals: config_1.MONEY_DECIMALS,
        user: { msisdn: '', balance: 0 },
        userSubscription: { name: '', plan: '', dueAmount: 0, serviceFees: 0, total: 0 },
    },
    onLoad() {
        // Texts are loaded here, not only in data: data is built once when this file
        // first runs, and wx.reLaunch after a language switch doesn't run it again.
        this.setData((0, index_1.pageI18n)('renewPayLater'));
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
