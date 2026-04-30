import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])

  const examples = [
    "She is a woman, so she must be emotional.",
    "He works as an engineer.",
    "Women are not good at mathematics.",
    "वे लोग हमेशा ऐसे ही काम करते हैं।", // Hindi example
  ]

  const handleAnalyze = async () => {
    if (!text.trim()) return
    
    setLoading(true)
    try {
      // Assuming backend is running locally on port 8000
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      })
      
      const data = await response.json()
      setResult(data)
      
      setHistory(prev => [{ text, ...data }, ...prev].slice(0, 10))
    } catch (error) {
      console.error('Error analyzing text:', error)
      alert('Failed to connect to backend API.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header>
        <h1 className="title">Indic Bias Detector</h1>
        <p className="subtitle">Detect stereotypical bias in English and Indian languages</p>
      </header>

      <div className="main-content">
        <div className="input-section">
          <div className="glass-card">
            <div className="textarea-wrapper">
              <textarea
                placeholder="Enter a sentence or paragraph to analyze..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            
            <div style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                Try an example:
              </p>
              <div className="examples">
                {examples.map((ex, idx) => (
                  <span 
                    key={idx} 
                    className="example-badge"
                    onClick={() => setText(ex)}
                  >
                    {ex.length > 30 ? ex.substring(0, 30) + '...' : ex}
                  </span>
                ))}
              </div>
            </div>

            <button 
              className="btn-analyze" 
              onClick={handleAnalyze}
              disabled={loading || !text.trim()}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Analyzing...
                </>
              ) : (
                'Analyze Bias'
              )}
            </button>
          </div>
        </div>

        <div className="result-section">
          <div className="glass-card" style={{ height: '100%' }}>
            {!result && !loading && (
              <div className="result-placeholder">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
                <p>Results will appear here</p>
              </div>
            )}

            {result && (
              <div className="result-display">
                <div className="result-header">
                  <div className={`result-label ${result.label === 'Biased' ? 'label-biased' : 'label-unbiased'}`}>
                    {result.label === 'Biased' ? (
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    ) : (
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    )}
                    {result.label}
                  </div>
                  <div className="confidence-badge">
                    {result.confidence}% Confidence
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                    <span>Unbiased</span>
                    <span>Biased</span>
                  </div>
                  <div className="meter-container">
                    <div 
                      className={`meter-fill ${result.label === 'Biased' ? 'fill-biased' : 'fill-unbiased'}`}
                      style={{ width: `${result.confidence}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            {history.length > 0 && (
              <div className="history-section">
                <h3 className="history-title">Recent Analyses</h3>
                <div className="history-list">
                  {history.map((item, idx) => (
                    <div key={idx} className={`history-item ${item.label === 'Biased' ? 'biased' : 'unbiased'}`}>
                      <div className="history-text">"{item.text}"</div>
                      <div className="history-meta">
                        <span style={{ color: item.label === 'Biased' ? 'var(--danger-color)' : 'var(--success-color)' }}>
                          {item.label}
                        </span>
                        <span>{item.confidence}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
