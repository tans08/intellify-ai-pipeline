import React, { useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('meddic');

  const handleAnalyze = async () => {
    if (!text.trim()) return alert("Please paste a transcript first!");
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await response.json();
      
      if (data.error) {
        alert("Backend Error: " + data.error);
        setResult(null);
      } else {
        setResult(data);
      }
    } catch (err) {
      alert("Error analyzing data. Is your backend running?");
    }
    setLoading(false);
  };

  const getConfidenceColor = (confidence) => {
    switch(confidence?.toLowerCase()) {
      case 'high': return { bg: '#064e3b', text: '#34d399', border: '#047857' };
      case 'medium': return { bg: '#713f12', text: '#facc15', border: '#854d0e' };
      case 'low': return { bg: '#7f1d1d', text: '#f87171', border: '#991b1b' };
      default: return { bg: '#334155', text: '#94a3b8', border: '#475569' };
    }
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', backgroundColor: '#0f172a', color: '#f8fafc', overflow: 'hidden', fontFamily: '"Inter", system-ui, -apple-system, sans-serif' }}>
      
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; overflow: hidden; }
        .btn-primary { transition: all 0.2s ease; }
        .btn-primary:hover:not(:disabled) { box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4); background-color: #6366f1 !important; }
        .btn-primary:active:not(:disabled) { transform: translateY(1px); }
        .nav-item { transition: all 0.2s; border-bottom: 2px solid transparent; }
        .nav-item:hover { color: #818cf8 !important; background-color: #1e293b; }
        .meddic-card { transition: all 0.2s; }
        .meddic-card:hover { transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5); }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .spinner { animation: spin 1s linear infinite; }
        /* Custom Scrollbar for dark mode */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #475569; }
      `}</style>

      {/* Top Navbar */}
      <nav style={{ backgroundColor: '#1e293b', borderBottom: '1px solid #334155', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '18px' }}>
            i
          </div>
          <h1 style={{ margin: 0, fontSize: '1.2rem', color: '#f8fafc', fontWeight: '700', letterSpacing: '-0.5px' }}>
            IntellifyAI <span style={{ color: '#94a3b8', fontWeight: '500' }}>Workspace</span>
          </h1>
        </div>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#334155', border: '2px solid #475569' }} />
      </nav>

      {/* Main Two-Column Layout */}
      <main style={{ display: 'flex', flex: 1, padding: '20px', gap: '20px', overflow: 'hidden' }}>
        
        {/* Left Column: Input Section */}
        <section style={{ width: '380px', display: 'flex', flexDirection: 'column', backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid #334155', flexShrink: 0, overflow: 'hidden' }}>
          <div style={{ padding: '20px', borderBottom: '1px solid #334155' }}>
            <h2 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', color: '#f8fafc' }}>Terminal Input</h2>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#94a3b8' }}>Paste sales transcript for pipeline processing.</p>
          </div>
          <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <textarea 
              style={{ 
                flex: 1, padding: '16px', borderRadius: '8px', border: '1px solid #475569', 
                fontSize: '14px', outline: 'none', resize: 'none', backgroundColor: '#0f172a',
                color: '#e2e8f0', lineHeight: '1.5', fontFamily: 'monospace'
              }} 
              placeholder="Rep: Hi there...&#10;Customer: Hello..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button 
              className="btn-primary"
              onClick={handleAnalyze} 
              disabled={loading}
              style={{ 
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                padding: '14px 24px', backgroundColor: loading ? '#475569' : '#4f46e5', color: '#ffffff', 
                border: 'none', borderRadius: '8px', cursor: loading ? 'not-allowed' : 'pointer', 
                fontSize: '0.95rem', fontWeight: '600', width: '100%'
              }}
            >
              {loading ? (
                <>
                  <svg className="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                  Run Analysis
                </>
              )}
            </button>
          </div>
        </section>

        {/* Right Column: Results Section */}
        <section style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid #334155', overflow: 'hidden' }}>
          {!result ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#334155" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              <h3 style={{ margin: 0, color: '#94a3b8' }}>Awaiting Data</h3>
              <p style={{ margin: '8px 0 0 0', fontSize: '0.9rem' }}>Results will appear here.</p>
            </div>
          ) : (
            <>
              {/* Dashboard Navigation */}
              <div style={{ display: 'flex', borderBottom: '1px solid #334155', backgroundColor: '#0f172a', flexShrink: 0 }}>
                {[
                  { id: 'meddic', label: 'MEDDIC Data', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>' },
                  { id: 'objections', label: 'Objections', icon: '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>' },
                  { id: 'risk', label: 'Deal Risk', icon: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>' },
                  { id: 'coaching', label: 'Coaching', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>' }
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    className="nav-item"
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      padding: '16px', background: 'transparent', border: 'none',
                      borderBottom: activeTab === tab.id ? '2px solid #818cf8' : '2px solid transparent',
                      color: activeTab === tab.id ? '#818cf8' : '#94a3b8',
                      cursor: 'pointer', fontWeight: '600', fontSize: '0.875rem'
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html: tab.icon}} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Scrollable Tab Content Area */}
              <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
                
                {/* MEDDIC Tab */}
                {activeTab === 'meddic' && (
                  <div style={{ animation: 'fadeIn 0.3s ease' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
                      <div>
                        <h3 style={{ margin: '0 0 4px 0', color: '#f8fafc', fontSize: '1.25rem' }}>MEDDIC Framework</h3>
                        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem' }}>Structured qualification data extracted from the transcript.</p>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', marginBottom: '4px' }}>Completeness</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '100px', height: '8px', backgroundColor: '#334155', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: `${result.completeness_score || 0}%`, height: '100%', backgroundColor: '#34d399' }} />
                          </div>
                          <span style={{ fontWeight: '700', color: '#f8fafc' }}>{result.completeness_score || 0}%</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                      {result.meddic ? Object.keys(result.meddic).map((key) => {
                        const confColor = getConfidenceColor(result.meddic[key]?.confidence);
                        return (
                          <div key={key} className="meddic-card" style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                              <strong style={{ textTransform: 'uppercase', color: '#94a3b8', fontSize: '0.75rem', letterSpacing: '0.5px' }}>{key.replace('_', ' ')}</strong>
                              <span style={{ fontSize: '0.7rem', padding: '4px 8px', backgroundColor: confColor.bg, color: confColor.text, border: `1px solid ${confColor.border}`, borderRadius: '12px', fontWeight: '700', textTransform: 'uppercase' }}>
                                {result.meddic[key]?.confidence || 'N/A'}
                              </span>
                            </div>
                            <p style={{ margin: '0 0 12px 0', color: '#f8fafc', fontSize: '1rem', fontWeight: '500', minHeight: '48px' }}>
                              {result.meddic[key]?.value || 'Not identified in this call.'}
                            </p>
                            <div style={{ backgroundColor: '#1e293b', padding: '12px', borderRadius: '8px', borderLeft: '3px solid #475569' }}>
                              <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem', fontStyle: 'italic', lineHeight: '1.4' }}>
                                "{result.meddic[key]?.quote || 'No quote available'}"
                              </p>
                            </div>
                          </div>
                        )
                      }) : <p>No MEDDIC data found.</p>}
                    </div>
                  </div>
                )}

                {/* Objections Tab */}
                {activeTab === 'objections' && (
                  <div style={{ animation: 'fadeIn 0.3s ease' }}>
                    <div style={{ marginBottom: '24px' }}>
                       <h3 style={{ margin: '0 0 4px 0', color: '#f8fafc', fontSize: '1.25rem' }}>Objection Log</h3>
                       <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem' }}>Frictions raised by the prospect and recommended handling.</p>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {(result.objections || []).map((obj, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '16px', backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155', borderLeft: '4px solid #f59e0b' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ backgroundColor: '#78350f', color: '#fcd34d', border: '1px solid #b45309', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>
                                {obj.category || 'General'}
                              </span>
                            </div>
                            <p style={{ color: '#f8fafc', margin: 0, fontSize: '1.05rem', fontWeight: '500' }}>"{obj.text || 'Unknown objection'}"</p>
                            <div style={{ backgroundColor: '#064e3b', padding: '16px', borderRadius: '8px', border: '1px solid #047857', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                              <div>
                                <p style={{ margin: '0 0 4px 0', color: '#6ee7b7', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>Suggested Play</p>
                                <p style={{ margin: 0, color: '#a7f3d0', fontSize: '0.9rem', lineHeight: '1.5' }}>{obj.better_response || 'No suggestion provided.'}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      {(!result.objections || result.objections.length === 0) && (
                        <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ marginBottom: '12px' }}><circle cx="12" cy="12" r="10"></circle><path d="M8 15h8"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
                          <p style={{ margin: 0 }}>No objections detected in this transcript.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Risk Tab */}
                {activeTab === 'risk' && (
                  <div style={{ animation: 'fadeIn 0.3s ease' }}>
                    {result.deal_risk ? (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
                        <div style={{ flex: '1 1 250px', backgroundColor: '#0f172a', padding: '32px', borderRadius: '12px', border: '1px solid #334155', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                          <h4 style={{ margin: '0 0 16px 0', color: '#94a3b8', fontSize: '0.875rem', textTransform: 'uppercase' }}>Overall Risk Score</h4>
                          <div style={{ 
                            width: '120px', height: '120px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: `8px solid ${result.deal_risk.score > 6 ? '#ef4444' : (result.deal_risk.score > 3 ? '#f59e0b' : '#10b981')}`,
                            backgroundColor: '#1e293b'
                          }}>
                            <span style={{ fontSize: '2.5rem', fontWeight: '800', color: '#f8fafc' }}>{result.deal_risk.score}</span>
                          </div>
                          <p style={{ margin: '16px 0 0 0', color: '#94a3b8', fontWeight: '500' }}>Out of 10</p>
                        </div>
                        
                        <div style={{ flex: '2 1 400px', backgroundColor: '#0f172a', padding: '32px', borderRadius: '12px', border: '1px solid #334155' }}>
                           <h4 style={{ margin: '0 0 16px 0', color: '#f8fafc', fontSize: '1.1rem' }}>Identified Risk Factors</h4>
                           <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {(result.deal_risk.factors || []).map((f, idx) => (
                              <li key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', color: '#e2e8f0', lineHeight: '1.5', padding: '12px', backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #334155' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : <p>No deal risk data found.</p>}
                  </div>
                )}

                {/* Coaching Tab */}
                {activeTab === 'coaching' && (
                  <div style={{ animation: 'fadeIn 0.3s ease' }}>
                     <div style={{ marginBottom: '24px' }}>
                       <h3 style={{ margin: '0 0 4px 0', color: '#f8fafc', fontSize: '1.25rem' }}>Manager Coaching Points</h3>
                       <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem' }}>Actionable feedback based on rep performance in this call.</p>
                    </div>
                     {result.coaching && result.coaching.length > 0 ? (
                       <div style={{ display: 'grid', gap: '12px' }}>
                          {result.coaching.map((point, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '16px', backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155', borderLeft: '4px solid #6366f1' }}>
                              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#1e3a8a', color: '#bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
                                {idx + 1}
                              </div>
                              <p style={{ margin: 0, color: '#e2e8f0', fontSize: '1rem', lineHeight: '1.6' }}>{point}</p>
                            </div>
                          ))}
                       </div>
                     ) : <p>No coaching points generated.</p>}
                  </div>
                )}

              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}