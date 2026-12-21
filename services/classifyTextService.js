import {z} from "zod";
import { pipeline } from "@huggingface/transformers";


const classifyTextSchema = z.object({
    text: z.string().trim().min(1, "Text must be at least 1 character long")
})

const categories = ["Complaint", "Query", "Feedback", "Other"];
const client = await pipeline("zero-shot-classification", "Xenova/bart-large-mnli");

export async function classifyText(text){
    const parsed = classifyTextSchema.safeParse({ text });

    if (!parsed.success) {
        const err =  new Error(parsed.error.message);
        err.statuscode = 400;
        throw err;
    }
    const result = await client(parsed.data.text,categories,{
          hypothesis_template: "This text is about a{}."
    });

    return {
        category: result.labels[0],
        confidence: Number(result.scores[0].toFixed(5)),
    };
}
