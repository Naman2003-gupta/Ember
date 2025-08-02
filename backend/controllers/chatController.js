const { streamText } = require("ai")
const { deepseek } = require("@ai-sdk/deepseek")

// Handle chat request with streaming
const handleChatRequest = async (req, res) => {
  try {
    const { messages } = req.body

    // Validate input
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        error: "Invalid messages format. Expected an array of messages.",
        code: "INVALID_INPUT",
      })
    }

    // Check if messages array is empty
    if (messages.length === 0) {
      return res.status(400).json({
        error: "Messages array cannot be empty.",
        code: "EMPTY_MESSAGES",
      })
    }

    // Validate API key
    if (!process.env.DEEPSEEK_API_KEY) {
      console.error("DEEPSEEK_API_KEY is not configured")
      return res.status(500).json({
        error: "API configuration error",
        code: "MISSING_API_KEY",
      })
    }

    console.log("Processing chat request with", messages.length, "messages")

    // Set headers for streaming response
    res.setHeader("Content-Type", "text/plain; charset=utf-8")
    res.setHeader("Transfer-Encoding", "chunked")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")
    res.setHeader("Access-Control-Allow-Origin", "*")

    // Create streaming response with DeepSeek
    const result = await streamText({
      model: deepseek("deepseek-chat"),
      messages,
      system: `You are EMBER, a helpful and empathetic AI therapist assistant. 
      
      Guidelines:
      - Be warm, understanding, and supportive
      - Listen actively and respond thoughtfully
      - Provide helpful insights while being non-judgmental
      - Keep responses conversational and engaging
      - If someone needs professional help, gently suggest they consider speaking with a licensed therapist
      - Maintain appropriate boundaries as an AI assistant`,

      // Model parameters
      temperature: 0.7,
      maxTokens: 1500,
      topP: 0.9,
    })

    // Stream the response
    for await (const chunk of result.textStream) {
      res.write(chunk)
    }

    res.end()
  } catch (error) {
    console.error("DeepSeek API Error:", error)

    // Handle specific error types
    if (error.message?.includes("API key")) {
      return res.status(401).json({
        error: "Authentication failed. Please check your API key.",
        code: "INVALID_API_KEY",
      })
    }

    if (error.message?.includes("rate limit") || error.status === 429) {
      return res.status(429).json({
        error: "Rate limit exceeded. Please try again later.",
        code: "RATE_LIMIT_EXCEEDED",
      })
    }

    if (error.message?.includes("quota") || error.message?.includes("billing")) {
      return res.status(402).json({
        error: "API quota exceeded. Please check your billing.",
        code: "QUOTA_EXCEEDED",
      })
    }

    if (error.message?.includes("network") || error.code === "ECONNREFUSED") {
      return res.status(503).json({
        error: "Network error. Please try again.",
        code: "NETWORK_ERROR",
      })
    }

    // Generic server error
    return res.status(500).json({
      error: "An unexpected error occurred. Please try again.",
      code: "INTERNAL_ERROR",
    })
  }
}

// Handle non-streaming chat request (alternative)
const handleChatRequestSync = async (req, res) => {
  try {
    const { messages } = req.body

    // Validate input
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        error: "Invalid messages format",
        code: "INVALID_INPUT",
      })
    }

    // Generate text without streaming
    const { generateText } = require("ai")

    const result = await generateText({
      model: deepseek("deepseek-chat"),
      messages,
      system: "You are EMBER, a helpful and empathetic AI therapist assistant.",
      temperature: 0.7,
      maxTokens: 1500,
    })

    res.json({
      message: result.text,
      usage: result.usage,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Chat Sync Error:", error)
    res.status(500).json({
      error: "Internal server error",
      code: "INTERNAL_ERROR",
    })
  }
}

// Get chat history (if you want to implement this later)
const getChatHistory = async (req, res) => {
  try {
    // This would connect to your database to get chat history
    // For now, return empty array
    res.json({
      chats: [],
      message: "Chat history feature coming soon",
    })
  } catch (error) {
    console.error("Get Chat History Error:", error)
    res.status(500).json({
      error: "Failed to retrieve chat history",
      code: "HISTORY_ERROR",
    })
  }
}

module.exports = {
  handleChatRequest,
  handleChatRequestSync,
  getChatHistory,
}
