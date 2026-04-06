import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Copy, Trash2, Search } from 'lucide-react';

const LogsView: React.FC = () => {
  const [logs, setLogs] = useState([
    { id: 1, time: '2026-04-06 19:42:01', level: 'INFO', message: 'Ollama server started successfully on 192.168.0.102:11434' },
    { id: 2, time: '2026-04-06 19:42:05', level: 'INFO', message: 'Model loaded: phi3:3.8b' },
    { id: 3, time: '2026-04-06 19:43:12', level: 'DEBUG', message: 'Incoming request to /api/chat with model phi3:3.8b' },
    { id: 4, time: '2026-04-06 19:44:00', level: 'WARN', message: 'High CPU usage detected on node Alpha-01' },
    { id: 5, time: '2026-04-06 19:45:22', level: 'INFO', message: 'Image analysis request to /api/chat with model llava-phi3:latest' },
  ]);

  // Simulate incoming logs
  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        time: new Date().toISOString().replace('T', ' ').split('.')[0],
        level: 'DEBUG',
        message: 'System node heartbeat detected... Node status: OK'
      };
      setLogs(prev => [...prev.slice(-14), newLog]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <Terminal size={24} color="var(--neon-blue)" />
          Системні Логи
        </h2>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button className="btn-icon">
            <Search size={18} />
          </button>
          <button className="btn-icon">
            <Copy size={18} />
          </button>
          <button className="btn-icon" style={{ borderColor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="glass-panel" style={{ 
        flex: 1, 
        background: 'rgba(0,0,0,0.4)', 
        border: '1px solid var(--border-glass)', 
        borderRadius: '16px',
        padding: '1.5rem',
        fontFamily: 'monospace',
        fontSize: '0.85rem',
        overflowY: 'auto'
      }}>
        {logs.map((log) => (
          <div key={log.id} style={{ 
            display: 'flex', 
            gap: '1rem', 
            padding: '0.4rem 0',
            borderBottom: '1px solid rgba(255,255,255,0.02)',
            transition: 'opacity 0.2s'
          }}>
            <span style={{ color: 'var(--text-secondary)' }}>[{log.time}]</span>
            <span style={{ 
              fontWeight: 700, 
              color: log.level === 'WARN' ? '#f59e0b' : log.level === 'INFO' ? 'var(--neon-blue)' : '#a1a1aa',
              width: '45px',
              display: 'inline-block'
            }}>{log.level}</span>
            <span style={{ color: '#e5e7eb' }}>{log.message}</span>
          </div>
        ))}
        <div className="animate-pulse" style={{ marginTop: '0.5rem', color: 'var(--neon-blue)', fontSize: '0.8rem' }}>
          _
        </div>
      </div>
    </motion.div>
  );
};

export default LogsView;
