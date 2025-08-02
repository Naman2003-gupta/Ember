import express from "express"
import { streamText, generateText } from "ai"
import { deepseek } from "@ai-sdk/deepseek"

const router = express.Router()

// Enhanced logging middleware
router.use((req, res, next) => {
  console.log(`🔍 Chat API: ${req.method} ${req.path}`)
  console.log("📤 Request body:", JSON.stringify(req.body, null, 2))
  console.log("🔑 API Key configured:", !!process.env.DEEPSEEK_API_KEY)
  next()
})

// ✅ ENHANCED DEBUGGING VERSION
router.post("/", async (req, res) => {
  try {
    const { messages } = req.body

    console.log("📨 Received messages:", messages)

    // Validate input
    if (!messages || !Array.isArray(messages)) {
      console.log("❌ Invalid messages format")
      return res.status(400).json({
        error: "Invalid messages format. Expected an array of messages.",
        code: "INVALID_INPUT",
      })
    }

    if (messages.length === 0) {
      console.log("❌ Empty messages array")
      return res.status(400).json({
        error: "Messages array cannot be empty.",
        code: "EMPTY_MESSAGES",
      })
    }

    if (!process.env.DEEPSEEK_API_KEY) {
      console.error("❌ DEEPSEEK_API_KEY is not configured")
      return res.status(500).json({
        error: "API configuration error",
        code: "MISSING_API_KEY",
      })
    }

    console.log("✅ Starting DeepSeek API call...")
    console.log("🔑 Using API Key:", process.env.DEEPSEEK_API_KEY?.substring(0, 15) + "...")

    // ✅ Set headers for streaming
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    })

    // ✅ ENHANCED: Try with simpler parameters first
    const result = await streamText({
      model: deepseek("deepseek-chat"),
      messages,
      system: "You are EMBER, a helpful AI assistant. Always respond with at least a few words.",
      temperature: 0.7,
      maxTokens: 100, // ✅ Reduced for testing
      topP: 0.9,
    })

    console.log("✅ DeepSeek API call successful, starting manual stream...")
    console.log("🔍 Stream object:", typeof result.textStream)

    let fullResponse = ""
    let chunkCount = 0

    // ✅ Enhanced streaming with more debugging
    try {
      for await (const chunk of result.textStream) {
        chunkCount++
        fullResponse += chunk
        console.log(`📝 Chunk ${chunkCount}:`, JSON.stringify(chunk))
        res.write(chunk)
      }
    } catch (streamError) {
      console.error("❌ Streaming error:", streamError)
    }

    console.log("📊 Total chunks received:", chunkCount)
    console.log("✅ Complete response:", JSON.stringify(fullResponse))
    console.log("📏 Response length:", fullResponse.length)
    console.log("✅ Stream finished, closing connection")

    res.end()
  } catch (error) {
    console.error("❌ DeepSeek API Error:", error)
    console.error("❌ Error name:", error.name)
    console.error("❌ Error message:", error.message)
    console.error("❌ Error status:", error.status)
    console.error("❌ Error response:", error.response?.data)

    // If headers haven't been sent yet, send error response
    if (!res.headersSent) {
      return res.status(500).json({
        error: "An unexpected error occurred. Please try again.",
        code: "INTERNAL_ERROR",
        details: error.message,
      })
    } else {
      // If streaming has started, just end the stream
      res.end()
    }
  }
})

// ✅ ENHANCED Test endpoint with more debugging
router.get("/test", async (req, res) => {
  try {
    console.log("🧪 Testing DeepSeek connection...")
    console.log("🔑 API Key preview:", process.env.DEEPSEEK_API_KEY?.substring(0, 15) + "...")

    const result = await generateText({
      model: deepseek("deepseek-chat"),
      messages: [{ role: "user", content: "Say exactly: Hello from EMBER!" }],
      maxTokens: 20,
      temperature: 0.1,
    })

    console.log("✅ Test successful!")
    console.log("📝 Generated text:", JSON.stringify(result.text))
    console.log("📊 Usage:", result.usage)
    console.log("📏 Text length:", result.text?.length || 0)

    res.json({
      success: true,
      message: result.text,
      usage: result.usage,
      textLength: result.text?.length || 0,
      apiKeyConfigured: !!process.env.DEEPSEEK_API_KEY,
    })
  } catch (error) {
    console.error("❌ Test failed:", error)
    console.error("❌ Error details:", {
      name: error.name,
      message: error.message,
      status: error.status,
      response: error.response?.data,
    })

    res.status(500).json({
      success: false,
      error: error.message,
      errorName: error.name,
      errorStatus: error.status,
      apiKeyConfigured: !!process.env.DEEPSEEK_API_KEY,
    })
  }
})

// Health check
router.get("/health", (req, res) => {
  res.json({
    status: "OK",
    service: "Chat API",
    timestamp: new Date().toISOString(),
    deepseek_configured: !!process.env.DEEPSEEK_API_KEY,
    api_key_preview: process.env.DEEPSEEK_API_KEY?.substring(0, 15) + "...",
  })
})

export default router
