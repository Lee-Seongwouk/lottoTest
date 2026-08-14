import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import NumberSelector from './components/NumberSelector';
import GameGenerator from './components/GameGenerator';
import StatisticsSection from './components/StatisticsSection';
import AlgorithmGuide from './components/AlgorithmGuide';
import { generateFiveGames } from './utils/lottoGenerator';

export default function App() {
  const [drawCount, setDrawCount] = useState(30);
  const [latestDraw, setLatestDraw] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Selector state
  const [fixedNumbers, setFixedNumbers] = useState([]);
  const [excludedNumbers, setExcludedNumbers] = useState([]);

  // Generated games
  const [games, setGames] = useState([]);

  // Active view tab: 'generator' | 'stats'
  const [activeTab, setActiveTab] = useState('generator');

  // Fetch statistics from Express backend
  const fetchLottoData = useCallback(async (count = 30) => {
    setLoading(true);
    try {
      // 1. Fetch latest draw info
      const latestRes = await fetch('/api/lotto/latest');
      const latestData = await latestRes.json();
      if (latestData.success) {
        setLatestDraw(latestData.latest);
      }

      // 2. Fetch stats for draw count
      const statsRes = await fetch(`/api/lotto/stats?count=${count}`);
      const statsData = await statsRes.json();
      if (statsData.success) {
        setStats(statsData);
        // Generate initial games if empty
        if (games.length === 0) {
          const initialGames = generateFiveGames(statsData.counts, [], [], 1);
          setGames(initialGames);
        }
      }
    } catch (error) {
      console.error('Failed to fetch lotto data:', error);
      // Fallback mock data if server request fails
      const fallbackCounts = {};
      for (let i = 1; i <= 45; i++) fallbackCounts[i] = Math.floor(Math.random() * 5) + 1;
      const fallbackGames = generateFiveGames(fallbackCounts, [], [], 1);
      setGames(fallbackGames);
    } finally {
      setLoading(false);
    }
  }, [games.length]);

  useEffect(() => {
    fetchLottoData(drawCount);
  }, [drawCount, fetchLottoData]);

  // Handle generation action
  const handleGenerateGames = () => {
    const countsMap = stats?.counts || {};
    const newGames = generateFiveGames(countsMap, fixedNumbers, excludedNumbers, 1);
    setGames(newGames);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Top Header & Latest Draw */}
      <Header
        latestDraw={latestDraw}
        drawCount={drawCount}
        onDrawCountChange={setDrawCount}
        onRefresh={() => fetchLottoData(drawCount)}
        loading={loading}
      />

      {/* Main Tab Navigation */}
      <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('generator')}
          className={`px-5 py-2.5 rounded-xl font-black text-sm transition-all ${
            activeTab === 'generator'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          🎲 5게임 추출 & 필터
        </button>

        <button
          onClick={() => setActiveTab('stats')}
          className={`px-5 py-2.5 rounded-xl font-black text-sm transition-all ${
            activeTab === 'stats'
              ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          📊 출현 빈도 & 통계 시각화
        </button>
      </div>

      {/* Main Content Areas */}
      {activeTab === 'generator' ? (
        <main>
          {/* Exclusion & Inclusion Number Selector */}
          <NumberSelector
            fixedNumbers={fixedNumbers}
            setFixedNumbers={setFixedNumbers}
            excludedNumbers={excludedNumbers}
            setExcludedNumbers={setExcludedNumbers}
            countsMap={stats?.counts || {}}
          />

          {/* 5-Game Weighted Random Generator & Display */}
          <GameGenerator
            games={games}
            onGenerate={handleGenerateGames}
            latestDrawNo={latestDraw?.drwNo}
            fixedNumbers={fixedNumbers}
            excludedNumbers={excludedNumbers}
          />

          {/* Algorithm Guide */}
          <AlgorithmGuide />
        </main>
      ) : (
        <main>
          {/* Detailed Statistics Section */}
          <StatisticsSection stats={stats} drawCount={drawCount} />
        </main>
      )}

      {/* Footer */}
      <footer className="mt-12 text-center text-xs text-slate-500 py-4 border-t border-slate-800/60">
        <p>© 2026 로또 6/45 통계 기반 가중치 추첨 생성기 • 동행복권 Open API 연동</p>
        <p className="mt-1 text-slate-600">
          * 본 프로그램의 추첨 결과는 과거 당첨 통계 가중 확률 기반 참고용이며, 실제 당첨을 보장하지 않습니다.
        </p>
      </footer>
    </div>
  );
}
