import { RuntimePlugin } from "../types/plugin";

export class PluginRegistry {
  private plugins: Map<string, RuntimePlugin> = new Map();

  register(plugin: RuntimePlugin) {
    this.plugins.set(plugin.id, plugin);
    console.log(`[PLUGIN] Registered → ${plugin.id}`);
  }

  get(id: string) {
    return this.plugins.get(id);
  }

  list() {
    return Array.from(this.plugins.keys());
  }
}
