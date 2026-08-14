import React from 'react';
import { getBallColorInfo } from '../utils/lottoGenerator';

export default function LottoBall({
  number,
  size = 'md',
  isFixed = false,
  isExcluded = false,
  isBonus = false,
  onClick,
  className = '',
}) {
  const colorInfo = getBallColorInfo(number);

  const sizeClasses = {
    sm: 'w-7 h-7 text-xs font-bold',
    md: 'w-9 h-9 text-sm font-extrabold',
    lg: 'w-11 h-11 text-base font-extrabold',
    xl: 'w-14 h-14 text-xl font-black',
  };

  return (
    <div
      onClick={onClick}
      className={`relative inline-flex items-center justify-center rounded-full transition-all duration-200 select-none cursor-pointer ${
        sizeClasses[size] || sizeClasses.md
      } ${colorInfo.bgClass} ${
        isExcluded ? 'opacity-30 grayscale scale-90 ring-2 ring-red-500/50' : ''
      } ${isFixed ? 'ring-4 ring-emerald-400 scale-105 shadow-emerald-400/40 shadow-lg' : ''} ${className}`}
      title={`${number}번 (${colorInfo.label})${isFixed ? ' [고정수]' : ''}${isExcluded ? ' [제외수]' : ''}`}
    >
      <span>{number}</span>

      {/* Badges */}
      {isFixed && (
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[9px] font-black border border-slate-900 shadow">
          ★
        </span>
      )}
      {isExcluded && (
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-600 text-white rounded-full flex items-center justify-center text-[9px] font-black border border-slate-900 shadow">
          ✕
        </span>
      )}
      {isBonus && (
        <span className="absolute -bottom-1 bg-amber-500 text-slate-950 px-1 py-0.2 rounded text-[8px] font-black border border-slate-900 shadow">
          보너스
        </span>
      )}
    </div>
  );
}
