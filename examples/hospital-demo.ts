import axios from "axios";

async function run() {
  await axios.post("http://localhost:3000/execute", {
    pluginId: "sha-plugin",
    method: "read",
    payload: "P001"
  });

  await axios.post("http://localhost:3000/execute", {
    pluginId: "mpesa-plugin",
    method: "write",
    payload: { amount: 500 }
  });
}

run();
