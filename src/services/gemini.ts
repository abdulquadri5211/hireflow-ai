import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export const optimizeResume = async (resume: string, jobDescription: string) => {
  const prompt = `
    You are an expert ATS optimization consultant.
    Your task is to rewrite the following resume to better match the job description provided.
    Ensure the tone is professional, achievement-oriented, and includes relevant keywords from the job description.
    Keep the output in clear Markdown format.
    
    Resume:
    ${resume}
    
    Job Description:
    ${jobDescription}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
};

export const generateCoverLetter = async (resume: string, jobDescription: string, company: string) => {
  const prompt = `
    Write a compelling and personalized cover letter for ${company} based on this resume and job description.
    Maintain a professional and enthusiastic tone.
    Output: Only the cover letter text in Markdown.
    
    Resume:
    ${resume}
    
    Job Description:
    ${jobDescription}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
};

export const scoreResume = async (resume: string, jobDescription: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `
      Score the following resume against the job description.
      Provide a match percentage (0-100) and brief technical feedback on what's missing.
      Output format: JSON with "score" (number) and "feedback" (string).
      
      Resume:
      ${resume}
      
      Job Description:
      ${jobDescription}
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          feedback: { type: Type.STRING },
        },
      },
    },
  });

  return JSON.parse(response.text || '{}');
};

export const generateInterviewQuestions = async (role: string, company: string, jobDescription: string) => {
  const prompt = `
    You are an expert technical interviewer at ${company}.
    Generate 5 relevant interview questions for the role: ${role}.
    Include a mix of behavioral and technical questions based on the job description.
    Output: JSON array of objects with "question" and "category" (e.g., Technical, Behavioral).
    
    Job Description:
    ${jobDescription}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                category: { type: Type.STRING },
              },
            },
          },
        },
      },
    },
  });

  return JSON.parse(response.text || '{"questions": []}');
};

export const evaluateInterviewAnswer = async (question: string, answer: string, role: string) => {
  const prompt = `
    Evaluate the following interview answer for the role of ${role}.
    Question: ${question}
    Answer: ${answer}
    
    Provide a score (0-100), key strengths, and specific areas for improvement.
    Output: JSON with "score", "strengths", and "improvements".
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          strengths: { type: Type.STRING },
          improvements: { type: Type.STRING },
        },
      },
    },
  });

  return JSON.parse(response.text || '{}');
};
