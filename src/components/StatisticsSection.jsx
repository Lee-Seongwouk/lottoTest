import React, { useState } from 'react';
import { Flame, Snowflake, BarChart3, PieChart, History, ChevronDown, ChevronUp } from 'lucide-react';
import LottoBall from './LottoBall';
import { getBallColorInfo } from '../utils/lottoGenerator';

export default function StatisticsSection({
  stats,
  drawCount,
}) {
  const [showHistory, setShowHistory] = useState(false);

  if (!stats) return null;

  const { counts = {}, hotNumbers = [], coldNumbers = [], colorCounts = {}, recentDraws = [] } = stats;

  const maxFreq = Math.max(...Object.values(counts), 1);
  const totalColorCounts = Object.values(colorCounts).reduce((a, b) => a + b, 0) || 1;

  const colorLabels = [
    { key: 'yellow', label: '노랑 (1~10)', hex: '#FBC400', range: '1-10' },
    { key: 'blue', label: '파랑 (11~20)', hex: '#69C8F2', range: '11-20' },
    { key: 'red', label: '빨강 (21~30)', hex: '#FF7272', range: '21-30' },
    { key: 'gray', label: '회색 (31~40)', hex: '#AAAAAA', range: '31-40' },
    { key: 'green', label: '초록 (41~45)', hex: '#B0D840', range: '41-45' },
  ];

  return (
    <div className="w-full glass-card rounded-2xl p-4 md:p-6 mb-6 shadow-xl border border-slate-700/50">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sky-400" />
            <span>최근 {stats.totalDrawsAnalyzed || drawCount}회차 당첨 통계 분석</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            출현 빈도(Hot/Cold), 공 색상 비율 및 회차별 번호 분포 히트맵
          </p>
        </div>
      </div>

      {/* Hot & Cold Numbers Highlight Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Hot Numbers */}
        <div className="bg-gradient-to-br from-rose-950/40 to-amber-950/30 rounded-xl p-4 border border-rose-500/30 shadow-md">
          <div className="flex items-center gap-2 mb-3">
            <Flame className="w-5 h-5 text-rose-400 animate-pulse" />
            <h3 className="font-extrabold text-white text-sm md:text-base">
              HOT 번호 <span className="text-xs text-rose-300 font-normal">(자주 등장한 번호 TOP 6)</span>
            </h3>
          </div>
          <div className="flex items-center justify-around flex-wrap gap-2">
            {hotNumbers.map(item => (
              <div key={item.number} className="flex flex-col items-center">
                <LottoBall number={item.number} size="lg" />
                <span className="text-[11px] font-bold text-rose-300 mt-1">
                  {item.count}회
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cold Numbers */}
        <div className="bg-gradient-to-br from-slate-900 to-sky-950/40 rounded-xl p-4 border border-sky-500/30 shadow-md">
          <div className="flex items-center gap-2 mb-3">
            <Snowflake className="w-5 h-5 text-sky-400" />
            <h3 className="font-extrabold text-white text-sm md:text-base">
              COLD 번호 <span className="text-xs text-sky-300 font-normal">(적게 등장한 번호 TOP 6)</span>
            </h3>
          </div>
          <div className="flex items-center justify-around flex-wrap gap-2">
            {coldNumbers.map(item => (
              <div key={item.number} className="flex flex-col items-center">
                <LottoBall number={item.number} size="lg" />
                <span className="text-[11px] font-bold text-sky-300 mt-1">
                  {item.count}회
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ball Color Proportion Bar */}
      <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700 mb-6">
        <h3 className="font-extrabold text-white text-sm mb-3 flex items-center gap-2">
          <PieChart className="w-4 h-4 text-emerald-400" />
          <span>공 색상별 출현 비중</span>
        </h3>
        
        {/* Progress Bar */}
        <div className="h-4 w-full bg-slate-900 rounded-full overflow-hidden flex shadow-inner mb-3">
          {colorLabels.map(item => {
            const count = colorCounts[item.key] || 0;
            const pct = ((count / totalColorCounts) * 100).toFixed(1);
            if (count === 0) return null;
            return (
              <div
                key={item.key}
                style={{ width: `${pct}%`, backgroundColor: item.hex }}
                className="h-full transition-all duration-500 relative group cursor-pointer"
                title={`${item.label}: ${count}회 (${pct}%)`}
              />
            );
          })}
        </div>

        {/* Legend Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
          {colorLabels.map(item => {
            const count = colorCounts[item.key] || 0;
            const pct = ((count / totalColorCounts) * 100).toFixed(1);
            return (
              <div key={item.key} className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                <span className="w-3 h-3 rounded-full shrink-0 shadow" style={{ backgroundColor: item.hex }} />
                <div>
                  <div className="font-bold text-slate-200 text-[11px]">{item.label}</div>
                  <div className="text-[10px] text-slate-400">{count}회 ({pct}%)</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 1-45 Frequency Heatmap */}
      <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700 mb-6">
        <h3 className="font-extrabold text-white text-sm mb-3">
          번호별 출현 빈도 히트맵 (1~45)
        </h3>
        <div className="grid grid-cols-5 sm:grid-cols-9 gap-2">
          {Array.from({ length: 45 }, (_, i) => i + 1).map(num => {
            const count = counts[num] || 0;
            const ratio = count / maxFreq;
            const colorInfo = getBallColorInfo(num);

            return (
              <div
                key={num}
                className="bg-slate-900/80 p-2 rounded-xl border border-slate-800 flex flex-col items-center justify-between"
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[11px] ${colorInfo.bgClass}`}>
                  {num}
                </span>
                
                {/* Intensity Bar */}
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(5, ratio * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] font-extrabold text-slate-400 mt-1">
                  {count}회
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Draw History Collapsible Accordion */}
      {recentDraws && recentDraws.length > 0 && (
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 overflow-hidden">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-full p-3.5 flex items-center justify-between text-xs md:text-sm font-extrabold text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all"
          >
            <span className="flex items-center gap-2">
              <History className="w-4 h-4 text-amber-400" />
              <span>최근 당첨 회차 이력 상세보기 ({recentDraws.length}개 회차)</span>
            </span>
            {showHistory ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showHistory && (
            <div className="p-3 border-t border-slate-700/80 space-y-2 max-h-80 overflow-y-auto">
              {recentDraws.map(draw => (
                <div
                  key={draw.drwNo}
                  className="bg-slate-900/70 rounded-lg p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-slate-800"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-amber-400 text-xs">
                      제 {draw.drwNo}회
                    </span>
                    <span className="text-[11px] text-slate-400">
                      ({draw.drwNoDate})
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {draw.numbers.map((n, i) => (
                      <LottoBall key={i} number={n} size="sm" />
                    ))}
                    <span className="text-slate-500 font-bold px-1 text-xs">+</span>
                    <LottoBall number={draw.bonusNo} size="sm" isBonus />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
