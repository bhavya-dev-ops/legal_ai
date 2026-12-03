const https = require("https");
const pdfParse = require("pdf-parse");
const { createWorker } = require("tesseract.js");

/**
 * Extract text from PDF buffer or Image buffer with strict validation & Groq fallback
 */
async function extractTextFromDocument(fileBuffer, mimeType, originalName) {
  let extractedText = "";
  let successMethod = null;

  const isPdf =
    mimeType === "application/pdf" ||
    (originalName && originalName.toLowerCase().endsWith(".pdf"));

  // 1. Primary Extraction Attempt: pdf-parse (for PDFs) or Tesseract OCR (for Images)
  if (isPdf) {
    console.log(`[DocumentProcessor] Attempting pdf-parse extraction for: ${originalName}`);
    try {
      const pdfData = await pdfParse(fileBuffer);
      if (pdfData && pdfData.text) {
        extractedText = cleanExtractedText(pdfData.text);
        if (extractedText.length >= 30) {
          successMethod = "pdf-parse";
        }
      }
    } catch (err) {
      console.warn(`[DocumentProcessor] pdf-parse failed for ${originalName}: ${err.message}`);
    }
  } else {
    console.log(`[DocumentProcessor] Attempting local Tesseract OCR for: ${originalName}`);
    try {
      const ocrText = await runOCR(fileBuffer);
      extractedText = cleanExtractedText(ocrText);
      if (extractedText.length >= 30) {
        successMethod = "local-ocr (tesseract)";
      }
    } catch (err) {
      console.warn(`[DocumentProcessor] Tesseract OCR failed for ${originalName}: ${err.message}`);
    }
  }

  // 2. Validation Check: If text is empty or < 30 characters, trigger Groq Vision OCR fallback
  if (!successMethod || extractedText.length < 30) {
    console.log(
      `[DocumentProcessor] Primary extraction produced ${extractedText.length} characters (< 30). Triggering Groq Vision API fallback...`
    );

    const groqText = await callGroqVisionAPI(fileBuffer, mimeType);
    if (groqText && groqText.length >= 30) {
      extractedText = cleanExtractedText(groqText);
      successMethod = "groq-vision-ocr";
    }
  }

  // 3. Log Extraction Result
  if (successMethod) {
    console.log(
      `[DocumentProcessor] Extraction SUCCESS via [${successMethod}]. Extracted ${extractedText.length} characters from ${originalName}.`
    );
    return extractedText;
  } else {
    console.error(
      `[DocumentProcessor] Extraction FAILED for ${originalName}. All extraction methods returned < 30 characters.`
    );
    return null;
  }
}

/**
 * Call Groq Vision API (llama-3.2-11b-vision-preview / llama-3.2-90b-vision-preview)
 */
async function callGroqVisionAPI(fileBuffer, mimeType) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey.includes("your_") || apiKey.trim() === "") {
    console.log("[DocumentProcessor] GROQ_API_KEY not configured or is placeholder in environment variables.");
    return null;
  }

  try {
    const base64Data = fileBuffer.toString("base64");
    const imageMime = mimeType && mimeType.startsWith("image/") ? mimeType : "image/png";
    const dataUrl = `data:${imageMime};base64,${base64Data}`;

    const payload = JSON.stringify({
      model: "llama-3.2-11b-vision-preview",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Extract all readable text from this document image, preserving structure like dates, names, amounts, notice periods, and legal terms.",
            },
            {
              type: "image_url",
              image_url: {
                url: dataUrl,
              },
            },
          ],
        },
      ],
      temperature: 0,
      max_tokens: 1500,
    });

    const url = new URL("https://api.groq.com/openai/v1/chat/completions");

    return new Promise((resolve) => {
      const options = {
        method: "POST",
        hostname: url.hostname,
        path: url.pathname,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      };

      const req = https.request(options, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            const json = JSON.parse(data);
            const content = json?.choices?.[0]?.message?.content;
            if (content && content.trim().length >= 30) {
              resolve(content.trim());
            } else {
              console.warn("[DocumentProcessor] Groq Vision API output was empty or under 30 characters.");
              resolve(null);
            }
          } catch (e) {
            console.error("[DocumentProcessor] Failed to parse Groq Vision API JSON response:", e.message);
            resolve(null);
          }
        });
      });

      req.on("error", (err) => {
        console.error("[DocumentProcessor] Groq Vision API HTTP request error:", err.message);
        resolve(null);
      });

      req.write(payload);
      req.end();
    });
  } catch (err) {
    console.error("[DocumentProcessor] Exception in Groq Vision API call:", err.message);
    return null;
  }
}

/**
 * Run Tesseract OCR on image buffer
 */
async function runOCR(imageBuffer) {
  try {
    const worker = await createWorker("eng");
    const {
      data: { text },
    } = await worker.recognize(imageBuffer);
    await worker.terminate();
    return text || "";
  } catch (err) {
    console.error("[DocumentProcessor] Tesseract OCR Exception:", err.message);
    return "";
  }
}

/**
 * Clean and normalize extracted document text
 */
function cleanExtractedText(text) {
  if (!text) return "";
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

module.exports = {
  extractTextFromDocument,
};
