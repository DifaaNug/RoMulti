export type Status = "idle" | "launching" | "ingame" | "disconnected";

export type Account = {
  id: number;
  display: string;
  username: string;
  userId: string;
  robux: number;
  status: Status;
  ramMb: number;
  since?: number;
};

export type Game = { id: number; name: string; creator: string; playing: number; maxPlayers: number; placeId: string };
export type Team = { id: number; name: string; gameId: number; accountIds: number[] };
export type LogItem = { id: number; time: string; text: string; tone: "info" | "ok" | "warn" };
export type View = "beranda" | "live" | "akun" | "tim" | "afk" | "pengaturan";

export const games: Game[] = [
  { id: 1, name: "Anime Pixel Legends", creator: "FairsGames", playing: 1127011, maxPlayers: 24, placeId: "127888232241302" },
  { id: 2, name: "Grow a Garden", creator: "The Garden Game", playing: 842310, maxPlayers: 6, placeId: "126884695634066" },
  { id: 3, name: "Pet Simulator 99", creator: "BIG Games", playing: 120540, maxPlayers: 12, placeId: "8737899170" },
  { id: 4, name: "Blox Fruits", creator: "Gamer Robot Inc", playing: 410221, maxPlayers: 12, placeId: "2753915549" },
];

export const initialAccounts: Account[] = [
  ["Kuro", "kuropusing", "14228", 498],
  ["SiManis", "namakukuro", "1168", 0],
  ["Alt Farm 1", "difa_alt01", "50231", 120],
  ["Alt Farm 2", "difa_alt02", "50232", 35],
  ["Storage", "difa_storage", "48817", 2310],
  ["Alt Farm 3", "difa_alt03", "50233", 0],
].map(([display, username, userId, robux], i) => ({
  id: i + 1,
  display: display as string,
  username: username as string,
  userId: userId as string,
  robux: robux as number,
  status: "idle" as Status,
  ramMb: 0,
}));

export const initialTeams: Team[] = [
  { id: 1, name: "Farming Malam", gameId: 1, accountIds: [1, 2] },
  { id: 2, name: "Alt Garden", gameId: 2, accountIds: [3, 4, 6] },
];

export const statusLabel: Record<Status, string> = {
  idle: "offline",
  launching: "membuka",
  ingame: "dalam game",
  disconnected: "terputus",
};

export const formatNumber = (n: number) => n.toLocaleString("id-ID");
export const formatDuration = (s: number) =>
  [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");
