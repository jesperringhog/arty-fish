import './style.scss'
import { initAiForm } from './utils/initAiForm';

document.getElementById("aiForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();

    initAiForm();
})