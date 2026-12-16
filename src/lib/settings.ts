export type Settings = {
  antiAfk: boolean;
  afkMethod: "lompat" | "gerak" | "klik";
  afkInterval: number;
  autoRejoin: boolean;
  autoClick: boolean;
  sleepMode: boolean;
  periodicRestart: boolean;
  restartHours: number;
  discord: boolean;
  webhook: string;
  fpsCap: number;
  lowGraphics: boolean;
  muteAudio: boolean;
  multiRoblox: boolean;
  startWithWindows: boolean;
  minimizeToTray: boolean;
  language: "id" | "en";
};

export const defaultSettings: Settings = {
  antiAfk: true,
  afkMethod: "lompat",
  afkInterval: 15,
  autoRejoin: true,
  autoClick: false,
  sleepMode: false,
  periodicRestart: false,
  restartHours: 6,
  discord: false,
  webhook: "",
  fpsCap: 15,
  lowGraphics: true,
  muteAudio: true,
  multiRoblox: true,
  startWithWindows: false,
  minimizeToTray: true,
  language: "id",
};
