export type Status = "idle" | "launching" | "ingame" | "disconnected";

export type Account = {
  id: number;
  display: string;
  username: string;
  robux: number;
  status: Status;
  ramMb: number;
  color: string;
};

export type Game = {
  id: number;
  name: string;
  creator: string;
  playing: number;
  maxPlayers: number;
  placeId: string;
  gradient: string;
};

export type Team = { id: number; name: string; gameId: number; accountIds: number[] };

export type LogItem = { id: number; time: string; text: string; tone: "info" | "ok" | "warn" };

export type View = "beranda" | "live" | "akun" | "tim" | "afk" | "pengaturan";

export const games: Game[] = [
  { id: 1, name: "Anime Pixel Legends", creator: "FairsGames", playing: 1127011, maxPlayers: 24, placeId: "127888232241302", gradient: "from-violet-400 to-fuchsia-400" },
  { id: 2, name: "Grow a Garden", creator: "The Garden Game", playing: 842310, maxPlayers: 6, placeId: "126884695634066", gradient: "from-emerald-400 to-lime-300" },
  { id: 3, name: "Pet Simulator 99", creator: "BIG Games", playing: 120540, maxPlayers: 12, placeId: "8737899170", gradient: "from-sky-400 to-cyan-300" },
  { id: 4, name: "Blox Fruits", creator: "Gamer Robot Inc", playing: 410221, maxPlayers: 12, placeId: "2753915549", gradient: "from-orange-400 to-amber-300" },
];

const colors = ["bg-emerald-500", "bg-sky-500", "bg-violet-500", "bg-amber-500", "bg-rose-500", "bg-teal-500"];

export const initialAccounts: Account[] = [
  ["Kuro", "kuropusing", 498],
  ["SiManis", "namakukuro", 0],
  ["Alt Farm 1", "difa_alt01", 120],
  ["Alt Farm 2", "difa_alt02", 35],
  ["Storage", "difa_storage", 2310],
  ["Alt Farm 3", "difa_alt03", 0],
].map(([display, username, robux], i) => ({
  id: i + 1,
  display: display as string,
  username: username as string,
  robux: robux as number,
  status: "idle" as Status,
  ramMb: 0,
  color: colors[i % colors.length],
}));

export const initialTeams: Team[] = [
  { id: 1, name: "Farming Malam", gameId: 1, accountIds: [1, 2] },
  { id: 2, name: "Alt Garden", gameId: 2, accountIds: [3, 4, 6] },
];

export const statusLabel: Record<Status, string> = {
  idle: "Offline",
  launching: "Membuka…",
  ingame: "Dalam game",
  disconnected: "Terputus",
};

export const formatNumber = (n: number) => n.toLocaleString("id-ID");
