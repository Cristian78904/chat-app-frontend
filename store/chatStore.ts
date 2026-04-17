
import { create } from 'zustand';
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot,
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuthStore } from './authStore';

interface Message {
  id: string;
  text: string;
  userId: string;
  userEmail: string;
  createdAt: Timestamp;
  isSystem?: boolean;
}

interface ChatState {
  messages: Message[];
  loading: boolean;
  sendMessage: (text: string) => Promise<void>;
  sendToChatGPT: (text: string) => Promise<void>;  // ← AGREGAR ESTA LÍNEA
  loadMessages: () => () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  loading: true,

  sendMessage: async (text: string) => {
    const user = useAuthStore.getState().user;
    if (!user || !text.trim()) return;

    try {
      await addDoc(collection(db, 'messages'), {
        text: text.trim(),
        userId: user.uid,
        userEmail: user.email,
        createdAt: Timestamp.now(),
        isSystem: false
      });
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
    }
  },

  // ⭐ AGREGAR ESTA FUNCIÓN COMPLETA ⭐
  sendToChatGPT: async (userMessage: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      // Obtener el token de Firebase
      const token = await user.getIdToken();
      
      console.log('📤 Llamando al backend...');
      
      // Llamar al backend
      const response = await fetch('http://localhost:3001/chat/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ message: userMessage }),
      });
      
      const data = await response.json();
      console.log('📥 Respuesta del backend:', data);
      
      if (data.success) {
        // Guardar la respuesta de ChatGPT en Firestore
        await addDoc(collection(db, 'messages'), {
          text: data.message,
          userId: 'system',
          userEmail: 'ChatGPT',
          createdAt: Timestamp.now(),
          isSystem: true
        });
      }
    } catch (error) {
      console.error('❌ Error al llamar al backend:', error);
    }
  },

  loadMessages: () => {
    set({ loading: true });
    
    const q = query(collection(db, 'messages'), orderBy('createdAt', 'asc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messages: Message[] = [];
      snapshot.forEach((doc) => {
        messages.push({ id: doc.id, ...doc.data() } as Message);
      });
      set({ messages, loading: false });
    }, (error) => {
      console.error('Error al cargar mensajes:', error);
      set({ loading: false });
    });

    return unsubscribe;
  }
}));