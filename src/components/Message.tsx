import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';

interface MessageProps {
  role: 'user' | 'assistant' | 'system';
  content: string;
  images?: string[];
  isThinking?: boolean;
}

const Message: React.FC<MessageProps> = ({ role, content, images, isThinking }) => {
  const isAssistant = role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex',
        width: '100%',
        gap: '1.2rem',
        padding: '1.2rem',
        borderRadius: '20px',
        background: isAssistant ? 'transparent' : 'rgba(255, 255, 255, 0.04)',
        border: isAssistant ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
        transition: 'all 0.2s ease',
      }}
    >
      <div style={{
        width: '42px',
        height: '42px',
        borderRadius: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        background: isAssistant ? 'rgba(188, 19, 254, 0.15)' : 'rgba(0, 242, 255, 0.15)',
        color: isAssistant ? 'var(--neon-purple)' : 'var(--neon-blue)',
        border: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        {isAssistant ? <Bot size={20} /> : <User size={20} />}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxWidth: '85%' }}>
        <span style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05rem', color: 'var(--text-secondary)' }}>
          {isAssistant ? 'Nova AI' : 'Ви'}
        </span>
        
        {isThinking ? (
          <motion.span 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '0.95rem' }}
          >
            Думаю...
          </motion.span>
        ) : (
          <div style={{ color: '#f3f4f6', lineHeight: '1.6', fontSize: '1rem', whiteSpace: 'pre-wrap' }}>
            {content}
          </div>
        )}

        {images && images.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginTop: '0.5rem' }}>
            {images.map((img, idx) => (
              <img 
                key={idx} 
                src={img} 
                alt="Uploaded" 
                style={{ 
                  maxWidth: '240px', 
                  maxHeight: '240px',
                  objectFit: 'cover',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
                }}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Message;
