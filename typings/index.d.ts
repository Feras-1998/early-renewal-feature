interface IAppOption {
  globalData: {
    user: IUser | null,
    userSubscription: IUserSubscription | null;
  };
}

interface IUser {
  msisdn: string | null;
  balance: number;
  lastRenewal: Date;
  isActive: boolean;
}

interface IUserSubscription {
  name: string | null;
  plan: string | null;
  dueAmount: number;
  serviceFees: number;
  total: number;
}