import { PluginRegistry } from "./pluginRegistry";
import { BillingEngine } from "./billingEngine";

export class WorldRuntimeCore {
  registry = new PluginRegistry();
  billing = new BillingEngine();

  registerPlugin(plugin: any) {
    this.registry.register(plugin);
  }

  async execute(pluginId: string, method: string, payload: any) {
    const plugin: any = this.registry.get(pluginId);

    const cost = plugin.billing().costPerCall;
    this.billing.charge(pluginId, method, cost);

    return await plugin[method](payload);
  }
}
