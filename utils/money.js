"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatMoney = formatMoney;
const config_1 = require("./config");
function formatMoney(amount, decimals = config_1.MONEY_DECIMALS) {
    const factor = Math.pow(10, decimals);
    const rounded = Math.round((amount + Number.EPSILON) * factor) / factor;
    return rounded.toFixed(decimals);
}
