import React, { useState } from 'react';
import { Send, Paperclip, ImageIcon } from 'lucide-react';

export function ChatInput({ onSendMessage, disabled }) {
  const [text, setText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = React.useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if ((text.trim() || selectedFile) && !disabled) {
      onSendMessage(text, selectedFile ? [selectedFile] : []);
      setText('');
      setSelectedFile(null);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div style={{ padding: '24px', borderTop: '1px solid var(--border-light)', backgroundColor: 'var(--bg-secondary)' }}>
      <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Describe the rug you want, e.g., 'A soft ivory hand-knotted rug for a dining room...'"
          disabled={disabled}
          style={{
            width: '100%',
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-md)',
            padding: selectedFile ? '48px 56px 16px 16px' : '16px 56px 16px 16px',
            fontSize: '15px',
            lineHeight: '1.5',
            resize: 'none',
            minHeight: '100px',
            color: 'var(--text-primary)',
            outline: 'none',
            transition: 'border-color var(--transition-fast)'
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />
        
        {selectedFile && (
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '16px',
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <ImageIcon size={14} />
            <span style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {selectedFile.name}
            </span>
            <button 
              type="button" 
              onClick={() => setSelectedFile(null)}
              style={{ marginLeft: '4px', color: 'var(--text-tertiary)', fontSize: '14px', lineHeight: '1' }}
            >
              &times;
            </button>
          </div>
        )}

        <div style={{ position: 'absolute', bottom: '16px', left: '16px', display: 'flex', gap: '12px' }}>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
            accept="image/*,.pdf"
          />
          <button 
            type="button" 
            onClick={triggerFileSelect}
            style={{ color: 'var(--text-tertiary)', transition: 'color var(--transition-fast)' }} 
            title="Upload image or PDF inspiration"
          >
             <Paperclip size={18} />
          </button>
        </div>

        <button 
          type="submit" 
          disabled={!(text.trim() || selectedFile) || disabled}
          style={{
            position: 'absolute',
            bottom: '16px',
            right: '16px',
            backgroundColor: (text.trim() || selectedFile) && !disabled ? 'var(--text-primary)' : 'var(--border-medium)',
            color: 'var(--bg-secondary)',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all var(--transition-fast)'
          }}
        >
          <Send size={16} style={{ marginLeft: '2px' }} />
        </button>
      </form>
    </div>
  );
}
