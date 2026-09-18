import "dotenv/config";
import express from "express";
import cors from "cors";
import eximExchangeRateRouter from "./eximExchangeRate.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use("/api", eximExchangeRateRouter);

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
