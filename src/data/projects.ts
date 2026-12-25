/**
 * Single source of truth for project listings, downloads, and project pages.
 * All user-facing facts must be verified against public sources.
 * lastVerified: 2026-12-25 (supervisor-verified).
 */
export type ProjectStatus =
  | 'development'
  | 'alpha'
  | 'experimental'
  | 'bootstrap'
  | 'draft'
  | 'released';

export type ProjectCategory = 'replay' | 'related';

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  series: 'RePlay' | 'Related';
  /** Public-facing status label. */
  status: ProjectStatus;
  statusLabel: { en: string; ja: string };
  visibility: 'public';
  repoUrl: string;
  releaseUrl?: string;
  docsUrl?: string;
  /** License as it should be displayed. Use "under-consideration" for pending. */
  license: string;
  licenseNote?: { en: string; ja: string };
  featured: boolean;
  languages: string[];
  lastVerified: string;
  summary: { en: string; ja: string };
  /** Short note for downloads/compat pages when no release exists. */
  releaseNote?: { en: string; ja: string };
}

export const projects: Project[] = [
  {
    id: 'replay3do',
    name: 'RePlay3DO',
    category: 'replay',
    series: 'RePlay',
    status: 'alpha',
    statusLabel: { en: 'Early alpha', ja: '初期アルファ' },
    visibility: 'public',
    repoUrl: 'https://github.com/mao2009/RePlay3DO',
    license: 'under-consideration',
    licenseNote: {
      en: 'License not yet selected. See the repository for the current status.',
      ja: 'ライセンスは未選定です。最新の状況はリポジトリを参照してください。',
    },
    featured: false,
    languages: ['Rust'],
    lastVerified: '2026-12-25',
    summary: {
      en: 'A 3DO emulator written in Rust. Early alpha (v0.1.0-alpha.1). No commercial game has been verified to boot.',
      ja: 'Rustで書かれた3DOエミュレーター。初期アルファ（v0.1.0-alpha.1）。市販ゲームの起動は確認されていません。',
    },
    releaseNote: {
      en: 'No GitHub Release yet. Source is available in the repository.',
      ja: 'GitHub Releaseはまだありません。ソースコードはリポジトリで公開されています。',
    },
  },
  {
    id: 'oss-3do-bios',
    name: 'oss-3do-bios',
    category: 'replay',
    series: 'RePlay',
    status: 'development',
    statusLabel: { en: 'In development', ja: '開発中' },
    visibility: 'public',
    repoUrl: 'https://github.com/mao2009/oss-3do-bios',
    docsUrl: 'https://github.com/mao2009/oss-3do-bios/blob/main/docs/STATUS.md',
    license: 'MIT',
    featured: true,
    languages: ['C', 'Assembly'],
    lastVerified: '2026-12-25',
    summary: {
      en: 'An independent, MIT-licensed 3DO boot ROM. Not OS/Portfolio. No RSA gate by design. No proprietary BIOS included.',
      ja: '独立して実装されたMITライセンスの3DOブートROM。OS/Portfolioではありません。設計上RSAゲートなし。プロプライエタリBIOSは同梱していません。',
    },
    releaseNote: {
      en: 'No GitHub Release yet. Build from source (arm-none-eabi-gcc, make).',
      ja: 'GitHub Releaseはまだありません。ソースからビルドできます（arm-none-eabi-gcc、make）。',
    },
  },
  {
    id: 'oss-pce-cd-bios',
    name: 'oss-pce-cd-bios',
    category: 'replay',
    series: 'RePlay',
    status: 'experimental',
    statusLabel: { en: 'Experimental / WIP', ja: '実験的 / WIP' },
    visibility: 'public',
    repoUrl: 'https://github.com/mao2009/oss-pce-cd-bios',
    license: 'MIT',
    featured: false,
    languages: ['Assembly', 'C'],
    lastVerified: '2026-12-25',
    summary: {
      en: 'A PC Engine CD BIOS replacement. Work in progress and not a usable replacement yet. Release is blocked by project criteria.',
      ja: 'PC Engine CD BIOSの置き換え実装。開発中であり、まだ実用的な置き換えではありません。プロジェクト基準によりリリースはブロックされています。',
    },
    releaseNote: {
      en: 'No release. Not a usable BIOS replacement at this time.',
      ja: 'リリースはありません。現時点では実用的なBIOS置き換えではありません。',
    },
  },
  {
    id: 'biosdevkit',
    name: 'BiosDevKit',
    category: 'related',
    series: 'Related',
    status: 'bootstrap',
    statusLabel: { en: 'Early bootstrap', ja: '初期ブートストラップ' },
    visibility: 'public',
    repoUrl: 'https://github.com/mao2009/BiosDevKit',
    license: 'MIT',
    featured: false,
    languages: ['C', 'Shell'],
    lastVerified: '2026-12-25',
    summary: {
      en: 'A BIOS development and compatibility testing toolkit. Early bootstrap with no compatibility claims.',
      ja: 'BIOS開発・互換性テスト用ツールキット。初期ブートストラップ段階で、互換性に関する主張はありません。',
    },
    releaseNote: {
      en: 'No release yet.',
      ja: 'リリースはまだありません。',
    },
  },
  {
    id: 'opendumper',
    name: 'OpenDumper',
    category: 'related',
    series: 'Related',
    status: 'released',
    statusLabel: { en: 'v0.1.0 released', ja: 'v0.1.0 リリース済み' },
    visibility: 'public',
    repoUrl: 'https://github.com/mao2009/OpenDumper',
    releaseUrl: 'https://github.com/mao2009/OpenDumper/releases/tag/v0.1.0',
    license: 'MIT',
    featured: false,
    languages: ['Python'],
    lastVerified: '2026-12-25',
    summary: {
      en: 'An optical disc preservation CLI (Linux, via cdrdao). v0.1.0 released on 2026-12-21.',
      ja: '光学ディスク保存のためのCLI（Linux、cdrdao使用）。2026-12-21にv0.1.0を公開。',
    },
  },
  {
    id: 'zmd-rs',
    name: 'zmd-rs',
    category: 'related',
    series: 'Related',
    status: 'draft',
    statusLabel: { en: 'Draft implementation', ja: 'ドラフト実装' },
    visibility: 'public',
    repoUrl: 'https://github.com/mao2009/zmd-rs',
    license: 'MIT',
    featured: false,
    languages: ['Rust'],
    lastVerified: '2026-12-25',
    summary: {
      en: 'Rust reference implementation of ZMD (Zoned Media Descriptor), implementing ZMD draft 0.1.0-draft. Not ratified as 1.0.',
      ja: 'ZMD（Zoned Media Descriptor）のRustリファレンス実装。ZMD draft 0.1.0-draftを実装。1.0として批准済みではありません。',
    },
    releaseNote: {
      en: 'No GitHub Release verified. See repository for source.',
      ja: 'GitHub Releaseは確認されていません。ソースはリポジトリを参照してください。',
    },
  },
  {
    id: 'zmd-spec',
    name: 'zmd-spec',
    category: 'related',
    series: 'Related',
    status: 'draft',
    statusLabel: { en: 'Draft spec', ja: 'ドラフト仕様' },
    visibility: 'public',
    repoUrl: 'https://github.com/mao2009/zmd-spec',
    license: 'MIT',
    featured: false,
    languages: ['Markdown'],
    lastVerified: '2026-12-25',
    summary: {
      en: 'Draft specification for ZMD (Zoned Media Descriptor). Not ratified as 1.0.',
      ja: 'ZMD（Zoned Media Descriptor）のドラフト仕様。1.0として批准済みではありません。',
    },
    releaseNote: {
      en: 'No release. Draft specification in the repository.',
      ja: 'リリースはありません。ドラフト仕様はリポジトリにあります。',
    },
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getFeaturedProject(): Project {
  const featured = projects.find((p) => p.featured);
  if (!featured) throw new Error('No featured project configured');
  return featured;
}

export function getReplayProjects(): Project[] {
  return projects.filter((p) => p.category === 'replay');
}

export function getRelatedProjects(): Project[] {
  return projects.filter((p) => p.category === 'related');
}

export function getReleasedProjects(): Project[] {
  return projects.filter((p) => p.status === 'released' && p.releaseUrl);
}
