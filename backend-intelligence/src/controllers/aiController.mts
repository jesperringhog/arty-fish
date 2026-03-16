import OpenAI from "openai";

export const aiController = async () => {
  const client = new OpenAI();

  return await client.responses.create({
    model: "gpt-5.4",
    input: "Write a short bedtime story about a turtle, in only one sentence",
  });
};
