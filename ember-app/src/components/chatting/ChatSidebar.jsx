"use client"
import { useState, useEffect } from "react"
import {
  LayoutDashboard,
  MessageCircle,
  Search,
  Clock,
  Star,
  Settings,
  Trash2,
  Menu,
  X
} from "lucide-react"
import { NavLink } from "react-router-dom"

const ChatSidebar = ({ isMobile = false, initialCollapsed = false, onClose, isOpen = true }) => {
  const [collapsed, setCollapsed] = useState(initialCollapsed)
  const [previousChats, setPreviousChats] = useState([])

  // Load chat history from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("chatHistory")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setPreviousChats(parsed)
      } catch (e) {
        console.error("Failed to parse chat history", e)
      }
    }
  }, [])

  // Reset collapsed state when sidebar opens/closes on mobile
  useEffect(() => {
    if (isMobile && isOpen) {
      setCollapsed(false)
    }
  }, [isMobile, isOpen])

  const toggleCollapse = () => {
    if (isMobile) {
      onClose?.()
    } else {
      setCollapsed(!collapsed)
    }
  }

  const handleNavClick = () => {
    if (isMobile) {
      onClose?.()
    }
  }

  return (
    <div
      className={`relative flex flex-col
        ${collapsed && !isMobile ? "w-18" : "w-64"} 
        bg-[#ffdaba] border-4 border-[#0081A7] rounded-r-lg shadow-xl
        font-sans h-screen transition-all duration-300
      `}
    >
      {/* Fixed Header Section */}
      <div className="flex-shrink-0 relative p-3 md:p-5 pt-3">
        <div className={`absolute top-2 z-50`}>
          <button
            onClick={toggleCollapse}
            className={`p-1 rounded-full ${collapsed && !isMobile ? "bg-transparent" : ""}`}
            aria-label={isMobile ? "Close sidebar" : collapsed ? "Open sidebar" : "Close sidebar"}
          >
            {collapsed && !isMobile ? (
              <Menu size={24} className="text-black" />
            ) : (
              <X size={24} className="text-gray-700" />
            )}
          </button>
        </div>

        {!collapsed || isMobile ? (
          <h1
            className="text-3xl font-normal tracking-[0.1em] mt-8 mb-4 text-center text-black"
            style={{ fontFamily: "Just Cosmic" }}
          >
            <NavLink to="/"> EMBER
                   </NavLink>
          </h1>
        ) : null}
      </div>

      {/* Scrollable Content Section */}
      <div className="flex-1 overflow-y-auto px-3 md:px- pt-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent scrollbar-hide">
        <nav className="space-y-2 mb-6">
          <NavLink
            to="/dashboard"
            className="flex items-center gap-2 text-black font-semibold mb-3 hover:underline transition-all px-2 rounded-md hover:bg-black/10"
            onClick={handleNavClick}
          >
            <LayoutDashboard className="w-5 h-5" />
            {(!collapsed || isMobile) && <span>Dashboard</span>}
          </NavLink>

          <NavLink
            to="/chat"
            className="flex items-center gap-2 text-black font-semibold mb-3 hover:underline transition-all px-2 rounded-md hover:bg-black/10"
            onClick={handleNavClick}
          >
            <MessageCircle className="w-5 h-5" />
            {(!collapsed || isMobile) && <span>New Chat</span>}
          </NavLink>

          <NavLink
            to="/chat/search"
            className="flex items-center gap-2 text-black font-semibold mb-3 hover:underline transition-all px-2 rounded-md hover:bg-black/10"
            onClick={handleNavClick}
          >
            <Search className="w-5 h-5" />
            {(!collapsed || isMobile) && <span>Search</span>}
          </NavLink>

          <div className="flex items-center gap-2 text-black font-semibold mb-3 cursor-pointer hover:underline transition-all px-2 rounded-md hover:bg-black/10">
            <Star className="w-5 h-5" />
            {(!collapsed || isMobile) && <span>Favorites</span>}
          </div>
        </nav>

        {/* Previous Chats Section */}
        {!collapsed || isMobile ? (
          <div className="mb-6">
            <h3 className="text-black font-semibold text-sm mb-3 flex items-center gap-2 sticky top-0 bg-[#ffdaba] py-2 px-2">
              <Clock size={16} />
              <span>Previous Chats</span>
            </h3>
            <ul className="text-sm text-gray-700 space-y-1 pl-5">
              {previousChats.length === 0 ? (
                <li className="text-gray-500 italic">No chat history</li>
              ) : (
                previousChats.map((chat, index) => (
                  <li
                    key={index}
                    className="hover:underline cursor-pointer p-2 rounded-md hover:bg-black/10 transition-colors truncate"
                    onClick={handleNavClick}
                    title={chat.title}
                  >
                    {chat.title}
                  </li>
                ))
              )}
            </ul>
          </div>
        ) : (
          <div className="space-y-4">
            {previousChats.slice(0, 10).map((_, index) => (
              <div
                key={index}
                className="flex justify-center p-2 hover:bg-black/10 rounded-md cursor-pointer"
                onClick={handleNavClick}
              >
                <Clock size={16} className="text-gray-600" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fixed Footer Section */}
      <div className="flex-shrink-0 p-3 border-t border-gray-400/30">
        <div className="flex flex-col gap-3 text-sm text-black">
          <div className="flex items-center gap-2 cursor-pointer hover:underline p-2 rounded-md hover:bg-black/10 transition-colors">
            <Settings className="w-5 h-5" />
            {(!collapsed || isMobile) && <span>Settings</span>}
          </div>
          <div
            className="flex items-center gap-2 cursor-pointer text-red-600 hover:underline p-2 rounded-md hover:bg-red-100/50 transition-colors"
            onClick={() => {
              localStorage.removeItem("chatHistory")
              setPreviousChats([])
            }}
          >
            <Trash2 className="w-5 h-5" />
            {(!collapsed || isMobile) && <span>Clear Chats</span>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatSidebar
