import express, { Router } from "express";
import { aiController } from "../controllers/aiController.mjs";

export const aiRouter = express.Router();

aiRouter.get("/", async (req, res) => {
  const { name } = req.body;
  
    try {
    const response = await aiController();

    if (!response)
      return res.status(400).json({ message: "something went wrong" });

    console.log(response.output);
    res.status(200).send(response.output_text);
  } catch (error) {
    res.status(500).json({ error });
  }
});
