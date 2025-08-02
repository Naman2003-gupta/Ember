"use client"
import { useState, useEffect } from "react"
import { Settings, Eye, EyeOff, Save, Trash2 } from "lucide-react"

const ApiKeySettings = ({ isOpen, onClose, onApiKeyChange }) => {
  const [apiKey, setApiKey] = useState("")
  const [showApiKey, setShowApiKey] = useState(false)
  const [siteUrl, setSiteUrl] = useState("")
  const [siteName, setSiteName] = useState("")
  const [model, setModel] = useState("deepseek/deepseek-r1-0528")

  // Load saved settings on component mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem("openrouter_api_key")
    const savedSiteUrl = localStorage.getItem("openrouter_site_url")
    const savedSiteName = localStorage.getItem("openrouter_site_name")
    const savedModel = localStorage.getItem("openrouter_model")

    if (savedApiKey) setApiKey(savedApiKey)
    if (savedSiteUrl) setSiteUrl(savedSiteUrl)
    if (savedSiteName) setSiteName(savedSiteName)
    if (savedModel) setModel(savedModel)
  }, [])

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem("openrouter_api_key", apiKey)
    localStorage.setItem("openrouter_site_url", siteUrl)
    localStorage.setItem("openrouter_site_name", siteName)
    localStorage.setItem("openrouter_model", model)

    // Notify parent component
    onApiKeyChange({
      apiKey,
      siteUrl,
      siteName,
      model,
    })

    alert("Settings saved successfully!")
    onClose()
  }

  const handleClear = () => {
    if (confirm("Are you sure you want to clear all settings?")) {
      localStorage.removeItem("openrouter_api_key")
      localStorage.removeItem("openrouter_site_url")
      localStorage.removeItem("openrouter_site_name")
      localStorage.removeItem("openrouter_model")

      setApiKey("")
      setSiteUrl("")
      setSiteName("")
      setModel("deepseek/deepseek-r1-0528")

      onApiKeyChange({
        apiKey: "",
        siteUrl: "",
        siteName: "",
        model: "deepseek/deepseek-r1-0528",
      })

      alert("Settings cleared!")
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={onClose} />

      {/* Settings Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#0081A7]" />
              <h2 className="text-lg font-semibold text-gray-800">API Settings</h2>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-xl font-bold">
              ×
            </button>
          </div>

          {/* Content */}
          <div className="p-4 space-y-4">
            {/* API Key */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">OpenRouter API Key *</label>
              <div className="relative">
                <input
                  type={showApiKey ? "text" : "password"}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-or-v1-..."
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0081A7] focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Get your API key from{" "}
                <a
                  href="https://openrouter.ai/keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0081A7] hover:underline"
                >
                  openrouter.ai/keys
                </a>
              </p>
            </div>

            {/* Model Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">AI Model</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0081A7] focus:border-transparent"
              >
                <option value="deepseek/deepseek-r1-0528">DeepSeek R1 (Recommended)</option>
                <option value="deepseek/deepseek-chat">DeepSeek Chat</option>
                <option value="openai/gpt-4o">GPT-4o</option>
                <option value="openai/gpt-4o-mini">GPT-4o Mini</option>
                <option value="anthropic/claude-3.5-sonnet">Claude 3.5 Sonnet</option>
                <option value="google/gemini-pro-1.5">Gemini Pro 1.5</option>
              </select>
            </div>

            {/* Site URL (Optional) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Site URL (Optional)</label>
              <input
                type="url"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                placeholder="https://yoursite.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0081A7] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">For rankings on openrouter.ai</p>
            </div>

            {/* Site Name (Optional) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Site Name (Optional)</label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="Your App Name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0081A7] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">For rankings on openrouter.ai</p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-4 border-t border-gray-200">
            <button
              onClick={handleClear}
              className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!apiKey.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-[#0081A7] text-white rounded-md hover:bg-[#006b8c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" />
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ApiKeySettings
