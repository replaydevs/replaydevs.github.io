export interface NewsItem {
  id: string;
  date: string; // ISO date
  title: { en: string; ja: string };
  summary: { en: string; ja: string };
  link?: { href: string; label: { en: string; ja: string } };
}

export const news: NewsItem[] = [
  {
    id: 'site-phase1-dev',
    date: '2026-12-25',
    title: {
      en: 'RePlayDevs website Phase 1 is in development',
      ja: 'RePlayDevs ウェブサイト Phase 1 を開発中',
    },
    summary: {
      en: 'We are building the first public website for RePlayDevs, covering the RePlay series, related projects, downloads, and compatibility status.',
      ja: 'RePlayDevs の最初の公開ウェブサイトを構築しています。RePlayシリーズ、関連プロジェクト、ダウンロード、互換性状況を掲載します。',
    },
  },
  {
    id: 'opendumper-v0-1-0',
    date: '2026-12-21',
    title: {
      en: 'OpenDumper v0.1.0 released',
      ja: 'OpenDumper v0.1.0 を公開',
    },
    summary: {
      en: 'OpenDumper v0.1.0, an optical disc preservation CLI for Linux (via cdrdao), was released publicly.',
      ja: 'Linux向け光学ディスク保存CLI「OpenDumper」のv0.1.0を公開しました（cdrdaoを使用）。',
    },
    link: {
      href: 'https://github.com/mao2009/OpenDumper/releases/tag/v0.1.0',
      label: { en: 'View release', ja: 'リリースを見る' },
    },
  },
];

export function getLatestNews(count = 3): NewsItem[] {
  return [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
}
