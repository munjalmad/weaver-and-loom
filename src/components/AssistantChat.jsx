import React, { useRef, useEffect } from 'react';
import { Loader2, FileText } from 'lucide-react';

export function AssistantChat({ messages, isTyping }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {messages.map((msg) => {
        if (msg.sender === "system") {
          return (
            <div key={msg.id} className="fade-in" style={{ textAlign: 'center', margin: '8px 0' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', backgroundColor: 'var(--bg-primary)', padding: '4px 12px', borderRadius: '12px' }}>
                {msg.text}
              </span>
            </div>
          );
        }
        
        const isUser = msg.sender === "user";
        
        return (
          <div key={msg.id} className="fade-in" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: isUser ? 'flex-end' : 'flex-start',
            maxWidth: '100%'
          }}>
            <div style={{ padding: '16px', 
              borderRadius: 'var(--radius-lg)', 
              backgroundColor: isUser ? 'var(--bg-primary)' : 'transparent',
              border: isUser ? '1px solid var(--border-light)' : 'none',
              maxWidth: '90%',
              lineHeight: '1.6',
              fontSize: '15px',
              fontFamily: isUser ? 'var(--font-sans)' : 'var(--font-serif)',
              color: isUser ? 'var(--text-primary)' : 'var(--text-secondary)'
            }}>
              {msg.files && msg.files.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: msg.text ? '12px' : '0' }}>
                  {msg.files.map((file, idx) => (
                    <div key={idx} style={{ 
                      borderRadius: 'var(--radius-md)', 
                      overflow: 'hidden', 
                      border: '1px solid var(--border-medium)',
                      maxWidth: '150px' 
                    }}>
                      {file.type && file.type.startsWith('image/') ? (
                        <img src={file.url} alt={file.name} style={{ width: '100%', height: 'auto', display: 'block' }} />
                      ) : (
                        <div style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-secondary)' }}>
                          <FileText size={16} color="var(--text-tertiary)" />
                          <span style={{ fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {msg.text}
            </div>
          </div>
        );
      })}

      {isTyping && (
        <div className="fade-in" style={{ alignSelf: 'flex-start', padding: '16px' }}>
            <Loader2 size={16} color="var(--text-tertiary)" style={{ animation: 'spin 2s linear infinite' }} />
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
