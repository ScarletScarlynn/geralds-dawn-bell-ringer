export function createGerald(width, height) {
  const radius = 26;
  const margin = 28;
  return {
    x: width / 2,
    vx: 0,
    wobble: 0,
    wobbleVel: 0,
    radius,
    floorY: height - 60,
    left: margin,
    right: width - margin,
  };
}

export function nudgeGerald(state, direction, strength = 1) {
  const force = 190 * strength;
  state.vx += direction * force;
  state.wobbleVel += direction * 2.1 * strength;
}

export function updateGerald(state, dt) {
  const step = Math.min(dt, 1 / 30);
  state.x += state.vx * step;

  if (state.x < state.left) {
    state.x = state.left;
    state.vx *= -0.25;
  } else if (state.x > state.right) {
    state.x = state.right;
    state.vx *= -0.25;
  }

  state.vx *= Math.exp(-3.4 * step);

  const wobbleStiffness = 42;
  const wobbleDamping = 6.5;
  state.wobbleVel += (-wobbleStiffness * state.wobble - wobbleDamping * state.wobbleVel) * step;
  state.wobble += state.wobbleVel * step;

  const maxWobble = 0.75;
  if (state.wobble > maxWobble) {
    state.wobble = maxWobble;
    state.wobbleVel *= -0.4;
  } else if (state.wobble < -maxWobble) {
    state.wobble = -maxWobble;
    state.wobbleVel *= -0.4;
  }

  return state;
}
