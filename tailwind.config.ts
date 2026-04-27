import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0A0A0A',
          secondary: '#111111',
          elevated: '#1A1A1A',
          hover: '#222222'
        },
        lime: {
          DEFAULT: '#C8FF00',
          dim: 'rgba(200, 255, 0, 0.15)',
          glow: 'rgba(200, 255, 0, 0.08)'
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#B0B0B0',
          muted: '#666666',
          'on-lime': '#0A0A0A'
        },
        status: {
          hot: '#C8FF00',
          warm: '#FFB800',
          cold: '#FF6B35',
          disqualified: '#FF4444',
          qualified: '#00E676'
        },
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.06)',
          lime: 'rgba(200, 255, 0, 0.20)'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace']
      },
      backgroundImage: {
        'gradient-hero': 'radial-gradient(ellipse at 50% 0%, rgba(200,255,0,0.06) 0%, transparent 60%)',
        'gradient-card': 'linear-gradient(135deg, rgba(200,255,0,0.03) 0%, transparent 50%)',
        'grid-pattern':
          'linear-gradient(rgba(200,255,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,255,0,0.03) 1px, transparent 1px)'
      },
      animation: {
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'float-y': 'floatY 3s ease-in-out infinite',
        'msg-in': 'msgIn 0.4s ease both'
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.6)' }
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        msgIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
