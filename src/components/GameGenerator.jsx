import React, { useState } from 'react';
import { Sparkles, Copy, Check, Dices, Share2, Layers } from 'lucide-react';
import confetti from 'canvas-confetti';
import LottoBall from './LottoBall';
import { formatGamesForClipboard } from '../utils/lottoGenerator';

export default function GameGenerator({
  games,
  onGenerate,
  latestDrawNo,
  fixedNumbers,
  excludedNumbers,
}) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedGameIdx, setCopiedGameIdx] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateClick = () => {
    setIsGenerating(true);
    onGenerate();

    // Trigger lightweight celebratory confetti effect
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#FBC400', '#69C8F2', '#FF7272', '#B0D840'],
    });

    setTimeout(() => {
      setIsGenerating(false);
    }, 300);
  };

  const handleCopyAll = () => {
    if (!games || games.length === 0) return;
    const text = formatGamesForClipboard(games, latestDrawNo);
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2500);
  };

  const handleCopySingleGame = (game, idx) => {
    const numStr = game.numbers.map(n => String(n).padStart(2, '0')).join(', ');
    const text = `게임 ${game.label}: [ ${numStr} ]`;
    navigator.clipboard.writeText(text);
    setCopiedGameIdx(idx);
    setTimeout(() => setCopiedGameIdx(null), 2500);
  };

  return (
    <div className="w-full glass-card rounded-2xl p-4 md:p-6 mb-6 shadow-xl border border-slate-700/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
            <Dices className="w-6 h-6 text-amber-400" />
            <span>가중치 추첨 5게임 결과</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {fixedNumbers.length > 0 && `고정수 ${fixedNumbers.length}개 적용 • `}
            {excludedNumbers.length > 0 && `제외수 ${excludedNumbers.length}개 완벽 제거 • `}
            최근 출현 빈도 기반 가중 확률 추첨
          </p>
        </div>

        {/* Generate Button & Copy All */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleGenerateClick}
            disabled={isGenerating}
            className={`px-5 py-3 rounded-xl font-black text-sm md:text-base flex items-center justify-center gap-2 shadow-lg transition-all duration-200 ${
              isGenerating
                ? 'scale-95 opacity-80 bg-amber-600 text-slate-950'
                : 'bg-gradient-to-r from-amber-400 via-amber-500 to-rose-500 hover:from-amber-300 hover:to-rose-400 text-slate-950 shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5'
            }`}
          >
            <Sparkles className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>5게임 추첨하기</span>
          </button>

          {games && games.length > 0 && (
            <button
              onClick={handleCopyAll}
              className={`px-4 py-3 rounded-xl font-extrabold text-xs md:text-sm flex items-center gap-1.5 transition-all border ${
                copiedAll
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
            >
              {copiedAll ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>전체 복사 완료!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-amber-400" />
                  <span>5게임 전체 복사</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Game Set List Display (Sets A, B, C, D, E) */}
      {games && games.length > 0 ? (
        <div className="space-y-3">
          {games.map((game, idx) => (
            <div
              key={game.label}
              className="bg-slate-800/60 hover:bg-slate-800/90 rounded-xl p-3.5 border border-slate-700/70 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-pop"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 text-amber-400 font-black text-sm flex items-center justify-center shadow">
                  {game.label}
                </span>
                <span className="text-xs text-slate-400 font-semibold hidden md:inline">
                  게임 {game.label}
                </span>
              </div>

              {/* Lotto Balls 6 Sorted */}
              <div className="flex items-center gap-2 flex-wrap">
                {game.numbers.map((num, nIdx) => (
                  <LottoBall
                    key={nIdx}
                    number={num}
                    size="lg"
                    isFixed={fixedNumbers.includes(num)}
                  />
                ))}
              </div>

              {/* Single Game Copy Button */}
              <button
                onClick={() => handleCopySingleGame(game, idx)}
                className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all border shrink-0 ${
                  copiedGameIdx === idx
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                    : 'bg-slate-900/60 hover:bg-slate-700 text-slate-400 hover:text-white border-slate-700'
                }`}
                title={`게임 ${game.label} 번호 복사`}
              >
                {copiedGameIdx === idx ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span className="hidden sm:inline">복사</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-slate-400 bg-slate-800/30 rounded-xl border border-dashed border-slate-700">
          <Layers className="w-10 h-10 mx-auto text-slate-600 mb-2" />
          <p className="text-sm font-semibold">아직 생성된 게임이 없습니다.</p>
          <p className="text-xs text-slate-500 mt-1">상단의 "5게임 추첨하기" 버튼을 눌러 번호를 생성하세요.</p>
        </div>
      )}
    </div>
  );
}
