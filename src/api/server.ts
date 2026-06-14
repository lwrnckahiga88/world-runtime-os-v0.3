import express from "express";
import cors from "cors";
import { WorldRuntimeCore } from "../core/runtimeCore";
import { SHAPlugin } from "../plugins/shaPlugin";
import { MpesaPlugin } from "../plugins/mpesaPlugin";

const app = express();
app.use(cors());
app.use(express.json());

const runtime = new WorldRuntimeCore();

runtime.registerPlugin(SHAPlugin);
runtime.registerPlugin(MpesaPlugin);

app.post("/execute", async (req, res) => {
  const { pluginId, method, payload } = req.body;

  const result = await runtime.execute(
    pluginId,
    method,
    payload
  );

  res.json(result);
});

app.get("/plugins", (req, res) => {
  res.json(runtime.registry.list());
});

app.listen(3000, () => {
  console.log("World Runtime OS v0.3 running on :3000");
});
