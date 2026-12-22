// Higher score first, then faster time. Exact ties share a rank (1, 1, 3).
export function rankResults(rows) {
  const sorted = [...rows].sort((a, b) => b.score - a.score || a.seconds - b.seconds)
  let rank = 0
  return sorted.map((row, i) => {
    const prev = sorted[i - 1]
    if (!prev || prev.score !== row.score || prev.seconds !== row.seconds) rank = i + 1
    return { ...row, rank }
  })
}
