import { getAnswer } from "../services/aiService";
import { createHtmlForAnswer } from "./htmlUtil";

export const initAiForm = async () => {
    const nameInput = (document.getElementById("nameInput") as HTMLInputElement).value;

    let userText = "";
    if (nameInput) userText = nameInput;

    const answer = await getAnswer(userText);

    createHtmlForAnswer(answer);

    if (nameInput) userText = ""; 
}