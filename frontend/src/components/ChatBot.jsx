import { useState } from "react";
import { FaRobot, FaTimes } from "react-icons/fa";
import "./ChatBot.css";

const botReplies = (msg) => {
  const text = msg.toLowerCase();

  if (text.includes("goa"))
    return "🌴 Goa packages start from ₹18,000. Would you like to explore them?";
  if (text.includes("kerala"))
    return "🌿 Kerala backwaters are perfect for relaxation. Want details?";
  if (text.includes("honeymoon"))
    return "💑 Honeymoon favorites: Goa, Kerala, Maldives.";
  if (text.includes("payment"))
    return "💳 We support Card, UPI, and Net Banking payments.";
  if (text.includes("booking"))
    return "📋 You can book packages directly from the Explore page.";
  if (text.includes("contact"))
    return "📞 You can reach us via the Contact page anytime.";

  return "🤖 I can help you with destinations, bookings, and payments.";
};

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm EliteBot 🤖 How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    const botMsg = { from: "bot", text: botReplies(input) };

    setMessages([...messages, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <div className="chatbot-icon" onClick={() => setOpen(true)}>
        <FaRobot />
      </div>

      {/* Chat Window */}
      {open && (
        <div className="chatbot-box">
          <div className="chatbot-header">
            <span>EliteBot</span>
            <FaTimes onClick={() => setOpen(false)} />
          </div>

          <div className="chatbot-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;
