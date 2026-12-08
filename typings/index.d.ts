interface IAppOption {
  globalData: {
    subscription: ISubscription;
  };
}

interface ISubscription {
  name: string;
  plan: string;
  msisdn: string;
}