import { useState } from 'react';
import { Calendar, Copy, RotateCcw } from 'lucide-react';

function App() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculate = () => {
    if (!startDate || !endDate) {
      setError("Please select both dates");
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > end) {
      setError("End date must be after start date");
      return;
    }

    const diffMs = end - start;
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
      months--;
      const lastMonthDays = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
      days += lastMonthDays;
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    setResult({ totalDays, years, months, days });
    setError('');
  };

  const copyResult = () => {
    if (!result) return;
    const text = `${result.years} years, ${result.months} months, and ${result.days} days`;
    navigator.clipboard.writeText(text);
    alert('✅ Copied to clipboard!');
  };

  const reset = () => {
    setStartDate('');
    setEndDate('');
    setResult(null);
    setError('');
  };

  // Default dates
  useState(() => {
    const today = new Date().toISOString().split('T')[0];
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    setEndDate(today);
    setStartDate(oneYearAgo.toISOString().split('T')[0]);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <div className="max-w-xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center text-5xl shadow-2xl">
              📅
            </div>
          </div>
          <h1 className="text-6xl font-semibold tracking-tighter">Date Calculator</h1>
          <p className="text-xl text-zinc-400 mt-3">Exactly how much time has passed</p>
        </div>

        {/* Card */}
        <div className="bg-zinc-900/80 backdrop-blur-3xl border border-white/10 rounded-3xl p-10 shadow-2xl">
          <div className="space-y-8">
            <div>
              <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-3">FROM</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-zinc-800 border border-white/10 rounded-2xl px-7 py-6 text-2xl focus:border-white/40 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-3">TO</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-zinc-800 border border-white/10 rounded-2xl px-7 py-6 text-2xl focus:border-white/40 outline-none"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-12">
            <button
              onClick={calculate}
              className="flex-1 bg-white text-black font-semibold py-6 rounded-2xl text-xl hover:bg-white/90 active:scale-95 transition-all"
            >
              Calculate
            </button>
            <button
              onClick={reset}
              className="px-8 border border-white/30 hover:bg-white/10 rounded-2xl transition-all"
            >
              <RotateCcw size={24} />
            </button>
          </div>

          {/* Result */}
          {result && (
            <div className="mt-12 pt-12 border-t border-white/10">
              <p className="uppercase text-xs tracking-widest text-zinc-500 text-center mb-8">RESULT</p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-zinc-800/50 rounded-3xl p-8 text-center hover:scale-105 transition-transform">
                  <div className="text-6xl mb-4">📅</div>
                  <div className="text-6xl font-semibold">{result.totalDays}</div>
                  <div className="text-zinc-400 mt-2">Total Days</div>
                </div>
                <div className="bg-zinc-800/50 rounded-3xl p-8 text-center hover:scale-105 transition-transform">
                  <div className="text-6xl mb-4">🗓️</div>
                  <div className="text-6xl font-semibold">{result.years}</div>
                  <div className="text-zinc-400 mt-2">Years</div>
                </div>
                <div className="bg-zinc-800/50 rounded-3xl p-8 text-center hover:scale-105 transition-transform">
                  <div className="text-6xl mb-4">📆</div>
                  <div className="text-6xl font-semibold">{result.months}</div>
                  <div className="text-zinc-400 mt-2">Months</div>
                </div>
                <div className="bg-zinc-800/50 rounded-3xl p-8 text-center hover:scale-105 transition-transform">
                  <div className="text-6xl mb-4">📌</div>
                  <div className="text-6xl font-semibold">{result.days}</div>
                  <div className="text-zinc-400 mt-2">Days</div>
                </div>
              </div>

              <div className="mt-10 text-center text-3xl font-light text-zinc-200">
                {result.years} years, {result.months} months, and {result.days} days
              </div>

              <button
                onClick={copyResult}
                className="mt-8 w-full flex items-center justify-center gap-3 py-5 border border-white/20 hover:bg-white/10 rounded-2xl transition-all"
              >
                <Copy size={20} /> Copy Result
              </button>
            </div>
          )}

          {error && <p className="text-red-400 text-center mt-8">{error}</p>}
        </div>

        <p className="text-center text-zinc-500 mt-8 text-sm">
          Built with React • by <a href="https://github.com/mrbull007" className="hover:text-white">mrbull007</a>
        </p>
      </div>
    </div>
  );
}

export default App;
