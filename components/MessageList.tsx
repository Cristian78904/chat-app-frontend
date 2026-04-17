// components/MessageList.tsx
'use client';

import { useEffect, useRef } from 'react';
import { useChatStore } from '@/store/chatStore';
import { useAuthStore } from '@/store/authStore';

export default function MessageList() {
  const { messages, loadMessages, loading } = useChatStore();
  const { user } = useAuthStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = loadMessages();
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-gray-500">Cargando mensajes...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.length === 0 && (
        <div className="text-center text-gray-500 mt-10">
          No hay mensajes. ¡Escribe el primero!
        </div>
      )}
      
      {messages.map((msg) => {
        const isOwn = msg.userId === user?.uid;
        const isSystem = msg.isSystem;
        
        if (isSystem) {
          return (
            <div key={msg.id} className="flex justify-center">
              <div className="bg-gray-200 text-gray-600 rounded-full px-4 py-1 text-sm">
                🤖 {msg.text}
              </div>
            </div>
          );
        }
        
        return (
          <div
            key={msg.id}
            className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] rounded-lg px-4 py-2 ${
                isOwn
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              <div className="text-xs opacity-75 mb-1">
                {msg.userEmail}
              </div>
              <div>{msg.text}</div>
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}