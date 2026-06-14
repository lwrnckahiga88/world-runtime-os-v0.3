export class BillingEngine {
  ledger: Record<string, number> = {};

  charge(pluginId: string, action: string, cost: number) {
    if (!this.ledger[pluginId]) {
      this.ledger[pluginId] = 0;
    }

    this.ledger[pluginId] += cost;

    console.log(
      `[BILLING] ${pluginId} | ${action} | $${cost}`
    );
  }

  getTotal(pluginId: string) {
    return this.ledger[pluginId] || 0;
  }
}
