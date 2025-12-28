// src/components/ChatWindow.js
import React, { useState } from "react";

export default function ChatWindow({ request }) {
  const [messages, setMessages] = useState([{ from: 'helper', text: 'Hi — I will assist you.' }]);
  const [text, setText] = useState("");
  const send = (e) => { e.preventDefault(); if (!text.trim()) return; setMessages([...messages, { from:'user', text }]); setText(''); };

  return (
    <div className="card">
      <h3>Chat about: {request.description}</h3>
      <div className="chat-box">
        {messages.map((m,i) => <div key={i} className={`message ${m.from === 'user' ? 'user' : 'helper'}`}>{m.text}</div>)}
      </div>
      <form onSubmit={send} style={{ display:'flex', gap:10 }}>
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Type a message..." style={{flex:1}} />
        <button className="btn-primary" type="submit">Send</button>
      </form>
    </div>
  );
}



