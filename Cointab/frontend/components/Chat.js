// Simplified Chat UI component
import { useState, useEffect } from 'react';

export default function Chat() {
  const [message, setMessage] = useState('');
  const [chatLog, setChatLog] = useState([]);
  const [chatId, setChatId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;
    setLoading(true);
    const userMsg = { role: 'user', content: message };
    const res = await fetch(`/api/chat/${chatId}/message`, {
      method: 'POST',
      body: JSON.stringify({ content: message }),
      headers: { 'Content-Type': 'application/json' }
    });

    const reader = res.body.getReader();
    let botMsg = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      botMsg += new TextDecoder().decode(value);
      setChatLog(prev => [...prev.slice(0, -1), { role: 'assistant', content: botMsg }]);
    }

    setChatLog(prev => [...prev, userMsg, { role: 'assistant', content: '' }]);
    setMessage('');
    setLoading(false);
  };

  return (
    <div className="flex h-screen">
      <div className="w-1/4 bg-gray-100 p-4">
        <button onClick={() => setChatLog([])} className="mb-4">New Chat</button>
      </div>
      <div className="flex-1 p-4 flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-2">
          {chatLog.map((msg, i) => (
            <div key={i} className={msg.role === 'user' ? 'text-right' : 'text-left'}>
              <p className="bg-gray-200 inline-block px-3 py-2 rounded">{msg.content}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex">
          <input
            type="text"
            value={message}
            onChange={e => setMessage(e.target.value)}
            className="border p-2 flex-1"
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 ml-2">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
