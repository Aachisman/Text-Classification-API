# AI-Assisted Text Classification API

A Node.js and Express backend service that classifies incoming customer text into **Complaint**, **Query**, **Feedback**, or **Other** alongside a confidence score using a locally hosted Zero-Shot AI model.

---

## How AI Is Used

This project uses **`Xenova/bart-large-mnli`** (the ONNX port of Meta's **`facebook/bart-large-mnli`**) executed natively inside Node.js via **`@huggingface/transformers`**.

### Architecture & Workflow
1. **Input Validation (Zod):** Incoming text is trimmed and validated to ensure it is non-empty and contains meaningful characters before reaching the controller.
2. **Zero-Shot Natural Language Inference (NLI):** Instead of training a custom classifier on labeled datasets, the model treats classification as a logical entailment check:
   * **Premise:** The user's input message.
   * **Hypothesis:** `"This text is about a {category}."` evaluated against `["Complaint", "Query", "Feedback", "Other"]`.
3. **Probability Scoring:** The model scores how strongly the input supports each category and returns the highest-scoring label with a normalized confidence score (`0` to `1`).
---

## Environment Setup

### Prerequisites
* **Node.js** `v18+` (with ES Modules enabled via `"type": "module"` in `package.json`)
* **RAM:** At least `1 GB` available memory for loading the quantized ONNX model

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Aachisman/Text-Classification-API.git
   cd <your-project-folder>
   ```

2. **Install dependencies:**
   ```bash
   npm install express zod @huggingface/transformers dotenv
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   > **First-Run Note:** On initial startup, `@huggingface/transformers` automatically downloads and caches the `Xenova/bart-large-mnli` ONNX weights (~400 MB). Subsequent startups load immediately from the local cache.

---

## API Reference

### Classify Text
Classifies a text string into one of four categories and returns the confidence score.

* **Endpoint:** `POST /api/classify` 
* **Headers:** `Content-Type: application/json`

#### Request Body
```json
{
  "text": "My order arrived damaged and nobody is replying to my support emails."
}
```

#### Success Response (`200 OK`)
```json
{
  "category": "Complaint",
  "confidence": 0.64493
}
```

#### Validation Error Response (`400 Bad Request`)
Returned when `text` is missing, whitespace-only, or lacks meaningful words:
```json
{
  "error": "Text must be at least 1 character long"
}
```

#### Example cURL Request
```bash
curl -X POST http://localhost:3000/api/classify \
  -H "Content-Type: application/json" \
  -d '{"text": "How can I reset my account password?"}'
```

---

## Project Structure
```text
├── controllers/
│   └── classifyController.js    
├── services/
│   └── classifyTextService.js   
├── routes/
│   └── classifyRoutes.js        
├── app.js                       
├── config.js                  
├── server.js                    
├── .env                         # Environment variables (ignored in Git)
└── package.json                 
```


