export const RING_RESULT = {
  CORRECT: 'correct',
  CLONK: 'clonk',
};

export function createBellState(sequence = [0, 2, 1, 0, 2]) {
  return {
    sequence,
    current: 0,
    rung: [],
    wrongClonks: 0,
    ropeBumps: 0,
    sunriseRestarts: 0,
    done: false,
  };
}

export function nextBell(state) {
  if (state.done) return null;
  return state.sequence[state.current];
}

export function ringBell(state, bellId) {
  if (state.done) {
    return { state, result: null, finished: false };
  }
  const expected = state.sequence[state.current];
  if (bellId === expected) {
    const rung = [...state.rung, bellId];
    const current = state.current + 1;
    const done = current >= state.sequence.length;
    return {
      state: { ...state, rung, current, done },
      result: RING_RESULT.CORRECT,
      finished: done,
    };
  }
  return {
    state: { ...state, wrongClonks: state.wrongClonks + 1 },
    result: RING_RESULT.CLONK,
    finished: false,
  };
}

export function recordRopeBump(state) {
  return { ...state, ropeBumps: state.ropeBumps + 1 };
}

export function restartSunrise(state) {
  return {
    ...state,
    current: 0,
    rung: [],
    done: false,
    sunriseRestarts: state.sunriseRestarts + 1,
  };
}
