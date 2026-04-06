import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Globe, Shield, Cpu, Save, RefreshCw } from 'lucide-react';

const SettingsView: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2.5rem', maxWidth: '800px' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <Settings size={24} color="var(--neon-purple)" />
          Налаштування Системи
        </h2>
        <button className="nav-item active" style={{ 
          background: 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))',
          padding: '0.6rem 1.5rem',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          fontWeight: 700
        }}>
          <Save size={16} />
          Зберегти зміни
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* API Settings */}
        <section className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--neon-blue)' }}>
            <Globe size={18} />
            <span style={{ fontWeight: 600 }}>Мережа та API</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Адреса сервера Ollama</label>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <input
                type="text"
                defaultValue={import.meta.env.VITE_OLLAMA_URL}
                style={{ flex: 1, padding: '0.8rem 1.2rem', background: 'rgba(255,255,255,0.03)' }}
              />
              <button className="btn-icon" title="Перевірити з'єднання">
                <RefreshCw size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Model Settings */}
        <section className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--neon-purple)' }}>
            <Cpu size={18} />
            <span style={{ fontWeight: 600 }}>Моделі та Обробка</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Основна модель (Текст)</label>
              <select style={{ 
                padding: '0.8rem', 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid var(--border-glass)', 
                color: 'white', 
                borderRadius: '12px' 
              }}>
                <option>phi3:3.8b</option>
                <option>llama3:8b</option>
                <option>mistral:latest</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Модель аналізу зору</label>
              <select style={{ 
                padding: '0.8rem', 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid var(--border-glass)', 
                color: 'white', 
                borderRadius: '12px' 
              }}>
                <option>llava-phi3:latest</option>
                <option>llava:7b</option>
              </select>
            </div>
          </div>
        </section>

        {/* Security Settings */}
        <section className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#10b981' }}>
            <Shield size={18} />
            <span style={{ fontWeight: 600 }}>Безпека та Доступ</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Режим розробника</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Доступ до розширених налаштувань API та логів</div>
            </div>
            <input type="checkbox" style={{ width: '20px', height: '20px', accentColor: 'var(--neon-blue)' }} />
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default SettingsView;
