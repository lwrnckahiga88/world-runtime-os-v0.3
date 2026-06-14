import axios from "axios";

export class FederationManager {
  constructor(public peers: string[]) {}

  async broadcast(event: any) {
    await Promise.all(
      this.peers.map(async p => {
        try {
          await axios.post(`${p}/event`, event);
        } catch {
          console.log(`[FED] peer offline ${p}`);
        }
      })
    );
  }
}
