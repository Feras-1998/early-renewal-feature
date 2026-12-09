"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../../i18n/index");
Page({
    data: {
        ...(0, index_1.pageI18n)('tooEarly'),
    },
    onLoad() {
        this.setData((0, index_1.pageI18n)('tooEarly'));
    },
    onBackToMyLine() {
        console.log('back to my line');
    },
    onBackToWelcome() {
        console.log('back to welcome');
    },
});
