import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import axios from "axios";
import FormData from "form-data";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import pdf from "pdf-parse-fork";

// ✅ Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// 🔥 Central AI function
async function generateText(prompt, length = 300, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: Math.min(length || 300, 1000),
        },
      });
      return response.text;
    } catch (error) {
      if (error.status === 429 && i < retries - 1) {
        console.log(`Rate limited. Retrying in 20s... (attempt ${i + 1})`);
        await new Promise(res => setTimeout(res, 20000)); // wait 20s
      } else {
        console.error("Gemini Error:", error);
        throw error;
      }
    }
  }
}
/* -----------------------------------------------------
 🧠 Generate AI Article
----------------------------------------------------- */
export const generateArticle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, length } = req.body;
    const { plan, free_usage } = req;

    if (!prompt)
      return res.json({ success: false, message: "Prompt is required." });

    if (plan !== "premium" && free_usage >= 10)
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });

    const content = await generateText(prompt, length);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'article')
    `;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: free_usage + 1 },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    console.error("generateArticle Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* -----------------------------------------------------
 🏷️ Generate Blog Title
----------------------------------------------------- */
export const generateBlogTitle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt } = req.body;
    const { plan, free_usage } = req;

    if (!prompt)
      return res.json({ success: false, message: "Prompt is required." });

    if (plan !== "premium" && free_usage >= 10)
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });

    const content = await generateText(
      `Generate a catchy blog title for: ${prompt}`,
      100
    );

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'blog-article')
    `;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: free_usage + 1 },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    console.error("generateBlogTitle Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* -----------------------------------------------------
 🎨 Generate Image
----------------------------------------------------- */
export const generateImage = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, publish } = req.body;
    const { plan } = req;

    if (!prompt)
      return res.json({ success: false, message: "Prompt is required." });

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "Premium required.",
      });
    }

    const formData = new FormData();
    formData.append("prompt", prompt);

    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
          ...formData.getHeaders(),
        },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(
      data,
      "binary"
    ).toString("base64")}`;

    const uploadResponse = await cloudinary.uploader.upload(base64Image, {
      folder: "ai_creations",
    });

    const { secure_url } = uploadResponse;

    await sql`
      INSERT INTO creations (user_id, prompt, content, type, publish)
      VALUES (${userId}, ${prompt}, ${secure_url}, 'image', ${publish ?? false})
    `;

    res.json({ success: true, content: secure_url });
  } catch (error) {
    console.error("generateImage Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* -----------------------------------------------------
 🧹 Remove Background
----------------------------------------------------- */
export const removeImageBackground = async (req, res) => {
  try {
    const { userId } = req.auth();
    const image = req.file;
    const { plan } = req;

    if (plan !== "premium")
      return res.json({ success: false, message: "Premium required." });

    const { secure_url } = await cloudinary.uploader.upload(image.path, {
      transformation: [{ effect: "background_removal" }],
    });

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, 'Background removed', ${secure_url}, 'image')
    `;

    res.json({ success: true, content: secure_url });
  } catch (error) {
    console.error("removeImageBackground Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* -----------------------------------------------------
 🎯 Remove Object
----------------------------------------------------- */
export const removeImageObject = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { object } = req.body;
    const image = req.file;
    const { plan } = req;

    if (plan !== "premium")
      return res.json({ success: false, message: "Premium required." });

    const { public_id } = await cloudinary.uploader.upload(image.path);

    const imageUrl = cloudinary.url(public_id, {
      transformation: [{ effect: `gen_remove:${object}` }],
    });

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${`Removed ${object}`}, ${imageUrl}, 'image')
    `;

    res.json({ success: true, content: imageUrl });
  } catch (error) {
    console.error("removeImageObject Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* -----------------------------------------------------
 🧾 Resume Review
----------------------------------------------------- */
export const resumeReview = async (req, res) => {
  try {
    const { userId } = req.auth();
    const resume = req.file;
    const { plan } = req;

    if (plan !== "premium")
      return res.json({ success: false, message: "Premium required." });

    const dataBuffer = fs.readFileSync(resume.path);
    const pdfData = await pdf(dataBuffer);

    const prompt = `Review this resume:\n\n${pdfData.text}`;

    const content = await generateText(prompt, 1000);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, 'Resume Review', ${content}, 'resume-review')
    `;

    res.json({ success: true, content });
  } catch (error) {
    console.error("resumeReview Error:", error);
    res.json({ success: false, message: error.message });
  }
};