import React from 'react';
import { RefreshCw, Sparkles, Trophy, Calendar, CheckCircle2 } from 'lucide-react';
import LottoBall from './LottoBall';

export default function Header({
  latestDraw,
  drawCount,
  onDrawCountChange,
  onRefresh,
  loading,
}) {
  return (
    <header className="w-full glass-card rounded-2xl p-4 md:p-6 mb-6 shadow-xl border border-slate-700/50 relative overflow-hidden">
      {/* Glow highlight background */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-5 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 flex items-center gap-1 shadow">
              <Sparkles className="w-3 h-3" /> 동행복권 API 연동
            </span>
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 통계 가중치 알고리즘
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            로또 6/45 <span className="bg-gradient-to-r from-amber-400 via-rose-400 to-sky-400 bg-clip-text text-transparent">가중치 5게임 생성기</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            과거 당첨 데이터의 회차별 출현 빈도를 분석하여 자주 나온 번호일수록 확률이 올라가는 스마트 추첨
          </p>
        </div>

        {/* Draw Count & Refresh Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-800/90 rounded-xl p-1 border border-slate-700">
            <span className="text-xs text-slate-400 px-2 font-medium">분석 회차:</span>
            {[20, 30, 50].map(cnt => (
              <button
                key={cnt}
                onClick={() => onDrawCountChange(cnt)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  drawCount === cnt
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {cnt}회
              </button>
            ))}
          </div>

          <button
            onClick={onRefresh}
            disabled={loading}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all flex items-center justify-center disabled:opacity-50"
            title="최신 당첨 정보 & 통계 동기화"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-amber-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Latest Draw Info Bar */}
      {latestDraw ? (
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-800/60 rounded-xl p-3.5 border border-slate-700/80">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/20 text-amber-400 p-2 rounded-lg border border-amber-500/30">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white text-base">제 {latestDraw.drwNo}회 당첨번호</span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {latestDraw.drwNoDate}
                </span>
              </div>
              {latestDraw.firstWinamnt > 0 && (
                <div className="text-xs text-amber-300/90 mt-0.5">
                  1등 당첨금: {(latestDraw.firstWinamnt / 100000000).toFixed(1)}억원 ({latestDraw.firstPrzwnerCo}명)
                </div>
              )}
            </div>
          </div>

          {/* Numbers */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {latestDraw.numbers.map((num, idx) => (
              <LottoBall key={idx} number={num} size="md" />
            ))}
            <span className="text-slate-500 font-black px-1 text-lg">+</span>
            <LottoBall number={latestDraw.bonusNo} size="md" isBonus />
          </div>
        </div>
      ) : (
        <div className="animate-pulse flex items-center justify-center py-4 text-slate-400 text-sm">
          동행복권 최신 당첨 번호 불러오는 중...
        </div>
      )}
    </header>
  );
}
