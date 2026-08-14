import React from 'react';
import { HelpCircle, Sliders, CheckSquare, ShieldAlert } from 'lucide-react';

export default function AlgorithmGuide() {
  return (
    <div className="w-full glass-card rounded-2xl p-4 md:p-6 mb-6 shadow-xl border border-slate-700/50">
      <h2 className="text-lg md:text-xl font-black text-white flex items-center gap-2 mb-3">
        <HelpCircle className="w-5 h-5 text-amber-400" />
        <span>가중치 추첨 알고리즘 동작 원리</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        {/* Step 1 */}
        <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
          <div className="font-extrabold text-amber-400 mb-1 flex items-center gap-1">
            <Sliders className="w-4 h-4" /> 1. 가중치(Weight) 계산
          </div>
          <p className="text-slate-300 leading-relaxed">
            최근 회차(20~50회) 동안 각 번호가 나온 횟수<code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded ml-1">Count(n)</code>에 가중치 베이스(1.0)를 더해 당첨 확률을 부여합니다.
          </p>
          <div className="mt-2 text-[11px] font-mono bg-slate-950/80 p-2 rounded text-amber-300 border border-slate-800">
            Weight(n) = Count(n) + BaseWeight
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
          <div className="font-extrabold text-emerald-400 mb-1 flex items-center gap-1">
            <CheckSquare className="w-4 h-4" /> 2. 고정수 / 제외수 필터
          </div>
          <p className="text-slate-300 leading-relaxed">
            <strong className="text-emerald-400">고정수(최대 5개)</strong>는 게임에 미리 배치되고, <strong className="text-rose-400">제외수(최대 10개)</strong>는 1~45 후보 리스트에서 완벽히 삭제된 후 남은 자리를 추첨합니다.
          </p>
        </div>

        {/* Step 3 */}
        <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
          <div className="font-extrabold text-sky-400 mb-1 flex items-center gap-1">
            <ShieldAlert className="w-4 h-4" /> 3. 비복원 가중 무작위 추출
          </div>
          <p className="text-slate-300 leading-relaxed">
            6개 숫자가 채워질 때까지 가중치 비율에 따라 중복 없이 무작위 뽑은 후, 각 게임(A~E)의 번호를 <strong className="text-white">오름차순 정렬</strong>하여 제공합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
