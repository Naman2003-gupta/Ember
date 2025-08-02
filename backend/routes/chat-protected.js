const express = require("express")
const { authenticateToken } = require("../middleware/auth")
const { handleChatRequest, handleChatRequestSync, getChatHistory } = require("../controllers/chatController")

const router = express.Router()

// Apply authentication middleware to all routes
router.use(authenticateToken)

// Middleware to log authenticated requests
router.use((req, res, next) => {
  console.log(`Authenticated Chat API: ${req.method} ${req.path} - User: ${req.user.email}`)
  next()
})

// POST /api/chat/protected - Streaming chat (authenticated)
router.post("/", handleChatRequest)

// POST /api/chat/protected/sync - Non-streaming chat (authenticated)
router.post("/sync", handleChatRequestSync)

// GET /api/chat/protected/history - Get user's chat history
router.get("/history", getChatHistory)

module.exports = router
