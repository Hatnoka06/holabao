export type Badge = { kind: 'streak' | 'words'; goal: number; earned: boolean }

/** SPEC 5.4: mốc chuỗi 7, 30, 100 ngày; 100, 500, 1.000 từ */
export const badges = (streak: number, words: number): Badge[] => [
  ...[7, 30, 100].map((goal) => ({ kind: 'streak' as const, goal, earned: streak >= goal })),
  ...[100, 500, 1000].map((goal) => ({ kind: 'words' as const, goal, earned: words >= goal })),
]
