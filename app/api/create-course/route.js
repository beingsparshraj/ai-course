import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import uuid4 from "uuid4";

export async function POST(req) {
  try {
    const { topic, level, duration, noOfChapters, category } = await req.json();

    


    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("GEMINI_API_KEY is not set");

    // Initialize Gemini AI client
    const ai = new GoogleGenAI({ apiKey });

    // Create a chat session
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: [
        {
          role: "user",
          parts: [
            {
              text: `Generate a Course Tutorial on Following Details with fields as:
Course Name, Description, Along with Chapter Name, About, and Duration.
Category: ${category}, Topic: ${topic}, Level: ${level}, Duration: ${duration}, NoOfChapters: ${noOfChapters}.
Return the response strictly in pure JSON format only (no markdown or code blocks).`
            },
          ],
        },
      ],
    });

    // Send the message to Gemini
    const response = await chat.sendMessage({
      message: "Generate the requested course in JSON format.",
    });

    // Get the raw text response
    let aiText = response.text;

    // If Gemini still adds ```json ... ``` — clean it
    let aiTextClean = aiText
      .replace(/```json\s*/g, "")
      .replace(/```/g, "")
      .trim();

    // Parse safely
    let json;
    try {
      json = JSON.parse(aiTextClean);
    } catch (e) {
      json = { error: "Invalid JSON from Gemini", raw: aiText };
    }

    await SaveCourseLayoutInDb(json);

    return NextResponse.json(json);
  } catch (err) {
    console.error("Error generating course:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
