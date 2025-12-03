import React, { useEffect, useRef, useState } from 'react';
import './App.css';

type Message = { id: number; text: string };

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('chatMessages');
    if (stored) {
      try {
        setMessages(JSON.parse(stored) as Message[]);
      } catch {
        setMessages([]);
      }
    }
  }, []);

  useEffect(() => {
    document.title = 'TorbingChat';
  }, []);

  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  }, [messages]);

  const handleSend = (): void => {
    const text = input.trim();
    if (!text) return;
    const newMessage: Message = { id: Date.now(), text };
    setMessages(prev => [...prev, newMessage]);
    setInput('');
    const el = listRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      <div className="header">
        <img src="/techchat-logo.svg" alt="TorbingChat logo" className="logo" />
        <h1 className="title">TorbingChat</h1>
      </div>
      <div className="messages" ref={listRef}>
        {messages.map(m => (
          <div key={m.id} className="message">{m.text}</div>
        ))}
        {messages.length === 0 && (
          <div className="empty">No messages yet</div>
        )}
      </div>
      <div className="input-row">
        <input
          className="input"
          placeholder="Type a message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="send" onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
