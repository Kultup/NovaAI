import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Chat from './components/Chat';
import RequestsView from './components/views/RequestsView';
import UsersView from './components/views/UsersView';
import LogsView from './components/views/LogsView';
import SettingsView from './components/views/SettingsView';

import { sendMessageToOllama, checkOllamaStatus } from './api';
import type { Message as ApiMessage } from './api';
import { useEffect } from 'react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState<ApiMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleStatus = async () => {
      const status = await checkOllamaStatus();
      setIsOnline(status);
    };
    handleStatus();
    const interval = setInterval(handleStatus, 15000); // Check every 15s
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async (content: string, images?: string[]) => {
    const userMessage: ApiMessage = { role: 'user', content, images };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);
    setIsThinking(true);
    setError(null);

    try {
      const response = await sendMessageToOllama(newMessages);
      const assistantMessage: ApiMessage = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      setError(err.message || 'Не вдалося зв’язатися з сервером AI');
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="app-container">
      {/* Background Decorative Glows */}
      <div className="bg-glow-1" />
      <div className="bg-glow-2" />
      
      {/* Sidebar - Ukrainian navigation */}
      <Sidebar activeItem={activeTab} onItemClick={setActiveTab} isOnline={isOnline} />

      {/* Main Content Area */}
      <div className="main-content">
        {/* Top Header */}
        <Header />

        {/* Dynamic Content */}
        <main className="chat-view">
          {activeTab === 'chat' && (
            <Chat 
              messages={messages} 
              isThinking={isThinking} 
              error={error} 
              onSend={handleSendMessage} 
            />
          )}
          {activeTab === 'requests' && <RequestsView messages={messages} />}
          {activeTab === 'users' && <UsersView />}
          {activeTab === 'logs' && <LogsView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
};

export default App;
