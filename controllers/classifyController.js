import { classifyText } from "../services/classifyTextService.js";

export async function classifyTextController(req, res) {
    try {
        const { text } = req.body;
        const result = await classifyText(text);
        res.status(200).json(result);

    } catch (error) {
        console.error(error);
        error.statuscode = error.statuscode || 500;
        res.status(error.statuscode).json({ error: error.message });
    }
}