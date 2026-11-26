export type Random = () => number;

/** Random integer in [min, max]. */
export function between(min: number, max: number, random: Random = Math.random) {
  return Math.round(min + random() * (max - min));
}
