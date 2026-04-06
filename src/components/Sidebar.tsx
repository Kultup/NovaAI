import React from 'react';
import { MessageSquare, ListFilter, Users, ScrollText, Settings, Bot } from 'lucide-react';

interface SidebarProps {
  activeItem: string;
  onItemClick: (id: string) => void;
  isOnline: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick, isOnline }) => {
  const menuItems = [
    { id: 'chat', label: 'AI Чат', icon: MessageSquare },
    { id: 'requests', label: 'Запити', icon: ListFilter },
    { id: 'users', label: 'Користувачі', icon: Users },
    { id: 'logs', label: 'Логи', icon: ScrollText },
    { id: 'settings', label: 'Налаштування', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ 
          padding: '0.6rem', 
          background: 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px var(--neon-glow-blue)'
        }}>
          <Bot size={24} color="white" />
        </div>
        <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.5px' }}>Nova AI</span>
      </div>

      {/* Navigation */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <div
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} color={isActive ? 'var(--neon-blue)' : 'currentColor'} />
              <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{item.label}</span>
              {isActive && (
                <div style={{ 
                  position: 'absolute', 
                  right: '1.2rem', 
                  width: '4px', 
                  height: '4px', 
                  borderRadius: '100%', 
                  background: 'var(--neon-blue)',
                  boxShadow: '0 0 8px var(--neon-blue)'
                }} />
              )}
            </div>
          );
        })}
      </nav>

      {/* System Status - Real Connection Indicator */}
      <div className="glass-panel" style={{ marginTop: 'auto', padding: '1.2rem' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 700, marginBottom: '0.6rem', textTransform: 'uppercase' }}>
          Статус системи
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ 
            width: '8px', 
            height: '8px', 
            borderRadius: '100%', 
            background: isOnline ? '#10b981' : '#ef4444',
            boxShadow: isOnline ? '0 0 8px rgba(16,185,129,0.4)' : '0 0 8px rgba(239,68,68,0.4)',
            animation: isOnline ? 'pulse 2s infinite' : 'none'
          }} />
          <span style={{ fontSize: '0.85rem', color: '#e5e7eb' }}>
            Ollama: {isOnline ? 'Онлайн' : 'Оффлайн'}
          </span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
