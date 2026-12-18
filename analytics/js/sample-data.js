// 試作用サンプルデータ。実データ接続時はここをAPI取得に置き換える。
export const CIRCLE = {
  name: "岡山ピックルボールサークルふわっと",
  month: "2026年12月",
  practices: 4,
  matches: 18,
  members: 12,
};

export const MEMBERS = [
  { id: "kei", name: "ケイ", attendance: 4, winRate: 62, errorRate: 18, strength: "ドロップ", weakness: "バックハンドボレー" },
  { id: "billy", name: "ビリー", attendance: 4, winRate: 55, errorRate: 21, strength: "ドライブ", weakness: "リセット" },
  { id: "teru", name: "てる", attendance: 3, winRate: 58, errorRate: 16, strength: "ディンク", weakness: "ロブ処理" },
  { id: "manaka", name: "まなか", attendance: 3, winRate: 51, errorRate: 23, strength: "サーブ", weakness: "真ん中の判断" },
  { id: "yuichi", name: "ゆういち", attendance: 2, winRate: 47, errorRate: 25, strength: "スマッシュ", weakness: "サードショット" },
];

export const PAIRS = [
  { a: "ケイ", b: "ビリー", matches: 6, winRate: 67, centerCover: 82, overlap: 9 },
  { a: "てる", b: "まなか", matches: 5, winRate: 60, centerCover: 74, overlap: 14 },
  { a: "ケイ", b: "てる", matches: 4, winRate: 50, centerCover: 71, overlap: 18 },
  { a: "ビリー", b: "ゆういち", matches: 3, winRate: 33, centerCover: 58, overlap: 26 },
];

export const MATCH = {
  date: "2026-12-13",
  venue: "ジップアリーナ岡山",
  teamA: ["ケイ", "ビリー"],
  teamB: ["てる", "まなか"],
  score: "11-8",
  rallies: [
    { t: "00:12", shots: 14, winner: "A", lastShot: "ディンク", note: "真ん中をケイがカバー" },
    { t: "01:03", shots: 6, winner: "B", lastShot: "ドライブ", note: "バックハンドボレーが浮いた" },
    { t: "01:47", shots: 22, winner: "A", lastShot: "リセット", note: "長いラリーを制した" },
    { t: "02:31", shots: 4, winner: "B", lastShot: "サーブ", note: "リターンがネット" },
    { t: "03:15", shots: 11, winner: "A", lastShot: "スマッシュ", note: "浅いロブを深く叩いた" },
  ],
  shotStats: [
    { shot: "ディンク", rate: 34, success: 81 },
    { shot: "ドライブ", rate: 22, success: 64 },
    { shot: "ドロップ", rate: 18, success: 72 },
    { shot: "リセット", rate: 14, success: 58 },
    { shot: "ボレー", rate: 12, success: 77 },
  ],
  insight: {
    good: "リターン成功率が高く、サードショット後の前進が速い",
    issue: "真ん中の球で2人が一瞬迷う場面が3回。声かけを増やすと失点が減る",
  },
};

export const PRACTICE_PLAN = [
  { theme: "真ん中カバーの声かけ", reason: "ペア全体でセンターの取りこぼし率が高い", drill: "センター限定ディンク＋コール必須" },
  { theme: "リセットの安定", reason: "リセット成功率が全ショット中最低（58%）", drill: "キッチン前フィードからリセット10本×3" },
  { theme: "バックハンドボレー", reason: "浮いたボレーからの失点が多い", drill: "壁打ちボレー＋チキンウィング対策" },
];
