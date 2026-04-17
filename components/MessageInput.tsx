
'use client';

import { useState } from 'react';
import { useChatStore } from '@/store/chatStore';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const { sendMessage, sendToChatGPT } = useChatStore();

  console.log("MessageInput component renderizado"); // ← Log del componente

  const handleSubmit = async (e: React.FormEvent) => {
    console.log("🚀 handleSubmit ejecutado"); // ← Log principal
    e.preventDefault();
    
    console.log("Mensaje actual:", message);
    console.log("Sending estado:", sending);
    
    if (!message.trim() || sending) {
      console.log("❌ Mensaje vacío o enviando, cancelando");
      return;
    }

    console.log("✅ Enviando mensaje:", message);
    setSending(true);
    
    await sendMessage(message);
    await sendToChatGPT(message);
    
    setMessage('');
    setSending(false);
    console.log("✅ Mensaje enviado completo");
  };

  return (
    <form onSubmit={handleSubmit} className="border-t bg-white p-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => {
            console.log("Input cambiado:", e.target.value);
            setMessage(e.target.value);
          }}
          placeholder="Escribe un mensaje..."
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={sending}
        />
        <button
          type="submit"
          disabled={!message.trim() || sending}
          className="rounded-lg bg-blue-500 px-6 py-2 text-white font-semibold hover:bg-blue-600 transition disabled:opacity-50"
        >
          {sending ? '...' : 'Enviar'}
        </button>
      </div>
    </form>
  );
}