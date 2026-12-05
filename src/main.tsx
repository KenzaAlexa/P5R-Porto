import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/p5r.css';

interface BoundaryState {
  hasError: boolean;
  errorMsg: string;
}

class P5ErrorBoundary extends React.Component<{ children: React.ReactNode }, BoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { hasError: true, errorMsg: error?.message || 'Unexpected render error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            background: '#08080A',
            color: '#F8F5EE',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            gap: '16px',
          }}
        >
          <div
            className="font-display"
            style={{
              background: '#E60012',
              color: '#FFF',
              border: '3px solid #FFF',
              padding: '8px 22px',
              fontSize: '1.6rem',
              transform: 'skewX(-10deg)',
            }}
          >
            PHANTOM RECOVERY
          </div>
          <p className="font-mono-p5" style={{ fontSize: '0.88rem', color: '#FFE600', maxWidth: 480 }}>
            {this.state.errorMsg}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="p5-cmd-btn"
          >
            <span>RELOAD PALACE</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <P5ErrorBoundary>
      <App />
    </P5ErrorBoundary>
  </React.StrictMode>
);
