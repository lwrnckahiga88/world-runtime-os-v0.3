import axios from "axios";

export const SHAPlugin = {
  id: "sha-plugin",

  async connect() {
    return { status: "connected", system: "SHA" };
  },

  async read(patientId: string) {
    try {
      const res = await axios.get(
        `https://sha.api/eligibility/${patientId}`
      );

      return res.data;
    } catch {
      return { status: "unreachable" };
    }
  },

  async write(actions: any[]) {
    return { submitted: actions };
  },

  async health() {
    return { status: "ok" };
  },

  billing() {
    return {
      costPerCall: 0.02,
      currency: "USD"
    };
  }
};
