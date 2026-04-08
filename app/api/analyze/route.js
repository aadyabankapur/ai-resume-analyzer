import { NextResponse } from "next/server";
import { createGroq } from "@ai-sdk/groq";
import { generateText } from "ai";

// Force Node.js runtime (required for pdf-parse and mammoth)
export const runtime = "nodejs";

export async function POST(req) {
    try {
        const formData = await req.formData();
        // Frontend appends with key "file" (see app/page.tsx line 79)
        const file = formData.get("file");
        const targetRole = formData.get("targetRole") || "General";
        const targetCompanies = JSON.parse(formData.get("targetCompanies") || "[]");

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        // Extract text from file
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const fileName = file.name?.toLowerCase() || "";

        console.log(`Analyzing file: ${fileName}, Size: ${buffer.length} bytes`);

        let text = "";

        try {
            if (fileName.endsWith(".pdf")) {
                // Validate PDF magic bytes
                if (buffer.length < 5 || buffer.toString('utf8', 0, 5) !== '%PDF-') {
                    return NextResponse.json({ error: "Invalid PDF file. Please ensure you are uploading a real PDF document." }, { status: 400 });
                }

                // pdf-parse v1.1.1 (stable)
                const pdfParse = (await import("pdf-parse/lib/pdf-parse.js")).default;
                // Use Uint8Array for max compatibility with pdf.js
                const data = await pdfParse(new Uint8Array(buffer));
                text = data.text;
            } else if (fileName.endsWith(".docx")) {
                const mammoth = (await import("mammoth")).default;
                const result = await mammoth.extractRawText({ buffer });
                text = result.value;
            } else {
                return NextResponse.json({ error: "Unsupported file type. Please upload a PDF or DOCX." }, { status: 400 });
            }
        } catch (parseError) {
            console.error("Parsing error:", parseError);
            return NextResponse.json({ error: `Failed to read resume contents: ${parseError.message}` }, { status: 400 });
        }

        if (!text || text.trim().length < 50) {
            return NextResponse.json({ error: "Resume text too short or unreadable." }, { status: 400 });
        }

        const apiKey = (process.env.GROQ_API_KEY || "").trim();
        if (!apiKey) {
            return NextResponse.json({ error: "API Key missing. Please set GROQ_API_KEY in environment variables." }, { status: 500 });
        }
        const modelId = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

        const groq = createGroq({ apiKey });

        const prompt = `You are a Senior Technical Recruiter with 15+ years of experience. 
Analyze the provided text carefully. 

GOAL: Provide a highly accurate, professional resume evaluation for the role: "${targetRole}".
TARGET COMPANIES: ${targetCompanies.length > 0 ? targetCompanies.join(", ") : "Not specified"}.

CRITICAL VALIDATION:
1. If the provided text is NOT a professional resume (e.g., a book page, article, random text, or gibberish), you MUST return 0 for ALL scores and put "INVALID_DOCUMENT" in strengths.
2. Be rigorous. A "good" resume is 7-8. A "perfect" resume is 9-10. Do not give high scores unless the candidate's experience perfectly aligns with the target role.

SCORING RUBRIC:
- Overall: Summary of all factors.
- ATS: Keyword density, header clarity, and formatting compatibility.
- Skills: Presence of top-tier technologies relevant to "${targetRole}".
- Experience: Quantifiable achievements (e.g., "Increased X by Y%"), not just task lists.
- Company Match: Strategic alignment with ${targetCompanies.join(", ") || "industry standards"}.

Return ONLY valid JSON:
{
  "scores": {
    "overall": 0-10,
    "ats": 0-10,
    "skills": 0-10,
    "experience": 0-10,
    "companyMatch": 0-10
  },
  "strengths": ["string"],
  "keywords": ["string"],
  "weaknesses": ["string"],
  "suggestedRoles": [
    { "title": "string", "match": 0-100, "skills": ["string"], "reason": "string" }
  ],
  "companyMatches": [
    { "name": "string", "matchScore": 0-100, "requiredSkills": ["string"], "missingSkills": ["string"], "suggestions": ["string"] }
  ],
  "improvements": [
    { "category": "string", "items": ["string"] }
  ]
}

TEXT TO ANALYZE:
${text.slice(0, 10000)}`;

        const { text: responseText } = await generateText({
            model: groq(modelId),
            prompt: prompt,
            temperature: 0.1,
            maxTokens: 3000,
        });

        console.log("AI Response received (extracting JSON...)");

        try {
            // Find the first '{' and the last '}' to extract the JSON block
            const start = responseText.indexOf('{');
            const end = responseText.lastIndexOf('}');

            if (start === -1 || end === -1) {
                throw new Error("AI response did not contain a valid JSON block.");
            }

            const jsonString = responseText.substring(start, end + 1);
            const result = JSON.parse(jsonString);

            return NextResponse.json(result);
        } catch (parseError) {
            console.error("JSON Parse Error:", parseError);
            console.error("Raw AI Output:", responseText);
            return NextResponse.json(
                { error: "AI returned an invalid response format. Please try again." },
                { status: 500 }
            );
        }

    } catch (error) {
        console.error("Analyze error details:", error?.message || error);
        return NextResponse.json(
            { error: `Analysis failed: ${error?.message || "Unknown error"}. Please try again.` },
            { status: 500 }
        );
    }
}