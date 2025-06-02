
const GEMINI_API_KEY = 'AIzaSyCUJnxgq2SEwbbq6iMwCs5RwCqsoNGTnco';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export const generateCyberAssistResponse = async (userInput: string): Promise<string> => {
  try {
    const prompt = `You are CyberAssistBot, an expert cybercrime support assistant specifically designed to help victims of cybercrime in India. You have deep knowledge of:

- Indian cybercrime laws (IT Act 2000, IPC sections)
- Cybercrime reporting procedures in India
- Financial fraud recovery processes
- Digital evidence preservation
- Legal rights of cybercrime victims
- Recovery mechanisms and compensation schemes

User's problem: "${userInput}"

Provide a helpful, empathetic, and actionable response that includes:
1. Immediate steps to take
2. Evidence preservation guidance
3. Reporting procedures (mention cybercrime.gov.in, local cyber police, helpline 1930)
4. Relevant legal sections
5. Recovery options if applicable
6. Emotional support and reassurance

Be specific to their situation, use Indian context, and provide step-by-step guidance. Keep the tone professional yet caring.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      }),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content.parts[0].text;
    } else {
      throw new Error('Unexpected API response format');
    }
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return getFallbackResponse(userInput);
  }
};

const getFallbackResponse = (userInput: string): string => {
  const input = userInput.toLowerCase();
  
  if (input.includes("money") || input.includes("fraud") || input.includes("scam")) {
    return `I understand you're dealing with a financial fraud situation. Here's immediate help:

🚨 **Immediate Actions:**
• Contact your bank's fraud helpline immediately
• File a complaint at cybercrime.gov.in
• Call 1930 (Cyber Crime Helpline)
• Preserve all evidence (screenshots, transaction details)

📋 **For detailed guidance**, please try asking your question again - I'm having temporary connectivity issues but want to provide you with the most comprehensive help possible.`;
  }
  
  return `I'm here to help with your cybercrime situation, but I'm experiencing temporary connectivity issues. 

**In the meantime:**
• For urgent financial fraud: Call 1930 immediately
• File a complaint at cybercrime.gov.in
• Contact your local cyber police station
• Preserve all evidence (screenshots, messages, etc.)

Please try asking your question again - I want to provide you with specific, detailed guidance for your situation.`;
};
