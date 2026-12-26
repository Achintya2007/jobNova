import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPaperPlane } from "react-icons/fa";

function AIChat() {
  const navigate = useNavigate();
  const chatEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hi! I'm JobNova AI. Tell me your skills (like React, Python, Data, Java, UI/UX) and I'll suggest matching roles.",
    },
  ]);

  const [input, setInput] = useState("");

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("react") || msg.includes("frontend")) {
      return {
        text: "✅ Frontend & React Developer roles fit you well! Try searching React jobs.",
        query: "React",
      };
    }
    if (msg.includes("python")) {
      return {
        text: "🐍 Python Developer, Backend, or Data Analyst roles are great matches for you.",
        query: "Python",
      };
    }
    if (msg.includes("data")) {
      return {
        text: "📊 Data Analyst & Data Engineer roles are trending right now.",
        query: "Data",
      };
    }
    if (msg.includes("java")) {
      return {
        text: "☕ Java Backend Developer & Software Engineer roles are recommended.",
        query: "Java",
      };
    }
    if (msg.includes("ui") || msg.includes("design")) {
      return {
        text: "🎨 UI/UX Designer & Product Designer openings are open.",
        query: "UI",
      };
    }
    if (msg.includes("ai") || msg.includes("ml")) {
      return {
        text: "🤖 AI/ML Engineer & Data Science roles suit your background.",
        query: "AI",
      };
    }
    if (msg.includes("resume")) {
      return {
        text: "📄 You can build your ATS-friendly resume in our Resume Builder section!",
        link: "/resume",
        linkText: "Open Resume Builder",
      };
    }

    return {
      text: "Tell me your key skills (e.g., React, Python, Java, Data Analyst, UI/UX) or ask about resume help.",
    };
  };

  const sendMessage = (customText) => {
    const text = (customText ?? input).trim();
    if (!text) return;

    const reply = getReply(text);

    setMessages((prev) => [
      ...prev,
      { sender: "user", text },
      { sender: "bot", ...reply },
    ]);

    if (!customText) setInput("");
  };

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <h2 className="text-4xl font-bold text-center mb-10">
        🤖 AI Career Assistant
      </h2>

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border overflow-hidden">
        <div className="h-[380px] overflow-y-auto p-6 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-5 py-3 rounded-2xl max-w-sm text-sm leading-6 ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                <p>{msg.text}</p>
                {msg.query && (
                  <button
                    onClick={() =>
                      navigate(`/jobs?q=${encodeURIComponent(msg.query)}`)
                    }
                    className="mt-2 inline-block text-xs font-semibold text-blue-600 underline cursor-pointer"
                  >
                    View {msg.query} Jobs →
                  </button>
                )}
                {msg.link && (
                  <button
                    onClick={() => navigate(msg.link)}
                    className="mt-2 inline-block text-xs font-semibold text-blue-600 underline cursor-pointer"
                  >
                    {msg.linkText} →
                  </button>
                )}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Quick suggestions */}
        <div className="px-5 py-2 bg-gray-50 border-t flex flex-wrap gap-2">
          {["React Developer", "Python", "Data Analyst", "Resume tips"].map(
            (chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="text-xs bg-white border border-gray-200 hover:border-blue-500 px-3 py-1 rounded-full text-gray-600 cursor-pointer"
              >
                {chip}
              </button>
            )
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex border-t"
        >
          <input
            type="text"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-5 py-4 outline-none"
          />

          <button
            type="submit"
            className="px-6 bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
          >
            <FaPaperPlane />
          </button>
        </form>
      </div>
    </section>
  );
}

export default AIChat;
