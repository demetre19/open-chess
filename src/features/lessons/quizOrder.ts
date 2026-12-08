/**
 * The order a quiz's options are shown in: shuffled, so the right answer's place never gives it
 * away (authored quizzes put it first almost every time). Deterministic per `seed`, so a re-render
 * keeps the order and a new attempt (a new seed) gets a new one. Returns the original indices.
 */
export function optionOrder(n: number, seed: string): number[] {
  // FNV-1a over the seed, then a small xorshift: plenty for shuffling three or four options
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
  const next = () => {
    h ^= h << 13
    h ^= h >>> 17
    h ^= h << 5
    return (h >>> 0) / 4294967296
  }
  const out = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** The labels in shown order, each with its original index (what the answer is checked against). */
export function shuffled<T>(labels: T[], seed: string): [T, number][] {
  return optionOrder(labels.length, seed).map((i) => [labels[i], i])
}
