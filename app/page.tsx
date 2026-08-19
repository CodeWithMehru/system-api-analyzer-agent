'use client';

import { useState } from 'react';

export default function AnalyzerPage() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ target: input }),
      });

      if (!response.ok) {
        throw new Error('Analysis request failed');
      }

      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setError(err.message || 'An error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-8 font-sans selection:bg-cyan-500/30">
      <main className="max-w-4xl mx-auto space-y-12 mt-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
            System API Analyzer
          </h1>
          <p className="text-neutral-400 max-w-xl mx-auto text-lg">
            Enter a system URL, endpoint, or text string to initiate a comprehensive quality and structure analysis.
          </p>
        </div>

        {/* Input Section */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="https://api.example.com/v1/..."
            className="flex-1 bg-neutral-900 border border-neutral-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg px-4 py-3 outline-none transition-all placeholder:text-neutral-600"
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
          />
          <button
            onClick={handleAnalyze}
            disabled={isLoading}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-medium px-8 py-3 rounded-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[160px]"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              'Initiate Analysis'
            )}
          </button>
        </div>

        {/* Terminal UI */}
        <div className="rounded-xl overflow-hidden border border-neutral-800 bg-black shadow-2xl shadow-cyan-900/10">
          <div className="flex items-center px-4 py-3 border-b border-neutral-800 bg-neutral-900/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="mx-auto text-xs font-mono text-neutral-500">analyzer@system:~</div>
          </div>
          <div className="p-6 font-mono text-sm min-h-[300px] text-green-400 overflow-x-auto">
            {!result && !isLoading && !error && (
              <span className="text-neutral-600">waiting for input...</span>
            )}
            
            {isLoading && (
              <div className="animate-pulse space-y-2">
                <div>&gt; Initializing sequence...</div>
                <div>&gt; Establishing connection...</div>
                <div>&gt; Awaiting payload response...</div>
              </div>
            )}

            {error && (
              <div className="text-red-400">
                &gt; Error: {error}
              </div>
            )}

            {result && (
              <div className="whitespace-pre-wrap">
                <span className="text-cyan-400">&gt; Analysis complete. Output generated:</span>
                {'\n\n'}
                {result}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
