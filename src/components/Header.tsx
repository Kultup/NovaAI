import React from 'react';
import { Search, Bell, User as UserIcon } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h1 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
          Панель Управління NOVA
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search size={16} color="var(--text-secondary)" style={{ position: 'absolute', left: '0.8rem' }} />
          <input 
            type="text" 
            placeholder="Пошук запитів..." 
            style={{ 
              paddingLeft: '2.4rem', 
              width: '240px', 
              fontSize: '0.8rem',
              borderRadius: '20px'
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid var(--border-glass)', paddingLeft: '1.5rem' }}>
          <button className="btn-icon">
            <Bell size={18} />
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>Адміністратор</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Головний вузол</div>
            </div>
            <div style={{ 
              width: '36px', 
              height: '36px', 
              borderRadius: '100%', 
              background: 'linear-gradient(45deg, #1f1f23, #2a2a2f)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border-glass)'
            }}>
              <UserIcon size={18} color="var(--text-secondary)" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
