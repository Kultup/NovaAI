import React, { useRef, useEffect } from 'react';
import Message from './Message';
import Input from './Input';
import type { Message as ApiMessage } from '../api';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Sparkles } from 'lucide-react';

interface ChatProps {
  messages: ApiMessage[];
  isThinking: boolean;
  error: string | null;
  onSend: (content: string, images?: string[]) => void;
}

const Chat: React.FC<ChatProps> = ({ messages, isThinking, error, onSend }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  return (
    <div className="chat-view">
      <div 
        ref={scrollRef}
        className="messages-container"
      >
        {messages.length === 0 && !isThinking && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              textAlign: 'center', 
              gap: '1.5rem', 
              opacity: 0.5,
              padding: '0 4rem'
            }}
          >
            <div style={{ 
              padding: '1.5rem', 
              background: 'rgba(0, 242, 255, 0.05)', 
              borderRadius: '24px', 
              border: '1px solid rgba(0, 242, 255, 0.1)' 
            }}>
              <Sparkles size={48} color="var(--neon-blue)" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'white' }}>Вітаємо у Nova AI</h2>
              <p style={{ maxWidth: '400px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Ваш персональний помічник готовий до роботи. Відправляйте текстові повідомлення або зображення для аналізу.
              </p>
            </div>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '0.8rem', 
              width: '100%', 
              maxWidth: '480px', 
              marginTop: '1.5rem' 
            }}>
              {['Проаналізуй код', 'Опиши зображення', 'Напиши лист', 'Поясни концепт'].map((hint) => (
                <button 
                  key={hint}
                  onClick={() => onSend(hint)}
                  style={{ 
                    padding: '1rem', 
                    fontSize: '0.8rem', 
                    background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid var(--border-glass)', 
                    borderRadius: '16px', 
                    color: 'var(--text-secondary)',
                    fontWeight: 500,
                    cursor: 'pointer'
                  }}
                >
                  {hint}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {messages.filter(msg => msg.role !== 'system').map((msg, idx) => (
          <Message 
            key={idx}
            role={msg.role}
            content={msg.content}
            images={msg.images}
          />
        ))}

        {isThinking && (
          <Message 
            role="assistant"
            content=""
            isThinking={true}
          />
        )}

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ 
                padding: '1.2rem', 
                background: 'rgba(239, 68, 68, 0.1)', 
                border: '1px solid rgba(239, 68, 68, 0.2)', 
                borderRadius: '16px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                color: '#ef4444', 
                fontSize: '0.85rem' 
              }}
            >
              <AlertCircle size={18} />
              <span>{error}</span>
              <button 
                onClick={() => onSend(messages[messages.length-1].content, messages[messages.length-1].images)}
                style={{ marginLeft: 'auto', textDecoration: 'underline', fontWeight: 700, color: '#ef4444' }}
              >
                Спробувати ще раз
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="input-container">
        <Input onSend={onSend} disabled={isThinking} />
      </div>
    </div>
  );
};

export default Chat;
