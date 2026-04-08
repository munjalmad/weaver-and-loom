import React from 'react';

export function SpecSummary({ spec }) {
  // Helpers to neatly format arrays and logic rules
  const renderList = (arr) => arr && arr.length > 0 ? arr.join(', ') : 'TBD';
  const renderValue = (val) => val ? val : 'TBD';

  return (
    <div style={{ borderTop: '1px solid var(--border-light)', padding: '24px', backgroundColor: 'var(--bg-primary)' }}>
      <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px', color: 'var(--text-secondary)' }}>
        Design Specification
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '13px' }}>
        <div>
          <strong style={{ display: 'block', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Dimensions</strong>
          <span style={{ color: 'var(--text-primary)' }}>
            {spec.dimensions.length && spec.dimensions.width 
              ? `${spec.dimensions.width}x${spec.dimensions.length} ${spec.dimensions.units}` 
              : 'TBD'}
          </span>
        </div>
        
        <div>
          <strong style={{ display: 'block', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Shape</strong>
          <span style={{ color: 'var(--text-primary)', textTransform: 'capitalize' }}>
            {renderValue(spec.shape)}
          </span>
        </div>

        <div>
          <strong style={{ display: 'block', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Room</strong>
          <span style={{ color: 'var(--text-primary)', textTransform: 'capitalize' }}>
            {renderValue(spec.roomType)}
          </span>
        </div>

        <div>
          <strong style={{ display: 'block', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Knot Density</strong>
          <span style={{ color: 'var(--text-primary)' }}>
            {spec.construction.knotDensity} Knot
          </span>
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <strong style={{ display: 'block', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Colors</strong>
          <span style={{ color: 'var(--text-primary)' }}>
            {renderList(spec.colors.primary)}
          </span>
        </div>
        
        {spec.construction.manufacturabilityNotes && (
          <div style={{ gridColumn: 'span 2', marginTop: '8px', padding: '12px', backgroundColor: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-gold)' }}>
            <strong style={{ display: 'block', color: 'var(--accent-gold)', marginBottom: '4px', fontSize: '11px', textTransform: 'uppercase' }}>Artisan Notes</strong>
            <span style={{ color: 'var(--text-secondary)' }}>
              {spec.construction.manufacturabilityNotes}
            </span>
          </div>
        )}

      </div>
    </div>
  );
}
