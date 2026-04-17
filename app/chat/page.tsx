// app/chat/page.tsx
'use client';

import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import MessageList from '@/components/MessageList';
import MessageInput from '@/components/MessageInput';

export default function ChatPage() {
  const { user, loading } = useAuthStore();
  const router = useRouter();
  useEffect(() => {
  const mostrarToken = async () => {
    if (user) {
      const token = await user.getIdToken();
      console.log("🔑 TOKEN:", token);
    }
  };
  mostrarToken();
}, [user]);
  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Cargando...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
        <h1 className="text-xl font-bold">💬 Chat App</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm">{user.email}</span>
          <button
            onClick={() => useAuthStore.getState().logout()}
            className="text-sm bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Lista de mensajes */}
      <MessageList />

      {/* Input para enviar mensajes */}
      <MessageInput />
    </div>
  );
}
