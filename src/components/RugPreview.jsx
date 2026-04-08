import React from 'react';
import { Loader2 } from 'lucide-react';

export function RugPreview({ currentImage, isGenerating, spec }) {
  return (
    <div className="layout-left" style={{ padding: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)' }}>
      
      {!currentImage && !isGenerating && (
        <div className="fade-in" style={{ textAlign: 'center', maxWidth: '400px', color: 'var(--text-tertiary)' }}>
          <h2 style={{ fontSize: '28px', color: 'var(--text-secondary)', marginBottom: '16px' }}>Begin Ideation</h2>
          <p style={{ fontSize: '15px' }}>
            Describe your vision to the design consultant. The generated rug concept will appear here, tailored specifically to your prompt and requirements.
          </p>
        </div>
      )}

      {isGenerating && (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
          <Loader2 size={40} color="var(--accent-gold)" style={{ animation: 'spin 2s linear infinite' }} />
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '8px' }}>Crafting Concept</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              Simulating Nano Banana generation rules for {spec.construction.knotDensity} knot density...
            </p>
          </div>
        </div>
      )}

      {currentImage && !isGenerating && (
        <div className="fade-in card" style={{
          width: '100%',
          maxWidth: '650px',
          aspectRatio: spec.shape === 'round' ? '1/1' : '3/4',
          borderRadius: spec.shape === 'round' ? '50%' : 'var(--radius-md)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative'
        }}>
          <img 
            src={currentImage} 
            alt="Generated Rug Concept" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            bottom: '24px',
            left: '24px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-secondary)' }}>Concept Preview</span>
            <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{spec.construction.knotDensity} Knot • Nepal</span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
