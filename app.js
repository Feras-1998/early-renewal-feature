"use strict";
App({
    globalData: {
        user: {
            msisdn: '0776804730',
            balance: 55,
            lastRenewal: new Date("2026-12-09T00:00:00Z"),
            isActive: true,
        },
        userSubscription: {
            name: "Orange 13 Max",
            plan: "My Plan",
            dueAmount: 7,
            serviceFees: 1,
            total: 8,
        }
    },
    onLaunch() { },
});
