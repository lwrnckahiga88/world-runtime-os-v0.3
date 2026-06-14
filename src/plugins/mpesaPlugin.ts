export const MpesaPlugin = {
  id: "mpesa-plugin",

  async connect() {
    return { status: "connected" };
  },

  async write(tx: any) {
    return {
      status: "initiated",
      provider: "M-Pesa",
      tx
    };
  },

  async read() {
    return { balance: "mock" };
  },

  async health() {
    return { status: "ok" };
  },

  billing() {
    return {
      costPerCall: 0.05,
      currency: "KES"
    };
  }
};
