const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function generateResponse(chatHistory) {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents:chatHistory,
    });
    
    return response.text;
}
module.exports = generateResponse;










// const { GoogleGenAI } = require("@google/genai");

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });

// async function generateResponse(prompt) {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: [
//       {
//         role: "user",
//         parts: [
//           {
//             text: prompt,
//           },
//         ],
//       },
//     ],
//   });

//   return response.text;
// }

// module.exports = generateResponse;
