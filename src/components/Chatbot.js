import React, { useState } from "react";
import "./Chatbot.css";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text:
        "Hi! I'm AquaBot, CleanOcean's local rule-based assistant. Ask about implemented features; unimplemented features will be marked as such.",
    },
  ]);
  const [input, setInput] = useState("");

  // Simple, local knowledge base. Keys are lowercase and intentionally unique.
  const responses = {
    hello: "Hello! How can I help with CleanOcean today?",
    "what is cleanocean":
      "CleanOcean is a community-driven initiative to protect marine life and preserve oceans. This version is a frontend-only local demo.",
    "how can i volunteer":
      "Browse events on the Events page; Join Event opens event details. Suggest Event can propose a cleanup. Actual volunteer registration and joining are not implemented in this local-only demo.",
    "how can i suggest an event":
      "Log in and open Suggest Event. Enter a name, location, date, time, description, and at least one image. The suggestion stays only in this session; nothing is uploaded.",
    "how can i share my experience":
      "Log in and open Share Experience to add your name, story, photos, or videos. Entries and media are local to the currently mounted page; nothing is saved or uploaded.",
    "who created cleanocean":
      "The original repository is Mizbanausheen/Volunteering-platform. Its initial commit records Mizba Nausheen. Original project attribution and assets are preserved.",
    "how can i check my contributions":
      "Contribution tracking is not implemented. You can view events, but verified contributions, points, achievements, and volunteer rankings are not collected.",
    "how can i report an event":
      "Report Pollution on the Home page opens Suggest Event so you can suggest a cleanup event. A dedicated pollution-reporting backend is not implemented.",
    "how can i report pollution":
      "Report Pollution on the Home page opens Suggest Event so you can suggest a cleanup event. Pollution reports are not sent to any authority or backend.",
    "how often are events held":
      "There is no verified recurring schedule in this local demo. Check dates listed on the Events page; sample event details are not verified.",
    "are there any rewards for volunteers":
      "Rewards, badges earned, recognition, gifts, points, or verified contributions are not implemented. Badge names shown on Events are definitions only.",
    "how do i stay updated":
      "Check the Events page for listed events. A newsletter, social-media integration, notifications, or verified update channel is not implemented.",
    "can i donate instead of volunteering":
      "Donation is not implemented in this application. No payment, fundraising, or donation claim is made.",
    "how do i become a long-term volunteer":
      "Long-term volunteer programs, verification, contribution tracking, and community discussions are not implemented. You can keep browsing, suggesting, and sharing in this local demo.",
    "can i form a team for cleanup":
      "Create Team is not implemented. You can suggest an event with others, but teams, invitations, rosters, and team coordination are not available.",
    "what are the steps to protect environment":
      "Reduce waste, recycle, conserve water, choose reusable or eco-friendly products, join a real local cleanup when verified, and share accurate awareness. Every small action counts.",
    "how can i help protect the environment":
      "Participate in verified cleanups, suggest events, share honest cleanup stories, reduce single-use plastics, plant trees, and educate others. In this app, event and experience tools are local-only.",
    "how do i educate others about nature conservation":
      "Share an accurate cleanup story, photo, or video on Share Experience, suggest a verified event, or invite friends to review it. There is no separate articles or curriculum feature.",
    "can i create educational content on the app":
      "Creating blogs, educational articles, curricula, or standalone teaching content is not implemented. You can share a cleanup experience with text and media only.",
    "how can i spread awareness through the web app":
      "Share a cleanup experience, suggest an event, and invite others to explore it. This app does not track shared reach, achievements, social posts, or external sharing.",
    "what can i teach others about oceans":
      "Teach verified facts about marine life, pollution effects, plastic-free alternatives, responsible waste disposal, clean beaches and seas, and accurate ways to support real local cleanups.",
    "thank you": "You're welcome. Every verified action counts toward a cleaner ocean.",
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const originalMessage = input.trim();
    const userMessage = originalMessage.toLowerCase();
    const reply =
      responses[userMessage] ||
      "I don't have a verified answer for that. This assistant is a small local knowledge base; unimplemented features are not supported. Explore Home, Events, Suggest Event, or Share Experience.";

    setMessages((prev) => [
      ...prev,
      { from: "user", text: originalMessage },
      { from: "bot", text: reply },
    ]);
    setInput("");
  };

  return (
    <div className="chatbot">
      {/* Floating chat toggle button */}
      {!open && (
        <button type="button" className="chat-toggle" onClick={() => setOpen(true)}>
          Chat
        </button>
      )}

      {/* Expanded chat window */}
      {open && (
        <div className="chat-box large">
          <div className="chat-header">
            <h4>AquaBot</h4>
            <button type="button" className="close-btn" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`message ${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about CleanOcean..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button type="button" onClick={handleSend}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
