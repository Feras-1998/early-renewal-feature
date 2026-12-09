"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * English texts. This is the reference file: ar.ts must have exactly the same keys.
 *
 * "common" holds texts used on more than one page. Each page section is merged
 * on top of "common" by pageI18n(), so a page can use {{t.renewNow}} as well as
 * its own keys.
 *
 * {{amount}} and {{currency}} are placeholders that i18next fills in (interpolation).
 */
const en = {
    common: {
        currency: 'JD',
        switchLanguage: 'العربية',
        mobileBalance: 'Mobile balance',
        paymentMethod: 'Payment method :',
        paymentSummary: 'Payment summary :',
        dueAmount: 'Due amount',
        renewNow: 'Renew now',
        renewPayLater: 'Renew now & pay later',
        rechargeMyLine: 'Recharge my line',
        backToMyLine: 'Back to my line',
        labelError: 'Error',
        labelInfo: 'Information',
    },
    index: {
        header: 'Early renewal confirmation',
        mobileNumber: 'Mobile number :',
        total: 'Total',
    },
    renewPayLater: {
        header: 'Renew now & pay later',
        billingNumber: 'Billing number :',
        serviceFees: 'Service fees',
        totalDebt: 'Total debt amount',
        infoDeducted: 'The total debt amount will be deducted when you recharge your line or receive balance transfers from other Orange lines.',
        infoNotAgain: 'You will not be able to use this service again unless you fully pay the total debt amount.',
    },
    insufficientBalance: {
        header: 'Confirmation',
        heading: 'Insufficient balance',
        body: 'Oops! Your balance is insufficient, an additional amount of {{amount}} {{currency}} is needed to complete this action !',
        recharge: 'Recharge your account balance to proceed.',
    },
    alreadyDue: {
        header: 'Early renewal',
        heading: 'Monthly subscription already due',
        body: 'Early renewal is not applicable when your monthly subscription is already due ! Recharge your line and it will be automatically renewed.',
    },
    tooEarly: {
        header: 'Early renewal',
        heading: 'That’s too early',
        body: 'You can early renew your subscription again after 24 hours of your last renewal.',
        backToWelcome: 'Back to welcome',
    },
    actionBar: {
        back: 'Back',
        search: 'Search',
        notifications: 'Notifications',
        help: 'Help',
        profile: 'Profile',
    },
};
exports.default = en;
