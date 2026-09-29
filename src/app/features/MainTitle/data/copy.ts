// All user-facing strings of the Main Title view in one place.

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

function numberWord(n: number): string {
  return NUMBER_WORDS[n] ?? String(n);
}

export const BRAND = {
  name: "Dollar Store",
  tagline: "Premium tools, accessible price",
} as const;

export const TITLE_COPY = {
  preTitle: (count: number) => `A family of ${numberWord(count)} apps`,
  sceneName: "Main title",
  starring: "Starring",
  roll: "Roll the trailer",
  rollHint: "or pick a star — every app is one click away",
} as const;

export const STAGE_COPY = {
  live: { name: "Now showing", short: "Now showing" },
  pre: { name: "Pre-production", short: "Pre-prod" },
  shooting: { name: "Principal photography", short: "Shooting" },
  post: { name: "Post-production", short: "Post" },
} as const;

export const CREDITS_COPY = {
  picture: "picture",
  nowShowing: "Now showing",
  featured: "Featured",
  featuring: "Featuring",
  builtWith: "Built with",
  status: "Production status",
  seeAlso: "See also",
  released: "Released — open it today",
  inTheCan: (pct: number) => `${pct}% in the can`,
  filmLabel: (live: boolean, pct: number) => (live ? "Released" : `${pct} percent complete`),
  launch: (name: string) => `Launch ${name}`,
} as const;

export const TIMELINE_COPY = {
  label: "Timeline: every scene is one clip",
  play: "Play trailer",
  pause: "Pause",
  playAria: "Play the trailer",
  pauseAria: "Pause the trailer",
  prev: "Previous scene",
  next: "Next scene",
  timecode: "Timecode",
  live: "LIVE",
} as const;

export const CHROME_COPY = {
  slate: "Current scene",
  soundOn: "Sound on",
  soundOff: "Sound off",
  soundOnAria: "Sound on. Turn sound off",
  soundOffAria: "Sound off. Turn sound on",
  skipIntro: "Skip intro",
} as const;
