import React from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Zap, Activity } from 'lucide-react';

const UsersView: React.FC = () => {
  const users = [
    { id: 1, name: 'Адміністратор', role: 'Власник', status: 'Активний', email: 'admin@nova.local', load: '12%' },
    { id: 2, name: 'Вузол Омега', role: 'Обчислювач', status: 'Активний', email: 'omega-node@192.168.0.102', load: '85%' },
    { id: 3, name: 'Вузол Альфа', role: 'Обчислювач', status: 'Активний', email: 'alpha-node@192.168.0.103', load: '24%' },
    { id: 4, name: 'Вузол Бета', role: 'Обчислювач', status: 'Оффлайн', email: 'beta-node@192.168.0.104', load: '0%' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Системні вузли та Користувачі</h2>
        <button className="nav-item active" style={{ padding: '0.6rem 1.2rem', fontSize: '0.8rem' }}>
          Додати вузол +
        </button>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {users.map((user) => (
          <div key={user.id} className="glass-panel" style={{ 
            padding: '1.5rem', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1.2rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {user.status === 'Активний' && (
              <div style={{ 
                position: 'absolute', 
                top: 0, 
                right: 0, 
                width: '4px', 
                height: '100%', 
                background: 'var(--neon-blue)',
                boxShadow: '0 0 10px var(--neon-blue)'
              }} />
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '16px', 
                background: 'rgba(255,255,255,0.05)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                border: '1px solid var(--border-glass)'
              }}>
                <Users size={20} color="var(--neon-blue)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{user.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user.email}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1, padding: '0.8rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>Роль</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Shield size={12} color="var(--neon-purple)" />
                  {user.role}
                </div>
              </div>
              <div style={{ flex: 1, padding: '0.8rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>Навантаження</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Zap size={12} color="var(--neon-blue)" />
                  {user.load}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: user.status === 'Активний' ? '#10b981' : '#ef4444' }}>
                <Activity size={12} />
                {user.status}
              </div>
              <button style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', padding: '0.3rem 0.6rem' }} className="nav-item">
                Логи
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default UsersView;
