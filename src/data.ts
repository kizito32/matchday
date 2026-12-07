export type Kind = 'career' | 'secret';

export interface Achievement {
  id: string;
  kind: Kind;
  title: string;
  text: string;
  hint?: string;
}

// Career achievements are real and start unlocked. Secret ones unlock by playing with the page.
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'cert', kind: 'career', title: 'Certified', text: 'Microsoft Azure certified.' },
  { id: 'green-build', kind: 'career', title: 'Green Build', text: '27 Karate scenarios and 5 Playwright tests, all passing in CI.' },
  { id: 'module', kind: 'career', title: 'Module Master', text: 'Terraform Azure Service Bus module, v1.0.0, 46 tests.' },
  { id: 'ship', kind: 'career', title: 'Ship It', text: 'Portfolio live on GitHub Pages.' },
  { id: 'press-start', kind: 'secret', title: 'Insert Coin', text: 'Pressed start.', hint: 'Press start on the loading screen.' },
  { id: 'loop', kind: 'secret', title: 'On Beat', text: 'Played a beat in the sound booth.', hint: 'Make some noise.' },
  { id: 'tactician', kind: 'secret', title: 'The Gaffer', text: 'Inspected a player on the tactics board.', hint: 'Check the lineup.' },
  { id: 'goal', kind: 'secret', title: 'Back of the Net', text: 'Scored a penalty.', hint: 'Take a penalty.' },
  { id: 'king', kind: 'secret', title: 'Penalty King', text: 'Scored all five penalties.', hint: 'Five from five.' },
  { id: 'konami', kind: 'secret', title: 'Old School', text: 'Entered the code.', hint: 'Up, up, down, down...' },
  { id: 'full-time', kind: 'secret', title: 'Final Whistle', text: 'Scrolled to full time.', hint: 'Go all the way down.' },
];

export const START_UNLOCKED = ACHIEVEMENTS.filter((a) => a.kind === 'career').map((a) => a.id);

export interface Player {
  no: number;
  role: string;
  skill: string;
  note: string;
  x: number;
  y: number;
}

// Positions are in SVG pitch units (1000 x 640), attacking left to right.
export const PLAYERS: Player[] = [
  { no: 1, role: 'GK', skill: 'Terraform', note: 'Infrastructure as code. Last line of defence, and it never lets a manual change in.', x: 95, y: 320 },
  { no: 2, role: 'RB', skill: 'Azure', note: 'Cloud platform work: messaging, identity, networking and the boring bits that keep things up.', x: 250, y: 535 },
  { no: 5, role: 'CB', skill: 'Docker', note: 'If it runs in a container it runs anywhere. Mostly.', x: 225, y: 385 },
  { no: 4, role: 'CB', skill: 'GitHub Actions', note: 'Every project here is built, tested and shipped by a pipeline. Including this page.', x: 225, y: 255 },
  { no: 3, role: 'LB', skill: 'Karate', note: 'API test automation. 27 scenarios against a SOAP and REST pipeline.', x: 250, y: 105 },
  { no: 6, role: 'CDM', skill: 'Playwright', note: 'Browser tests that break things on purpose so users do not have to.', x: 430, y: 320 },
  { no: 8, role: 'CM', skill: 'Spring Boot', note: 'The backbone of the test harness and the plan for a certain school app.', x: 545, y: 175 },
  { no: 10, role: 'CM', skill: 'Java', note: 'Years of enterprise Java. Reads stack traces for fun.', x: 545, y: 465 },
  { no: 7, role: 'RW', skill: 'React', note: 'Where the interface lives. This whole page is React and a lot of motion.', x: 800, y: 535 },
  { no: 9, role: 'ST', skill: 'TypeScript', note: 'Finishes the job. Types catch the mistakes before the crowd sees them.', x: 840, y: 320 },
  { no: 11, role: 'LW', skill: 'Applied AI', note: 'Using AI to build faster, and building tests for software that uses AI.', x: 800, y: 105 },
];

export interface Preset {
  name: string;
  bpm: number;
  // Rows: kick, snare, hat, bass. 16 steps each. x = on.
  grid: [string, string, string, string];
}

export const PRESETS: Preset[] = [
  { name: 'AMAPIANO', bpm: 112, grid: ['x...x...x...x...', '....x.......x..x', '..x...x...x...x.', 'x..x..x...x..x..'] },
  { name: 'HOUSE', bpm: 124, grid: ['x...x...x...x...', '....x.......x...', '..x...x...x...x.', '..x...x...x...x.'] },
  { name: 'BOOM BAP', bpm: 90, grid: ['x.....x...x.....', '....x.......x...', 'x.x.x.x.x.x.x.x.', 'x.....x.........'] },
];

export const TRACKS = ['KICK', 'SNARE', 'HAT', 'BASS'] as const;

// Self-rated and just for fun. Edit freely.
export const ATTRS: { name: string; value: number }[] = [
  { name: 'Test Automation', value: 92 },
  { name: 'Cloud', value: 85 },
  { name: 'Backend', value: 80 },
  { name: 'Applied AI', value: 75 },
  { name: 'Frontend', value: 66 },
];

export const LINKS = [
  { label: 'GitHub', href: 'https://github.com/Kizito32', note: 'All the code' },
  { label: 'Portfolio', href: 'https://kizito32.github.io', note: 'The serious one' },
  { label: 'Test harness', href: 'https://github.com/Kizito32/document-workflow-test-harness', note: 'Karate + Playwright' },
  { label: 'Terraform module', href: 'https://github.com/Kizito32/terraform-azurerm-service-bus', note: 'Azure Service Bus' },
];

export const MARQUEE = ['MUSIC', 'FOOTBALL', 'GAMING', 'CODE', 'JOBURG', 'NO. 10'];
