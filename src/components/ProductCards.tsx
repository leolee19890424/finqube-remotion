import React from 'react';
import {COLORS, FONT_FAMILY} from '../theme';

const cardBase: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  borderRadius: 20,
  boxShadow: '0 24px 55px rgba(2, 18, 8, 0.42), 0 4px 14px rgba(0, 0, 0, 0.14)',
  border: '1px solid rgba(13,20,14,0.06)',
  fontFamily: FONT_FAMILY,
  color: '#111812',
  overflow: 'hidden',
};

export const TopIncomeCard: React.FC<{style?: React.CSSProperties}> = ({
  style,
}) => {
  const rows = [
    {name: 'Acme Corp', sub: 'Enterprise', val: '+$50,268', pct: 86},
    {name: 'Gamma LLC', sub: 'Retainer', val: '+$41,631', pct: 72},
    {name: 'Beta Studio', sub: 'Design', val: '+$34,572', pct: 60},
  ];
  return (
    <div style={{...cardBase, width: 490, padding: '24px 26px', ...style}}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <div style={{fontSize: 16, fontWeight: 700, color: '#141D15'}}>
          Top Income Sources
        </div>
        <div style={{fontSize: 11, fontWeight: 600, color: '#7AC91A'}}>
          View All ›
        </div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        {rows.map((r) => (
          <div key={r.name}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 7,
              }}
            >
              <div>
                <div style={{fontSize: 15, fontWeight: 700}}>{r.name}</div>
                <div style={{fontSize: 10.5, color: '#8A968C'}}>{r.sub}</div>
              </div>
              <div style={{fontSize: 15, fontWeight: 700, color: '#141D15'}}>
                {r.val}
              </div>
            </div>
            <div
              style={{
                height: 6,
                width: '100%',
                backgroundColor: '#EEF3EC',
                borderRadius: 99,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${r.pct}%`,
                  background: 'linear-gradient(90deg, #9EE62B, #B6F54B)',
                  borderRadius: 99,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const InvoiceCard: React.FC<{style?: React.CSSProperties}> = ({
  style,
}) => {
  return (
    <div style={{...cardBase, width: 470, padding: '26px 28px', ...style}}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 20,
        }}
      >
        <div style={{fontSize: 16, fontWeight: 700, color: '#141D15'}}>
          Rivera Creative
        </div>
        <div style={{textAlign: 'right'}}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 0.6,
              color: '#141D15',
            }}
          >
            INVOICE
          </div>
          <div style={{fontSize: 9.5, color: '#8A968C'}}>
            INV-2025-042 · Pending
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 11,
          lineHeight: 1.55,
          marginBottom: 18,
          color: '#344036',
        }}
      >
        <div>
          <div style={{fontSize: 9.5, color: '#8A968C', marginBottom: 2}}>
            Bill to
          </div>
          <div style={{fontWeight: 700}}>Acme Corp</div>
          <div>New York, NY</div>
          <div style={{color: '#7A887C'}}>contact@acme.com</div>
        </div>
        <div>
          <div style={{fontSize: 9.5, color: '#8A968C', marginBottom: 2}}>
            From
          </div>
          <div style={{fontWeight: 700}}>Alex Rivera</div>
          <div>San Francisco, CA</div>
          <div style={{color: '#7A887C'}}>alex@rivera.co</div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 36,
          fontSize: 10.5,
          marginBottom: 18,
          paddingBottom: 14,
          borderBottom: '1px solid #EEF2EC',
        }}
      >
        <div>
          <div style={{fontSize: 9.5, color: '#8A968C'}}>Issue date</div>
          <div style={{fontWeight: 600}}>2025-06-01</div>
        </div>
        <div>
          <div style={{fontSize: 9.5, color: '#8A968C'}}>Due date</div>
          <div style={{fontWeight: 600}}>2025-06-30</div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 9.5,
          color: '#8A968C',
          marginBottom: 8,
        }}
      >
        <span style={{flex: 2}}>Description</span>
        <span style={{flex: 0.6, textAlign: 'center'}}>Qty</span>
        <span style={{flex: 1, textAlign: 'right'}}>Rate</span>
        <span style={{flex: 1, textAlign: 'right'}}>Amount</span>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12,
          fontWeight: 600,
          paddingBottom: 18,
          borderBottom: '1px solid #EEF2EC',
          marginBottom: 14,
        }}
      >
        <span style={{flex: 2}}>Brand identity design</span>
        <span style={{flex: 0.6, textAlign: 'center'}}>1</span>
        <span style={{flex: 1, textAlign: 'right'}}>$3,500</span>
        <span style={{flex: 1, textAlign: 'right'}}>$3,500</span>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 4,
          fontSize: 11,
        }}
      >
        <div style={{color: '#7A887C'}}>Subtotal &nbsp; $3,500</div>
        <div style={{color: '#7A887C'}}>Tax (0%) &nbsp; $0</div>
        <div style={{fontSize: 16, fontWeight: 800, marginTop: 4}}>
          Total &nbsp; $3,500
        </div>
      </div>
    </div>
  );
};

export const TransactionsCard: React.FC<{style?: React.CSSProperties}> = ({
  style,
}) => {
  const rows = [
    {name: 'Gamma LLC', sub: 'Income', val: '+$4,249', pos: true},
    {name: 'Tools', sub: 'Software', val: '-$143', pos: false},
    {name: 'Beta Studio', sub: 'Income', val: '+$1,956', pos: true},
    {name: 'Marketing', sub: 'Campaign', val: '-$381', pos: false},
    {name: 'Acme Corp', sub: 'Income', val: '+$4,757', pos: true},
  ];
  return (
    <div style={{...cardBase, width: 470, padding: '24px 26px', ...style}}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
        }}
      >
        <div style={{fontSize: 16, fontWeight: 700}}>Recent Transactions</div>
        <div style={{fontSize: 11, color: '#8A968C'}}>View All</div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
        {rows.map((r) => (
          <div
            key={r.name}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: r.pos
                    ? 'rgba(42,208,99,0.14)'
                    : 'rgba(227,91,91,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 700,
                  color: r.pos ? '#179E46' : COLORS.negativeRed,
                }}
              >
                {r.pos ? '↗' : '↘'}
              </div>
              <div>
                <div style={{fontSize: 14, fontWeight: 700}}>{r.name}</div>
                <div style={{fontSize: 10, color: '#8A968C'}}>{r.sub}</div>
              </div>
            </div>
            <div
              style={{
                fontSize: 14.5,
                fontWeight: 700,
                color: r.pos ? '#141D15' : COLORS.negativeRed,
              }}
            >
              {r.val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ExpensesMiniCard: React.FC<{style?: React.CSSProperties}> = ({
  style,
}) => {
  return (
    <div
      style={{
        ...cardBase,
        width: 170,
        padding: '16px 14px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          fontSize: 11,
          fontWeight: 700,
          color: '#3A463C',
        }}
      >
        Expenses
      </div>
      <div
        style={{
          position: 'relative',
          width: 90,
          height: 90,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 80 80" width={90} height={90}>
          <circle
            cx={40}
            cy={40}
            r={28}
            fill="none"
            stroke="#3B82F6"
            strokeWidth={9}
            strokeDasharray="68 176"
            transform="rotate(-90 40 40)"
          />
          <circle
            cx={40}
            cy={40}
            r={28}
            fill="none"
            stroke="#B6F54B"
            strokeWidth={9}
            strokeDasharray="52 176"
            strokeDashoffset="-70"
            transform="rotate(-90 40 40)"
          />
          <circle
            cx={40}
            cy={40}
            r={28}
            fill="none"
            stroke="#FACC15"
            strokeWidth={9}
            strokeDasharray="34 176"
            strokeDashoffset="-124"
            transform="rotate(-90 40 40)"
          />
          <circle
            cx={40}
            cy={40}
            r={28}
            fill="none"
            stroke="#22C55E"
            strokeWidth={9}
            strokeDasharray="18 176"
            strokeDashoffset="-160"
            transform="rotate(-90 40 40)"
          />
        </svg>
        <div style={{position: 'absolute', fontSize: 12, fontWeight: 800}}>
          $13,271
        </div>
      </div>
    </div>
  );
};

export const XlsTile: React.FC<{
  size?: number;
  style?: React.CSSProperties;
}> = ({size = 76, style}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.22),
        background:
          'linear-gradient(145deg, #6FF091 0%, #27C45C 55%, #168C3E 100%)',
        boxShadow:
          '0 14px 28px rgba(0, 0, 0, 0.38), inset 0 2px 3px rgba(255,255,255,0.45)',
        border: '1.5px solid rgba(190, 255, 205, 0.5)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT_FAMILY,
        color: '#FFFFFF',
        ...style,
      }}
    >
      <div
        style={{
          fontSize: Math.round(size * 0.27),
          fontWeight: 800,
          letterSpacing: 0.5,
          textShadow: '0 2px 6px rgba(0,0,0,0.25)',
        }}
      >
        XLS
      </div>
      <div
        style={{
          marginTop: 4,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 2,
          width: '52%',
          opacity: 0.72,
        }}
      >
        {Array.from({length: 6}).map((_, i) => (
          <div
            key={i}
            style={{
              height: Math.max(3, Math.round(size * 0.06)),
              backgroundColor: 'rgba(255,255,255,0.85)',
              borderRadius: 1,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export const ClientBubble: React.FC<{
  width?: number;
  style?: React.CSSProperties;
}> = ({width = 410, style}) => {
  return (
    <div
      style={{
        width,
        backgroundColor: 'rgba(245, 249, 244, 0.94)',
        borderRadius: 14,
        padding: '10px 14px',
        boxShadow: '0 14px 32px rgba(0,0,0,0.32)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontFamily: FONT_FAMILY,
        ...style,
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3BE06B, #169C46)',
          flexShrink: 0,
        }}
      />
      <div style={{overflow: 'hidden'}}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: '#121A13',
            marginBottom: 2,
          }}
        >
          Client $$$
        </div>
        <div
          style={{
            fontSize: 11.5,
            color: '#4F5D51',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          How much do I owe? Where is the invoice?
        </div>
      </div>
    </div>
  );
};

export const CursorIcon: React.FC<{
  variant?: 'dark' | 'outline';
  style?: React.CSSProperties;
}> = ({variant = 'dark', style}) => (
  <svg
    width={34}
    height={34}
    viewBox="0 0 28 28"
    style={{
      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.35))',
      ...style,
    }}
  >
    <path
      d="M5 3 L23 15 L14.5 16.5 L11 24.5 Z"
      fill={variant === 'dark' ? '#0D140E' : 'rgba(255,255,255,0.12)'}
      stroke="#FFFFFF"
      strokeWidth={variant === 'dark' ? 1.8 : 2.2}
      strokeLinejoin="round"
    />
  </svg>
);

export const FinqubeLogo: React.FC<{size?: number}> = ({size = 34}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: FONT_FAMILY,
    }}
  >
    <svg width={size * 0.72} height={size * 0.85} viewBox="0 0 24 28">
      <path
        d="M14.5 1.5 L3 15.5 H11.5 L9.5 26.5 L21 12.5 H12.5 Z"
        fill="#A4EE33"
      />
    </svg>
    <span
      style={{
        fontSize: size,
        fontWeight: 800,
        letterSpacing: -1.1,
        color: '#0D140E',
      }}
    >
      finqube
    </span>
  </div>
);
