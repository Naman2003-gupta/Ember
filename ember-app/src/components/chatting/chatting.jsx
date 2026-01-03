

// import React, { useState, useRef, useEffect } from 'react';
// import { Mic, SendHorizontal } from 'lucide-react';
// import Typewriter from 'typewriter-effect';

// export default function Chatting() {
//   const [messages, setMessages] = useState([
//     { sender: 'ai', text: 'Hello! How can I assist you today?' },
//   ]);
//   const [input, setInput] = useState('');
//   const [isAiResponding, setIsAiResponding] = useState(false);
//   const chatContainerRef = useRef(null);

//   const prompts = ['Talk to your assistant...', 'How can I help you?', 'Ask anything...'];

//   const handleSend = () => {
//     if (input.trim() === '') return;

//     const newMessage = { sender: 'user', text: input };
//     setMessages(prev => [...prev, newMessage]);
//     setInput('');
//     setIsAiResponding(true);

//     setTimeout(() => {
//       setMessages((prev) => [
//         ...prev,
//         { sender: 'ai', text: 'This is a response from AI.' },
//       ]);
//       setIsAiResponding(false);
//     }, 2000);
//   };

//   // Scroll to bottom
//   useEffect(() => {
//     if (chatContainerRef.current) {
//       chatContainerRef.current.scrollTo({
//         top: chatContainerRef.current.scrollHeight,
//         behavior: 'smooth',
//       });
//     }
//   }, [messages]);

//   return (
//     <div className="flex flex-col h-full border-y-4 border-[#0081A7]">
//       {/* Chat Messages */}
//       <div
//         ref={chatContainerRef}
//         className="flex-1 overflow-y-auto px-2 sm:px-4 py-4 sm:py-6 bg-[#fdfcdc] flex flex-col-reverse gap-3 sm:gap-4"
//       >
//         {isAiResponding && (
//           <div className="flex justify-start">
//             <div className="px-1 py-1 rounded-lg max-w-[85%] sm:max-w-[75%] md:max-w-[65%] lg:max-w-[55%] text-gray-900 rounded-bl-none">
//               <img
//                 src="/animations/Cattyping.gif"
//                 alt="AI is typing..."
//                 className="h-20 w-auto sm:h-24 md:h-28 lg:h-32"
//               />
//             </div>
//           </div>
//         )}
//         {messages && messages.length > 0 && [...messages].reverse().map((msg, idx) => (
//           <div
//             key={`message-${idx}`}
//             className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
//           >
//             <div
//               className={`px-3 sm:px-4 py-2 sm:py-3 rounded-lg max-w-[85%] sm:max-w-[75%] md:max-w-[65%] lg:max-w-[55%] text-sm sm:text-base break-words ${
//                 msg.sender === 'user'
//                   ? 'bg-[#F8D7DA] text-black rounded-br-none'
//                   : 'bg-[#C8E6C9] text-gray-900 rounded-bl-none'
//               }`}
//               style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}
//             >
//               {msg.text}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Bottom Search Style Input */}
//       <section className="p-2 sm:p-4 bg-[#fdfcdc]">
//         {/* GIF that shows when user is typing */}
//         {input && (
//           <div className="flex mb-[-10px] sm:mb-[-15px] md:mb-[-25px]">
//             <img
//               src="/animations/LurkingCat.gif"
//               alt="Typing..."
//               className="w-24 h-16 sm:w-30 sm:h-20 md:h-32 md:w-40 object-contain rounded-lg"
//             />
//           </div>
//         )}
//         <div className="flex items-center w-full bg-[#ffdaba] border-4 border-[#0081A7] rounded-full overflow-hidden pl-2 sm:pl-3 pr-1 sm:pr-2 py-1 sm:py-2 relative">
//           {/* Typewriter Placeholder */}
//           {!input && (
//             <div className="absolute left-3 sm:left-4 md:left-6 text-xs sm:text-sm md:text-base text-gray-500 pointer-events-none z-10">
//               <Typewriter
//                 options={{
//                   strings: prompts,
//                   autoStart: true,
//                   loop: true,
//                   delay: 60,
//                   deleteSpeed: 30,
//                   pauseFor: 1800,
//                 }}
//               />
//             </div>
//           )}
//           {/* Input */}
//           <input
//             type="text"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSend()}
//             placeholder="Type here..."
//             className="flex-grow bg-transparent outline-none text-gray-700 placeholder-transparent px-1 sm:px-2 py-1 sm:py-2 z-20"
//             style={{ fontSize: '16px' }}
//           />
//           {/* Mic Button */}
//           <button
//             type="button"
//             className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center mx-1 sm:mx-2"
//           >
//             <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-[#0081A7]" />
//           </button>
//           {/* Desktop Search Button */}
//           <button
//             type="button"
//             onClick={handleSend}
//             disabled={isAiResponding}
//             className="hidden md:block bg-[#0081A7] text-white text-xs sm:text-sm px-4 sm:px-6 h-8 sm:h-10 rounded-full hover:bg-[#006b8c] transition-all disabled:opacity-50"
//           >
//             Send
//           </button>
//           {/* Mobile Icon Button */}
//           <button
//   type="button"
//   onClick={handleSend}
//   disabled={isAiResponding}
//   className="md:hidden bg-[#0081A7] text-white w-8 h-8 sm:w-10 sm:h-10 rounded-full flex justify-center items-center hover:bg-[#006b8c] transition-all disabled:opacity-50"
// >
//   <SendHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
// </button>
//         </div>
//       </section>
//     </div>
//   );
// }
"use client";
import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Mic, SendHorizontal } from "lucide-react";
import Typewriter from "typewriter-effect";

export default function Chatting() {
  const chatContainerRef = useRef(null);
  const [searchParams] = useSearchParams();
  const autoStartQuery = searchParams.get("message");

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm EMBER, your AI therapist assistant.\n\nHow can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasStarted, setHasStarted] = useState(false);

  const API_CONFIG = {
    apiKey: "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",
    model: "deepseek/deepseek-chat",
    siteUrl: "https://ember-chat.app",
    siteName: "EMBER Chat App",
  };

  const prompts = ["Talk to your assistant...", "How can I help you?", "Ask anything..."];
4
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  useEffect(() => {
  if (autoStartQuery && !hasStarted) {
    setInput(autoStartQuery);
    setHasStarted(true);
    handleSubmit({ preventDefault: () => {} }); // simulate submit
  }
}, [autoStartQuery, hasStarted]);


  const sendMessage = async (messageText) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);

    const assistantMessageId = Date.now().toString() + "_assistant";
    const assistantMessage = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
    };
    setMessages((prev) => [...prev, assistantMessage]);

    try {
      const apiMessages = [
  ...messages.filter((msg) => msg.role !== "user" || msg.id !== userMessage.id),
  userMessage,
].filter((msg) => msg.id !== "welcome");

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_CONFIG.apiKey}`,
          "HTTP-Referer": API_CONFIG.siteUrl,
          "X-Title": API_CONFIG.siteName,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: API_CONFIG.model,
          messages: [
            {
              role: "system",
              content: `You are EMBER, a helpful and empathetic AI therapist assistant. 
              
**Formatting Guidelines:**
- Use Markdown for formatting (**bold**, *italics*, etc.)
- Separate paragraphs with double line breaks
- Use headings (## Heading) for major sections
- Use bullet points for lists
- Highlight important terms in bold
- Keep responses clear and well-structured
- Use emojis sparingly for warmth

**Response Style:**
1. Start with a clear introduction if needed
2. Break complex ideas into paragraphs
3. Use numbered lists for steps
4. Use bullet points for features/benefits
5. End with a question or next steps`,
            },
            ...apiMessages.map((msg) => ({
              role: msg.role,
              content: msg.content,
            })),
          ],
          stream: true,
          temperature: 0.7,
          max_tokens: 800,
          top_p: 0.9,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`
        );
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content || "";

              if (content) {
                fullContent += content;
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, content: formatResponse(fullContent) }
                      : msg
                  )
                );
              }
            // eslint-disable-next-line no-unused-vars
            } catch (_) {
              continue;
            }
          }
        }
      }

      const firstUserInput = messageText.trim().split(" ").slice(0, 6).join(" ");
      const newTitle = firstUserInput.charAt(0).toUpperCase() + firstUserInput.slice(1);
      const chatEntry = {
        title: newTitle || "Untitled Chat",
        timestamp: Date.now(),
      };
      const existing = JSON.parse(localStorage.getItem("chatHistory") || "[]");
      const updatedHistory = [
        chatEntry,
        ...existing.filter((c) => c.title !== chatEntry.title),
      ];
      localStorage.setItem("chatHistory", JSON.stringify(updatedHistory));
    } catch (error) {
      console.error("❌ OpenRouter API Error:", error);
      setError(error.message);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content: `**Sorry, I encountered an error:**\n\n${error.message}\n\nPlease try again.`,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const formatResponse = (text) => {
    if (!text) return "";
    let formatted = text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/^#\s+(.*$)/gm, "<h1>$1</h1>")
      .replace(/^##\s+(.*$)/gm, "<h2>$1</h2>")
      .replace(/^###\s+(.*$)/gm, "<h3>$1</h3>")
      .replace(/^\*\s+(.*$)/gm, "• $1")
      .replace(/^-\s+(.*$)/gm, "• $1")
      .replace(/(\d+)\.\s+(.*$)/gm, "$1. $2")
      .replace(/\n\n+/g, "</p><p>")
      .replace(/\n/g, "<br>")
      .replace(/<p><\/p>/g, "");

    return `<div class="ai-response">${formatted}</div>`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const createMarkup = (html) => {
    return { __html: html };
  };


  return (
    <div className="flex flex-col h-full border-y-4 border-[#0081A7]">
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto px-2 sm:px-4 py-4 sm:py-6 bg-[#fdfcdc] flex flex-col-reverse gap-3 sm:gap-4"
      >
        {isLoading && (
          <div className="flex justify-start">
            <div className="px-1 py-1 rounded-lg max-w-[85%] sm:max-w-[75%] md:max-w-[65%] lg:max-w-[55%] text-gray-900 rounded-bl-none">
              <div className=" p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <img src="animations/Cattyping.gif" alt="Loading..." className="h-30 w-auto" />
                </div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="flex justify-center">
            <div className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm max-w-md">
              <p className="font-bold">❌ Error:</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {messages &&
          messages.length > 0 &&
          [...messages].reverse().map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`px-3 sm:px-4 py-2 sm:py-3 rounded-lg max-w-[85%] sm:max-w-[75%] md:max-w-[65%] lg:max-w-[55%] text-sm sm:text-base break-words ${message.role === "user"
                    ? "bg-[#F8D7DA] text-black rounded-br-none"
                    : "bg-[#C8E6C9] text-gray-900 rounded-bl-none"
                  }`}
              >
                <div
                  className="ai-response whitespace-pre-wrap leading-relaxed"
                  dangerouslySetInnerHTML={createMarkup(message.content)}
                />
              </div>
            </div>
          ))}
      </div>

      <section className="p-2 sm:p-4 bg-[#fdfcdc]">
        {input && (
          <div className="flex mb-[-10px] sm:mb-[-15px] md:mb-[-25px]">
            <img src="animations/LurkingCat.gif" alt="Typing..." className="w-24 h-16 sm:w-30 sm:h-20 md:h-32 md:w-40 object-contain rounded-lg" />
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="flex items-center w-full bg-[#ffdaba] border-4 border-[#0081A7] rounded-full overflow-hidden pl-2 sm:pl-3 pr-1 sm:pr-2 py-1 sm:py-2 relative">
            {!input && (
              <div className="absolute left-3 sm:left-4 md:left-6 text-xs sm:text-sm md:text-base text-gray-500 pointer-events-none z-10">
                <Typewriter
                  options={{
                    strings: prompts,
                    autoStart: true,
                    loop: true,
                    delay: 60,
                    deleteSpeed: 30,
                    pauseFor: 1800,
                  }}
                />
              </div>
            )}

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type here..."
              disabled={isLoading}
              className="flex-grow bg-transparent outline-none text-gray-700 placeholder-transparent px-1 sm:px-2 py-1 sm:py-2 z-20 disabled:opacity-50"
            />

            <button
              type="button"
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center mx-1 sm:mx-2"
            >
              <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-[#0081A7]" />
            </button>

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="hidden md:block bg-[#0081A7] text-white text-xs sm:text-sm px-4 sm:px-6 h-8 sm:h-10 rounded-full hover:bg-[#006b8c] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "EMBER is thinking..." : "Send"}
            </button>

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="md:hidden bg-[#0081A7] text-white w-8 h-8 sm:w-10 sm:h-10 rounded-full flex justify-center items-center hover:bg-[#006b8c] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <SendHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
