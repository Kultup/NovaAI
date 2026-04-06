import React, { useState, useRef, useEffect } from 'react';
import { Send, Image as ImageIcon, Mic, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InputProps {
  onSend: (text: string, images?: string[]) => void;
  disabled?: boolean;
}

const Input: React.FC<InputProps> = ({ onSend, disabled }) => {
  const [text, setText] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (text.trim() || images.length > 0) {
      onSend(text, images);
      setText('');
      setImages([]);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [text]);

  return (
    <div className="glass-panel" style={{ 
      padding: '1.2rem', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '1rem',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      <AnimatePresence>
        {images.length > 0 && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ 
              display: 'flex', 
              gap: '0.8rem', 
              overflowX: 'auto', 
              paddingBottom: '0.8rem' 
            }}
          >
            {images.map((img, idx) => (
              <div key={idx} style={{ position: 'relative', flexShrink: 0 }}>
                <img 
                  src={img} 
                  style={{ 
                    width: '64px', 
                    height: '64px',
                    objectFit: 'cover', 
                    borderRadius: '12px', 
                    border: '2px solid var(--neon-blue)' 
                  }} 
                />
                <button 
                  onClick={() => removeImage(idx)}
                  style={{ 
                    position: 'absolute', 
                    top: '-8px', 
                    right: '-8px', 
                    background: '#ef4444', 
                    color: 'white', 
                    borderRadius: '100%', 
                    padding: '0.2rem',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
                  }}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="btn-icon"
          title="Завантажити зображення"
        >
          <ImageIcon size={20} />
          <input 
            type="file" 
            ref={fileInputRef} 
            style={{ display: 'none' }}
            accept="image/*" 
            multiple 
            onChange={handleImageUpload} 
          />
        </button>

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Запитайте будь-що..."
          rows={1}
          style={{ 
            flex: 1, 
            background: 'transparent', 
            border: 'none', 
            color: 'white', 
            fontSize: '1rem', 
            padding: '0.8rem 0',
            resize: 'none',
            outline: 'none'
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />

        <button 
          className="btn-icon"
          title="Голосове введення"
          style={{ position: 'relative' }}
        >
          <Mic size={20} />
          <div style={{ 
            position: 'absolute', 
            width: '100%', 
            height: '100%', 
            borderRadius: '12px', 
            boxShadow: '0 0 15px var(--neon-glow-blue)',
            opacity: 0.1,
            zIndex: -1
          }} />
        </button>

        <button
          onClick={handleSend}
          disabled={disabled || (!text.trim() && images.length === 0)}
          style={{ 
            width: '42px', 
            height: '42px', 
            borderRadius: '12px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            background: (disabled || (!text.trim() && images.length === 0)) ? 'rgba(255,255,255,0.05)' : 'var(--neon-blue)',
            color: (disabled || (!text.trim() && images.length === 0)) ? 'rgba(255,255,255,0.2)' : 'black',
            fontWeight: 800,
            cursor: (disabled || (!text.trim() && images.length === 0)) ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: (disabled || (!text.trim() && images.length === 0)) ? 'none' : '0 0 15px var(--neon-glow-blue)'
          }}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default Input;
