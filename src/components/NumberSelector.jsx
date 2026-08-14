import React, { useState } from 'react';
import { Star, XCircle, RotateCcw, AlertCircle, Info } from 'lucide-react';
import LottoBall from './LottoBall';
import { getBallColorInfo } from '../utils/lottoGenerator';

export default function NumberSelector({
  fixedNumbers,
  setFixedNumbers,
  excludedNumbers,
  setExcludedNumbers,
  countsMap = {},
}) {
  const [activeTab, setActiveTab] = useState('fixed'); // 'fixed' | 'excluded'
  const [warningMsg, setWarningMsg] = useState('');

  const MAX_FIXED = 5;
  const MAX_EXCLUDED = 10;

  const showWarning = (msg) => {
    setWarningMsg(msg);
    setTimeout(() => setWarningMsg(''), 3000);
  };

  const handleNumberClick = (num) => {
    if (activeTab === 'fixed') {
      // Fixed Mode
      if (fixedNumbers.includes(num)) {
        // Toggle OFF fixed
        setFixedNumbers(fixedNumbers.filter(n => n !== num));
      } else {
        // Toggle ON fixed
        if (excludedNumbers.includes(num)) {
          showWarning(`${num}번은 이미 제외수로 지정되어 있습니다. 제외수 해제 후 고정수로 선택하세요.`);
          return;
        }
        if (fixedNumbers.length >= MAX_FIXED) {
          showWarning(`고정 수는 최대 ${MAX_FIXED}개까지 지정할 수 있습니다.`);
          return;
        }
        setFixedNumbers([...fixedNumbers, num].sort((a, b) => a - b));
      }
    } else {
      // Excluded Mode
      if (excludedNumbers.includes(num)) {
        // Toggle OFF excluded
        setExcludedNumbers(excludedNumbers.filter(n => n !== num));
      } else {
        // Toggle ON excluded
        if (fixedNumbers.includes(num)) {
          showWarning(`${num}번은 이미 고정수로 지정되어 있습니다. 고정수 해제 후 제외수로 선택하세요.`);
          return;
        }
        if (excludedNumbers.length >= MAX_EXCLUDED) {
          showWarning(`제외 수는 최대 ${MAX_EXCLUDED}개까지 지정할 수 있습니다.`);
          return;
        }
        setExcludedNumbers([...excludedNumbers, num].sort((a, b) => a - b));
      }
    }
  };

  const handleResetFixed = () => setFixedNumbers([]);
  const handleResetExcluded = () => setExcludedNumbers([]);
  const handleResetAll = () => {
    setFixedNumbers([]);
    setExcludedNumbers([]);
  };

  return (
    <div className="w-full glass-card rounded-2xl p-4 md:p-6 mb-6 shadow-xl border border-slate-700/50">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-lg md:text-xl font-extrabold text-white flex items-center gap-2">
            <span>제외수 / 고정수 번호 필터링</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            원하는 숫자를 모든 게임에 포함(고정)하거나 추첨에서 제외할 번호를 지정하세요.
          </p>
        </div>

        {/* Reset Actions */}
        <div className="flex items-center gap-2">
          {(fixedNumbers.length > 0 || excludedNumbers.length > 0) && (
            <button
              onClick={handleResetAll}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 border border-slate-700 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 전체 초기화
            </button>
          )}
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-900/80 rounded-xl mb-4 border border-slate-800">
        <button
          onClick={() => setActiveTab('fixed')}
          className={`py-2.5 px-4 rounded-lg font-bold text-xs md:text-sm flex items-center justify-center gap-2 transition-all ${
            activeTab === 'fixed'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Star className="w-4 h-4 fill-current" />
          <span>고정 번호 선택</span>
          <span className="ml-1 px-1.5 py-0.5 rounded-full bg-slate-900/40 text-[10px] font-black">
            {fixedNumbers.length}/{MAX_FIXED}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('excluded')}
          className={`py-2.5 px-4 rounded-lg font-bold text-xs md:text-sm flex items-center justify-center gap-2 transition-all ${
            activeTab === 'excluded'
              ? 'bg-rose-500 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <XCircle className="w-4 h-4" />
          <span>제외 번호 선택</span>
          <span className="ml-1 px-1.5 py-0.5 rounded-full bg-slate-900/40 text-[10px] font-black">
            {excludedNumbers.length}/{MAX_EXCLUDED}
          </span>
        </button>
      </div>

      {/* Warning Message Popup */}
      {warningMsg && (
        <div className="mb-4 p-3 bg-rose-500/20 border border-rose-500/40 rounded-xl text-rose-300 text-xs font-semibold flex items-center gap-2 animate-bounce-short">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{warningMsg}</span>
        </div>
      )}

      {/* Mode Status & Active Selection Badges */}
      <div className="bg-slate-800/50 rounded-xl p-3 mb-4 border border-slate-700/60 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          {activeTab === 'fixed' ? (
            <span>
              선택한 숫자는 생성되는 <strong className="text-emerald-400">모든 5개 게임에 기본 포함</strong>됩니다. (최대 5개)
            </span>
          ) : (
            <span>
              선택한 숫자는 추첨 리스트(1~45)에서 <strong className="text-rose-400">완전히 제거</strong>됩니다. (최대 10개)
            </span>
          )}
        </div>

        {/* Selected List Pills */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {activeTab === 'fixed' && (
            <div className="flex items-center gap-1">
              <span className="text-slate-400">고정수:</span>
              {fixedNumbers.length === 0 ? (
                <span className="text-slate-500 font-medium">없음</span>
              ) : (
                fixedNumbers.map(num => (
                  <LottoBall key={num} number={num} size="sm" isFixed onClick={() => handleNumberClick(num)} />
                ))
              )}
            </div>
          )}

          {activeTab === 'excluded' && (
            <div className="flex items-center gap-1">
              <span className="text-slate-400">제외수:</span>
              {excludedNumbers.length === 0 ? (
                <span className="text-slate-500 font-medium">없음</span>
              ) : (
                excludedNumbers.map(num => (
                  <LottoBall key={num} number={num} size="sm" isExcluded onClick={() => handleNumberClick(num)} />
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* 1-45 Number Interactive Grid */}
      <div className="grid grid-cols-5 sm:grid-cols-9 md:grid-cols-9 gap-2 md:gap-2.5">
        {Array.from({ length: 45 }, (_, i) => i + 1).map(num => {
          const isFixed = fixedNumbers.includes(num);
          const isExcluded = excludedNumbers.includes(num);
          const freqCount = countsMap[num] || 0;
          const colorInfo = getBallColorInfo(num);

          return (
            <button
              key={num}
              onClick={() => handleNumberClick(num)}
              className={`relative py-2.5 px-1 rounded-xl flex flex-col items-center justify-center transition-all duration-150 border ${
                isFixed
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 ring-2 ring-emerald-400/50 scale-105 shadow-md shadow-emerald-500/20'
                  : isExcluded
                  ? 'bg-rose-500/10 border-rose-500/40 text-rose-400/50 opacity-40 scale-95'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-xs mb-1 ${colorInfo.bgClass}`}
              >
                {num}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                {freqCount}회
              </span>

              {/* Status Badges */}
              {isFixed && (
                <span className="absolute -top-1 -right-1 bg-emerald-400 text-slate-950 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-black shadow">
                  ★
                </span>
              )}
              {isExcluded && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-black shadow">
                  ✕
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
