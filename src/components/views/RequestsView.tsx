import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FileText } from 'lucide-react';
import type { Message as ApiMessage } from '../../api';

interface RequestsViewProps {
  messages: ApiMessage[];
}

const RequestsView: React.FC<RequestsViewProps> = ({ messages }) => {
  // Extract user messages as "Requests"
  const userRequests = messages.filter(msg => msg.role === 'user');
  
  // Stats
  const total = userRequests.length;
  const completed = messages.filter(msg => msg.role === 'assistant').length;
  const errors = 0; // Current simplified error tracking

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Історія запитів</h2>
        <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', gap: '1rem', fontSize: '0.8rem' }}>
          <span style={{ color: 'var(--neon-blue)' }}>● {total} Всього</span>
          <span style={{ color: '#10b981' }}>● {completed} Успішно</span>
          <span style={{ color: '#ef4444' }}>● {errors} Помилок</span>
        </div>
      </div>

      <div className="glass-panel" style={{ overflow: 'hidden', border: '1px solid var(--border-glass)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-glass)' }}>
            <tr>
              <th style={{ padding: '1.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>ID</th>
              <th style={{ padding: '1.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Завдання</th>
              <th style={{ padding: '1.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Статус</th>
              <th style={{ padding: '1.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Модель</th>
              <th style={{ padding: '1.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Час</th>
            </tr>
          </thead>
          <tbody>
            {userRequests.map((req, idx) => {
              const hasImage = req.images && req.images.length > 0;
              const model = hasImage ? 'llava-phi3:latest' : 'phi3:3.8b';
              const taskId = `REQ-${1000 + idx}`;
              
              return (
                <tr key={taskId} style={{ borderBottom: '1px solid var(--border-glass)', transition: 'background 0.2s', cursor: 'default' }}>
                  <td style={{ padding: '1.2rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--neon-blue)' }}>{taskId}</td>
                  <td style={{ padding: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <FileText size={16} color="var(--text-secondary)" />
                    <span style={{ fontSize: '0.9rem' }}>{req.content.substring(0, 40)}{req.content.length > 40 ? '...' : ''}</span>
                  </td>
                  <td style={{ padding: '1.2rem' }}>
                    <div style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: '0.5rem', 
                      padding: '0.3rem 0.8rem', 
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      background: 'rgba(16,185,129,0.1)',
                      color: '#10b981',
                      border: '1px solid currentColor'
                    }}>
                      <CheckCircle2 size={12} />
                      Виконано
                    </div>
                  </td>
                  <td style={{ padding: '1.2rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{model}</td>
                  <td style={{ padding: '1.2rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Щойно</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RequestsView;
