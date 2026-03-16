import { config } from "dotenv";
import express from "express";
import { aiRouter } from "./routes/aiRouter.mjs";

config();

const app = express();
const port = process.env.PORT;
const apiKey = process.env.OPENAI_API_KEY;

if (!port) throw Error("PORT does not exist in .env, or its value is invalid");

if (!apiKey)
  throw Error("OPENAI_API_KEY does not exist in .env, or its value is invalid");

app.use("/", aiRouter);

app.listen(port, (error) => {
  if (error) {
    console.error(error);
  }

  console.log(`API is running on port: ${port}`);
});
