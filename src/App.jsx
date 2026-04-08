import React from 'react';
import { useAgent } from './hooks/useAgent';
import { RugPreview } from './components/RugPreview';
import { AssistantChat } from './components/AssistantChat';
import { ChatInput } from './components/ChatInput';
import { SpecSummary } from './components/SpecSummary';
import { Settings } from 'lucide-react';

function App() {
  const { 
    messages, 
    sendMessage, 
    spec, 
    updateSpecDirectly, 
    currentPreviewImage, 
    isGenerating,
    isTyping
  } = useAgent();

  const handleKnotChange = (e) => {
    updateSpecDirectly({ 
      construction: { ...spec.construction, knotDensity: parseInt(e.target.value) } 
    });
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="app-brand" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <span>Weaver & Loom</span>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center', fontSize: '14px', fontFamily: 'var(--font-sans)', fontWeight: 400 }}>
            <span style={{ color: 'var(--text-secondary)' }}>Custom Portal</span>
            <button className="btn-primary">Finalize Design</button>
          </div>
        </div>
      </header>

      {/* Main Split Interface */}
      <main className="app-main">
        
        {/* Left Side: Visualizer */}
        <RugPreview 
          currentImage={currentPreviewImage} 
          isGenerating={isGenerating} 
          spec={spec} 
        />
        
        {/* Right Side: Agentic Sidebar */}
        <section className="layout-right">
          
          <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '16px', fontFamily: 'var(--font-sans)', fontWeight: 500 }}>Design Consultant</h2>
            
            {/* Quick action override to test knot density behavior */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', position: 'relative' }}>
              <Settings size={14} color="var(--text-tertiary)"/>
              <select 
                value={spec.construction.knotDensity} 
                onChange={handleKnotChange}
                style={{ 
                  appearance: 'none',
                  background: 'none',
                  border: 'none',
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  outline: 'none'
                }}
              >
                <option value="40">40 Knot</option>
                <option value="60">60 Knot</option>
                <option value="100">100 Knot</option>
                <option value="120">120 Knot</option>
                <option value="150">150 Knot</option>
                <option value="200">200 Knot</option>
              </select>
            </div>
          </div>

          <AssistantChat messages={messages} isTyping={isTyping} />
          
          <ChatInput onSendMessage={sendMessage} disabled={isGenerating || isTyping} />
          
          <SpecSummary spec={spec} />

        </section>

      </main>
    </div>
  );
}

export default App;
