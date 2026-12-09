"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../../i18n/index");
Page({
    data: {
        ...(0, index_1.pageI18n)('alreadyDue'),
    },
    onLoad() {
        // Texts are loaded here, not only in data: data is built once when this file
        // first runs, and wx.reLaunch after a language switch doesn't run it again.
        this.setData((0, index_1.pageI18n)('alreadyDue'));
    },
    onRecharge() {
        console.log('recharge my line');
    },
    onBackToMyLine() {
        console.log('back to my line');
    },
});
