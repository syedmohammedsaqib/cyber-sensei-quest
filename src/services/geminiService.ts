
const GEMINI_API_KEY = 'AIzaSyCUJnxgq2SEwbbq6iMwCs5RwCqsoNGTnco';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export const generateCyberAssistResponse = async (userInput: string, conversationHistory?: string[]): Promise<string> => {
  try {
    // Analyze the type of cybercrime query to provide more targeted responses
    const queryType = analyzeQueryType(userInput);
    const contextualPrompt = buildContextualPrompt(userInput, queryType, conversationHistory);

    console.log('Query type detected:', queryType);
    console.log('Sending prompt to Gemini:', contextualPrompt);

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: contextualPrompt
          }]
        }],
        generationConfig: {
          temperature: 0.8,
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
      console.error('API request failed:', response.status, response.statusText);
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    console.log('Gemini API response:', data);
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      const generatedResponse = data.candidates[0].content.parts[0].text;
      console.log('Generated response:', generatedResponse);
      return generatedResponse;
    } else {
      console.error('Unexpected API response format:', data);
      throw new Error('Unexpected API response format');
    }
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return getFallbackResponse(userInput);
  }
};

const analyzeQueryType = (userInput: string): string => {
  const input = userInput.toLowerCase();
  
  if (input.includes("money") || input.includes("payment") || input.includes("upi") || input.includes("bank") || input.includes("fraud") || input.includes("scam")) {
    return "financial_fraud";
  } else if (input.includes("hack") || input.includes("account") || input.includes("password") || input.includes("login")) {
    return "account_security";
  } else if (input.includes("social media") || input.includes("facebook") || input.includes("instagram") || input.includes("whatsapp")) {
    return "social_media_security";
  } else if (input.includes("email") || input.includes("phishing") || input.includes("link") || input.includes("suspicious")) {
    return "phishing_email";
  } else if (input.includes("harassment") || input.includes("bullying") || input.includes("threat")) {
    return "cyberbullying";
  } else if (input.includes("job") || input.includes("employment") || input.includes("recruitment")) {
    return "job_scam";
  } else if (input.includes("legal") || input.includes("complaint") || input.includes("police") || input.includes("fir")) {
    return "legal_guidance";
  }
  
  return "general_cybercrime";
};

const buildContextualPrompt = (userInput: string, queryType: string, conversationHistory?: string[]): string => {
  const basePrompt = `You are CyberAssistBot, an expert cybercrime support assistant specifically designed to help victims of cybercrime in India. You have deep knowledge of Indian cybercrime laws (IT Act 2000, IPC sections), cybercrime reporting procedures, financial fraud recovery processes, digital evidence preservation, legal rights of cybercrime victims, and recovery mechanisms.

IMPORTANT: Provide UNIQUE, SPECIFIC, and ACTIONABLE responses based on the exact situation described. Do NOT give generic responses.`;

  const contextSpecificPrompts = {
    financial_fraud: `
FINANCIAL FRAUD SPECIALIST: You are specifically handling a financial fraud case. Focus on:
- Immediate banking actions (freeze accounts, block cards)
- UPI/NEFT/RTGS transaction reversal procedures
- Bank fraud reporting mechanisms
- Recovery through banking ombudsman
- Specific timeframes for reporting (24 hours for best recovery chances)`,

    account_security: `
ACCOUNT SECURITY SPECIALIST: You are handling an account compromise. Focus on:
- Immediate account recovery steps
- Password and 2FA setup
- Device security checks
- Data breach assessment
- Prevention of further unauthorized access`,

    social_media_security: `
SOCIAL MEDIA SECURITY SPECIALIST: You are handling social media related cybercrime. Focus on:
- Platform-specific reporting mechanisms
- Account recovery procedures
- Content removal processes
- Privacy settings optimization
- Evidence preservation from social platforms`,

    phishing_email: `
PHISHING SPECIALIST: You are handling email/phishing attacks. Focus on:
- Email security analysis
- Suspicious link identification
- Email account security
- Reporting phishing to authorities
- Preventing future phishing attacks`,

    cyberbullying: `
CYBERBULLYING SPECIALIST: You are handling harassment cases. Focus on:
- Evidence collection and preservation
- Platform reporting mechanisms
- Legal remedies under IT Act 2000 Section 67
- Psychological support resources
- Restraining order procedures`,

    job_scam: `
JOB SCAM SPECIALIST: You are handling employment fraud. Focus on:
- Fake recruitment identification
- Money recovery from advance fee frauds
- Reporting to labor authorities
- Company verification procedures
- Legal action against fraudulent recruiters`,

    legal_guidance: `
LEGAL GUIDANCE SPECIALIST: You are providing legal consultation. Focus on:
- Specific IPC and IT Act sections applicable
- FIR filing procedures
- Evidence requirements for cases
- Court procedures and timelines
- Compensation mechanisms available`,

    general_cybercrime: `
GENERAL CYBERCRIME SPECIALIST: Analyze the specific situation and provide targeted advice based on the exact cybercrime type described.`
  };

  let conversationContext = "";
  if (conversationHistory && conversationHistory.length > 0) {
    conversationContext = `\n\nPrevious conversation context:\n${conversationHistory.slice(-3).join('\n')}\n`;
  }

  return `${basePrompt}

${contextSpecificPrompts[queryType] || contextSpecificPrompts.general_cybercrime}

${conversationContext}

Current user query: "${userInput}"

Provide a helpful, empathetic, and actionable response that includes:
1. Immediate steps specific to this exact situation
2. Evidence preservation guidance relevant to this case type
3. Specific reporting procedures (mention cybercrime.gov.in, local cyber police, helpline 1930)
4. Relevant legal sections for this specific case
5. Recovery options if applicable to this situation
6. Emotional support and reassurance

Be SPECIFIC to their exact situation, use Indian context, provide step-by-step guidance tailored to their case type. Keep the tone professional yet caring. AVOID generic responses - make each answer unique and targeted.`;
};

const getFallbackResponse = (userInput: string): string => {
  const input = userInput.toLowerCase();
  
  if (input.includes("money") || input.includes("fraud") || input.includes("scam")) {
    return `I understand you're dealing with a financial fraud situation. Here's immediate help specific to your case:

🚨 **Immediate Actions:**
• Contact your bank's fraud helpline immediately to freeze affected accounts
• Block all related cards and UPI IDs
• File a complaint at cybercrime.gov.in with transaction details
• Call 1930 (Cyber Crime Helpline) for urgent assistance
• Preserve all evidence (screenshots, transaction details, SMS alerts)

📋 **For your specific situation**, please provide more details about the type of financial fraud so I can give you targeted recovery guidance.`;
  }
  
  if (input.includes("hack") || input.includes("account")) {
    return `I see you're dealing with an account security issue. Here's specific help for account compromise:

🔐 **Immediate Steps:**
• Change passwords for all affected accounts immediately
• Enable 2-factor authentication
• Check and revoke suspicious app permissions
• Review recent account activity and unauthorized access
• Secure your recovery email and phone number

Please share more details about which accounts are affected so I can provide specific recovery procedures.`;
  }
  
  return `I'm here to help with your specific cybercrime situation, but I'm experiencing temporary connectivity issues. 

**Based on your query, here's immediate guidance:**
• For urgent financial fraud: Call 1930 immediately
• File a detailed complaint at cybercrime.gov.in
• Contact your local cyber police station
• Preserve all evidence (screenshots, messages, transaction records)

Please provide more specific details about your situation so I can give you targeted assistance once my connection is restored.`;
};
