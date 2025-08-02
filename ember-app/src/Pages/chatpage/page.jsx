"use client"

import { useState, useEffect } from "react"
import ChatSidebar from "../../components/chatting/ChatSidebar"
import Chatting from "../../components/chatting/chatting"
import { Menu } from "lucide-react"

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Close sidebar when clicking outside (mobile only)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobile && sidebarOpen) {
        const sidebar = document.getElementById("mobile-sidebar")
        const menuButton = document.getElementById("menu-button")

        if (sidebar && !sidebar.contains(event.target) && menuButton && !menuButton.contains(event.target)) {
          setSidebarOpen(false)
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isMobile, sidebarOpen])

  // Close sidebar on Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && sidebarOpen) {
        setSidebarOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [sidebarOpen])

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  const openSidebar = () => {
    setSidebarOpen(true)
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white">
      {/* Desktop Sidebar - Always visible on md+ screens */}
      <div className="hidden md:block h-full">
        <ChatSidebar isMobile={false} initialCollapsed={false} onClose={closeSidebar} isOpen={true} />
      </div>

      {/* Mobile Sidebar Overlay - Only show when sidebarOpen is true */}
      {isMobile && sidebarOpen && (
        <>
          {/* Backdrop - Click to close */}
          <div
            className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
            onClick={closeSidebar}
            aria-hidden="true"
          />

          {/* Mobile Sidebar */}
          <div id="mobile-sidebar" className="fixed z-50 inset-y-0 left-0 md:hidden">
            <ChatSidebar isMobile={true} initialCollapsed={false} onClose={closeSidebar} isOpen={sidebarOpen} />
          </div>
        </>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {/* Top Navigation Bar - Fixed height */}
        <header className="flex-shrink-0 flex items-center justify-between border-b border-gray-200 px-4 py-3 shadow-sm bg-[#fff8e3] h-16">
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              id="menu-button"
              onClick={openSidebar}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              aria-label="Open sidebar"
            >
              <Menu size={24} />
            </button>
          </div>

          {/* Page Title */}
          <h1 className="text-xl font-semibold text-gray-800 text-center md:text-left flex-1 px-2">
            Your Personal Therapist
          </h1>

          {/* Spacer for mobile layout balance */}
          <div className="w-10 md:hidden" />
        </header>

        {/* Chat Content Area - Takes remaining height */}
        <main className="flex-1 overflow-hidden bg-white">
          <Chatting />
        </main>
      </div>
    </div>
  )
}
