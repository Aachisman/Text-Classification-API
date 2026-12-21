import { classifyText } from "../services/classifyTextService.js";

export async function classifyTextController(req, res) {
    try {
        const { text } = req.body;
        const result = await classifyText(text);
        res.status(200).json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
}