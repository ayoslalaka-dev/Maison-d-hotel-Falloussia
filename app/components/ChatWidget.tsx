"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  } as any) as any;

  return (
    <div className="chat-widget">
      {/* Toggle Button */}
      <div className="chat-toggle-wrapper">
        <span className="chat-tooltip">Besoin d'aide ?</span>
        <button
          className="chat-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Chat"
        >
          {isOpen ? "✕" : "💬"}
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>Assistant Riad Felloussia</h3>
          </div>
          <div className="chat-messages">
            {messages.length === 0 && (
              <p className="empty-chat">Bonjour ! Comment puis-je vous aider aujourd'hui ?</p>
            )}
            {messages.map((m: any) => (
              <div key={m.id} className={`message ${m.role}`}>
                <span className="message-text">{m.content}</span>
              </div>
            ))}
            {isLoading && <div className="loading-dots">...</div>}
          </div>
          <form onSubmit={handleSubmit} className="chat-input-form">
            <input
              value={input}
              onChange={handleInputChange}
              placeholder="Posez votre question..."
              className="chat-input"
            />
            <button type="submit" className="chat-send" disabled={isLoading}>
              ➤
            </button>
          </form>
        </div>
      )}

      <style jsx>{`
        .chat-widget {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 1000;
        }

        .chat-toggle-wrapper {
            position: relative;
            display: flex;
            align-items: center;
            flex-direction: column;
        }

        .chat-toggle {
          width: 3.5rem;
          height: 3.5rem;
          border-radius: 50%;
          background: var(--color-primary);
          color: white;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .chat-toggle:hover {
          transform: scale(1.1);
          background: var(--color-primary-dark);
        }

        .chat-tooltip {
            position: absolute;
            bottom: 100%;
            right: 0;
            margin-bottom: 0.75rem;
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 0.25rem 0.75rem;
            border-radius: 4px;
            font-size: 0.85rem;
            white-space: nowrap;
            pointer-events: none;
            opacity: 0;
            transform: translateY(10px);
            animation: fadeInTooltip 0.5s ease 2s forwards;
        }

        .chat-tooltip::after {
            content: '';
            position: absolute;
            top: 100%;
            right: 1.25rem;
            border: 6px solid transparent;
            border-top-color: rgba(0,0,0,0.8);
        }

        @keyframes fadeInTooltip {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .chat-window {
          position: absolute;
          bottom: 4.5rem;
          right: 0;
          width: 350px;
          height: 500px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #eee;
        }

        .chat-header {
          padding: 1rem;
          background: var(--color-dark);
          color: white;
          text-align: center;
        }

        .chat-header h3 {
          margin: 0;
          font-size: 1rem;
          color: white;
        }

        .chat-messages {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .empty-chat {
          color: var(--color-gray);
          font-style: italic;
          text-align: center;
          margin-top: 2rem;
        }

        .message {
          max-width: 80%;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
          line-height: 1.4;
        }

        .message.user {
          align-self: flex-end;
          background: var(--color-primary);
          color: white;
          border-bottom-right-radius: 2px;
        }

        .message.assistant {
          align-self: flex-start;
          background: #f0f0f0;
          color: var(--color-dark);
          border-bottom-left-radius: 2px;
        }

        .chat-input-form {
          padding: 1rem;
          border-top: 1px solid #eee;
          display: flex;
          gap: 0.5rem;
        }

        .chat-input {
          flex: 1;
          padding: 0.6rem 1rem;
          border: 1px solid #ddd;
          border-radius: 20px;
          outline: none;
        }

        .chat-send {
          background: var(--color-primary);
          color: white;
          border: none;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          cursor: pointer;
        }

        .loading-dots {
          color: var(--color-gray);
          font-size: 1.5rem;
          padding-left: 1rem;
        }
      `}</style>
    </div>
  );
}
