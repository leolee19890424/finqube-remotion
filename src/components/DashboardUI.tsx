import React from 'react';
import {COLORS, FONT_FAMILY} from '../theme';

interface DashboardUIProps {
  theme?: 'dark' | 'light';
  width?: number;
  style?: React.CSSProperties;
}

export const DashboardUI: React.FC<DashboardUIProps> = ({
  theme = 'dark',
  width = 620,
  style,
}) => {
  const isDark = theme === 'dark';
  const height = Math.round(width * 0.62);

  const bg = isDark ? '#0D130E' : '#FFFFFF';
  const sidebarBg = isDark ? '#0A100B' : '#F6F8F5';
  const panelBg = isDark ? '#141D15' : '#F9FBF8';
  const border = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(13,20,14,0.08)';
  const textPrimary = isDark ? '#F3F7F2' : '#111812';
  const textMuted = isDark ? '#7E8E80' : '#6F7D71';
  const netProfitColor = isDark ? '#B6F54B' : '#7BC91B';

  const navItems = ['Overview', 'Transactions', 'Invoices', 'Clients', 'Reports'];
  const transactions = [
    {name: 'Acme Corp', amount: '+$4,200', dot: '#2AD063'},
    {name: 'Gamma LLC', amount: '+$1,850', dot: '#2AD063'},
    {name: 'Beta Studio', amount: '+$2,400', dot: '#2AD063'},
  ];
  const topIncome = [
    {name: 'Acme Corp', amount: '$50,268'},
    {name: 'Gamma LLC', amount: '$41,631'},
    {name: 'Beta Studio', amount: '$34,572'},
  ];

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: bg,
        borderRadius: 18,
        border: `1.5px solid ${border}`,
        boxShadow: isDark
          ? '0 26px 60px rgba(4, 20, 10, 0.45), 0 4px 16px rgba(0,0,0,0.3)'
          : '0 26px 60px rgba(4, 24, 12, 0.35), 0 4px 16px rgba(0,0,0,0.12)',
        display: 'flex',
        overflow: 'hidden',
        fontFamily: FONT_FAMILY,
        color: textPrimary,
        ...style,
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          width: '17%',
          backgroundColor: sidebarBg,
          borderRight: `1px solid ${border}`,
          padding: '14px 10px 10px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: -0.3,
              marginBottom: 18,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span style={{color: COLORS.limeStrong}}>⚡</span>
            <span>finqube</span>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 9}}>
            {navItems.map((item, idx) => (
              <div
                key={item}
                style={{
                  fontSize: 8.5,
                  fontWeight: idx === 0 ? 700 : 500,
                  color: idx === 0 ? textPrimary : textMuted,
                  padding: '4px 6px',
                  borderRadius: 6,
                  backgroundColor:
                    idx === 0
                      ? isDark
                        ? 'rgba(182,245,75,0.12)'
                        : 'rgba(156,230,46,0.16)'
                      : 'transparent',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            backgroundColor: COLORS.lime,
            color: '#0D140E',
            fontSize: 8.5,
            fontWeight: 700,
            textAlign: 'center',
            padding: '5px 0',
            borderRadius: 7,
          }}
        >
          Chat
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          padding: '12px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{fontSize: 13, fontWeight: 700}}>Dashboard</div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 8.5,
              color: textMuted,
            }}
          >
            <span>Alex Rivera</span>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #B6F54B, #2AD063)',
              }}
            />
          </div>
        </div>

        {/* KPI Row */}
        <div style={{display: 'flex', gap: 8}}>
          {[
            {label: 'Total Income', val: '$18,271', color: textPrimary},
            {label: 'Total Expenses', val: '$13,271', color: textPrimary},
            {label: 'Net Profit', val: '$5,000', color: netProfitColor},
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                flex: 1,
                backgroundColor: panelBg,
                border: `1px solid ${border}`,
                borderRadius: 10,
                padding: '8px 10px',
              }}
            >
              <div style={{fontSize: 7.5, color: textMuted, marginBottom: 4}}>
                {kpi.label}
              </div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: -0.4,
                  color: kpi.color,
                }}
              >
                {kpi.val}
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div style={{display: 'flex', gap: 8, flex: 1.25}}>
          {/* Area Line Chart */}
          <div
            style={{
              flex: 1.65,
              backgroundColor: panelBg,
              border: `1px solid ${border}`,
              borderRadius: 10,
              padding: '8px 10px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{fontSize: 8, color: textMuted, marginBottom: 4}}>
              Revenue &amp; Expenses
            </div>
            <svg viewBox="0 0 260 92" style={{width: '100%', flex: 1}}>
              <defs>
                <linearGradient
                  id={`revGrad-${theme}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor={isDark ? '#B6F54B' : '#7CD926'}
                    stopOpacity={isDark ? 0.32 : 0.3}
                  />
                  <stop
                    offset="100%"
                    stopColor={isDark ? '#B6F54B' : '#7CD926'}
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[20, 45, 70].map((y) => (
                <line
                  key={y}
                  x1={0}
                  y1={y}
                  x2={260}
                  y2={y}
                  stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}
                  strokeWidth={1}
                />
              ))}
              {/* Revenue area */}
              <path
                d="M 4 74 L 38 64 L 74 44 L 110 56 L 148 34 L 186 24 L 222 48 L 256 18 L 256 88 L 4 88 Z"
                fill={`url(#revGrad-${theme})`}
              />
              {/* Revenue line */}
              <path
                d="M 4 74 L 38 64 L 74 44 L 110 56 L 148 34 L 186 24 L 222 48 L 256 18"
                fill="none"
                stroke={isDark ? '#B6F54B' : '#65C419'}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Expenses dashed line */}
              <path
                d="M 4 80 L 38 76 L 74 68 L 110 72 L 148 60 L 186 64 L 222 68 L 256 58"
                fill="none"
                stroke={isDark ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.22)'}
                strokeWidth={1.4}
                strokeDasharray="3 3"
              />
            </svg>
          </div>

          {/* Donut Chart */}
          <div
            style={{
              flex: 1,
              backgroundColor: panelBg,
              border: `1px solid ${border}`,
              borderRadius: 10,
              padding: '8px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                width: '100%',
                fontSize: 8,
                color: textMuted,
                textAlign: 'left',
              }}
            >
              Expenses
            </div>
            <div
              style={{
                position: 'relative',
                width: 74,
                height: 74,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg viewBox="0 0 80 80" width={74} height={74}>
                <circle
                  cx={40}
                  cy={40}
                  r={28}
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth={8}
                  strokeDasharray="72 176"
                  strokeDashoffset="0"
                  transform="rotate(-90 40 40)"
                />
                <circle
                  cx={40}
                  cy={40}
                  r={28}
                  fill="none"
                  stroke="#B6F54B"
                  strokeWidth={8}
                  strokeDasharray="54 176"
                  strokeDashoffset="-74"
                  transform="rotate(-90 40 40)"
                />
                <circle
                  cx={40}
                  cy={40}
                  r={28}
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth={8}
                  strokeDasharray="30 176"
                  strokeDashoffset="-130"
                  transform="rotate(-90 40 40)"
                />
                <circle
                  cx={40}
                  cy={40}
                  r={28}
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth={8}
                  strokeDasharray="16 176"
                  strokeDashoffset="-162"
                  transform="rotate(-90 40 40)"
                />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  fontSize: 9.5,
                  fontWeight: 700,
                  color: textPrimary,
                }}
              >
                $13,271
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tables Row */}
        <div style={{display: 'flex', gap: 8, flex: 0.95}}>
          <div
            style={{
              flex: 1,
              backgroundColor: panelBg,
              border: `1px solid ${border}`,
              borderRadius: 10,
              padding: '7px 10px',
            }}
          >
            <div
              style={{
                fontSize: 7.5,
                color: textMuted,
                marginBottom: 5,
                fontWeight: 600,
              }}
            >
              Recent Transactions
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              {transactions.map((tx) => (
                <div
                  key={tx.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 7.5,
                  }}
                >
                  <span
                    style={{display: 'flex', alignItems: 'center', gap: 4}}
                  >
                    <span
                      style={{
                        width: 4.5,
                        height: 4.5,
                        borderRadius: '50%',
                        backgroundColor: tx.dot,
                      }}
                    />
                    {tx.name}
                  </span>
                  <span style={{color: netProfitColor, fontWeight: 600}}>
                    {tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: panelBg,
              border: `1px solid ${border}`,
              borderRadius: 10,
              padding: '7px 10px',
            }}
          >
            <div
              style={{
                fontSize: 7.5,
                color: textMuted,
                marginBottom: 5,
                fontWeight: 600,
              }}
            >
              Top Income Sources
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              {topIncome.map((src) => (
                <div
                  key={src.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 7.5,
                  }}
                >
                  <span style={{color: textPrimary}}>{src.name}</span>
                  <span style={{color: textMuted, fontWeight: 600}}>
                    {src.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
