/**
 * Weighted Random Sampling algorithm for Lotto 6/45
 * Formula: Weight(n) = Count(n) + Base Weight
 */

/**
 * Gets color class and name for a given lotto ball number (1-45)
 */
export function getBallColorInfo(num) {
  if (num >= 1 && num <= 10) {
    return {
      name: 'yellow',
      bgClass: 'lotto-ball-yellow',
      hex: '#FBC400',
      label: '1~10 (노랑)',
    };
  } else if (num >= 11 && num <= 20) {
    return {
      name: 'blue',
      bgClass: 'lotto-ball-blue',
      hex: '#69C8F2',
      label: '11~20 (파랑)',
    };
  } else if (num >= 21 && num <= 30) {
    return {
      name: 'red',
      bgClass: 'lotto-ball-red',
      hex: '#FF7272',
      label: '21~30 (빨강)',
    };
  } else if (num >= 31 && num <= 40) {
    return {
      name: 'gray',
      bgClass: 'lotto-ball-gray',
      hex: '#AAAAAA',
      label: '31~40 (회색)',
    };
  } else if (num >= 41 && num <= 45) {
    return {
      name: 'green',
      bgClass: 'lotto-ball-green',
      hex: '#B0D840',
      label: '41~45 (초록)',
    };
  }
  return {
    name: 'default',
    bgClass: 'bg-slate-700 text-white',
    hex: '#64748B',
    label: '기타',
  };
}

/**
 * Weighted random sample one number from candidate pool
 */
function weightedSampleOne(candidates, weightsMap) {
  const totalWeight = candidates.reduce((sum, num) => sum + (weightsMap[num] || 1), 0);
  if (totalWeight <= 0) {
    // Fallback uniform selection if weights are zero
    const idx = Math.floor(Math.random() * candidates.length);
    return candidates[idx];
  }

  let randomVal = Math.random() * totalWeight;
  for (const num of candidates) {
    const w = weightsMap[num] || 1;
    if (randomVal < w) {
      return num;
    }
    randomVal -= w;
  }
  return candidates[candidates.length - 1];
}

/**
 * Generate 1 single game (6 sorted numbers)
 * @param {Object} countsMap - Map of number -> frequency count
 * @param {Array<number>} fixedNumbers - Numbers that MUST be included (max 5)
 * @param {Array<number>} excludedNumbers - Numbers that MUST be excluded (max 10)
 * @param {number} baseWeight - Base weight added to frequency count (default 1)
 */
export function generateSingleGame(countsMap = {}, fixedNumbers = [], excludedNumbers = [], baseWeight = 1) {
  const selected = new Set(fixedNumbers.slice(0, 5));
  const excluded = new Set(excludedNumbers.slice(0, 10));

  // Build weights array for 1-45
  const weightsMap = {};
  for (let i = 1; i <= 45; i++) {
    const count = countsMap[i] || 0;
    weightsMap[i] = Math.max(0.1, count + baseWeight);
  }

  // Pool of candidate numbers (1..45 minus selected fixed numbers minus excluded numbers)
  let candidatePool = [];
  for (let i = 1; i <= 45; i++) {
    if (!selected.has(i) && !excluded.has(i)) {
      candidatePool.push(i);
    }
  }

  // Draw remaining numbers until we reach 6 numbers
  while (selected.size < 6 && candidatePool.length > 0) {
    const picked = weightedSampleOne(candidatePool, weightsMap);
    selected.add(picked);
    candidatePool = candidatePool.filter(n => n !== picked);
  }

  // If candidate pool was exhausted (e.g. extreme exclusions), fallback to any available 1..45
  if (selected.size < 6) {
    for (let i = 1; i <= 45; i++) {
      if (!selected.has(i) && !excluded.has(i)) {
        selected.add(i);
      }
      if (selected.size === 6) break;
    }
  }

  const result = Array.from(selected);
  result.sort((a, b) => a - b);
  return result;
}

/**
 * Generate 5 games (Sets A, B, C, D, E)
 */
export function generateFiveGames(countsMap = {}, fixedNumbers = [], excludedNumbers = [], baseWeight = 1) {
  const gameLabels = ['A', 'B', 'C', 'D', 'E'];
  const games = gameLabels.map(label => {
    return {
      label,
      numbers: generateSingleGame(countsMap, fixedNumbers, excludedNumbers, baseWeight),
    };
  });
  return games;
}

/**
 * Formats games for clipboard text
 */
export function formatGamesForClipboard(games, drawNo) {
  let text = `[로또 6/45 통계 기반 가중치 추첨 번호 (최근 ${drawNo || ''}회차 반영)]\n\n`;
  games.forEach(g => {
    const numStr = g.numbers.map(n => String(n).padStart(2, '0')).join(', ');
    text += `게임 ${g.label}: [ ${numStr} ]\n`;
  });
  text += `\n생성일시: ${new Date().toLocaleString('ko-KR')}\n행운을 빕니다! 🍀`;
  return text;
}
