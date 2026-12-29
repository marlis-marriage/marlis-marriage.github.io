export function validatePortrait(portrait, id) {
  if (portrait == null) return;
  const keys = ['x', 'y', 'width', 'height'];
  if (typeof portrait !== 'object' || Array.isArray(portrait)
    || keys.some((key) => typeof portrait[key] !== 'number' || !Number.isFinite(portrait[key]))
    || portrait.x < 0 || portrait.y < 0 || portrait.width <= 0 || portrait.height <= 0
    || portrait.x + portrait.width > 100 || portrait.y + portrait.height > 100) {
    throw new Error(`Invalid portrait coordinates for contributor ${id}`);
  }
}
