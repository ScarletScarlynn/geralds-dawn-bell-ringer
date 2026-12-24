export const BELL_COUNT = 3;
export const DEFAULT_ORDER = [0, 1, 2];

export const RING_RESULT = Object.freeze({
  CORRECT: 'correct',
  CLONK: 'clonk',
  FINISHED: 'finished',
});

export function createBellState(order = DEFAULT_ORDER) {
  if (!Array.isArray(order) || order.length === 0) {
    throw new Error('bell order must be a non-empty array');
  }
  return {
    order: [...order],
    step: 0,
    finished: false,
    clonks: 0,
    bumps: 0,
    rings: 0,
  };
}

export function getNextBell(state) {
  if (!state || state.finished) return null;
  return state.order[state.step] ?? null;
}

export function isCorrectRing(state, bell) {
  return !state.finished && bell === getNextBell(state);
}

export function ringBell(state, bell) {
  if (state.finished) {
    return {
      state,
      result: RING_RESULT.FINISHED,
      finished: true,
    };
  }
  const expected = state.order[state.step];
  if (bell === expected) {
    const step = state.step + 1;
    const finished = step >= state.order.length;
    return {
      state: {
        ...state,
        step,
        finished,
        rings: state.rings + 1,
      },
      result: RING_RESULT.CORRECT,
      finished,
    };
  }
  return {
    state: {
      ...state,
      clonks: state.clonks + 1,
    },
    result: RING_RESULT.CLONK,
    finished: false,
  };
}

export function recordRopeBump(state, bell = null) {
  return {
    ...state,
    bumps: state.bumps + 1,
    lastBumpBell: bell,
  };
}
