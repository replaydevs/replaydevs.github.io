export const languages = {
  en: 'English',
  ja: '日本語',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'site.name': 'RePlayDevs',
    'site.tagline': 'Preserve. Rebuild. RePlay.',
    'site.sub': 'Open-source technology for the future of retro gaming.',
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.downloads': 'Downloads',
    'nav.compatibility': 'Compatibility',
    'nav.news': 'News',
    'nav.roadmap': 'Roadmap',
    'nav.about': 'About',
    'nav.contributing': 'Contributing',
    'nav.license': 'License',
    'nav.main': 'Main navigation',
    'nav.language': 'Language',
    'nav.theme': 'Theme',
    'nav.themeToggle': 'Toggle color theme',
    'nav.skip': 'Skip to content',
    'nav.menuOpen': 'Open menu',
    'nav.menuClose': 'Close menu',
    'footer.tagline': 'Open-source technology for the future of retro gaming.',
    'footer.note': 'RePlayDevs builds original, open-source implementations. No copyrighted game assets are distributed on this site.',
    'footer.sections': 'Site',
    'footer.projects': 'Projects',
    'footer.community': 'Community',
    'home.hero.eyebrow': 'Open source / retro gaming',
    'home.hero.cta.projects': 'Explore projects',
    'home.hero.cta.featured': 'Featured: oss-3do-bios',
    'home.purpose.title': 'Why RePlayDevs',
    'home.purpose.body': 'Retro gaming deserves a future that is open, understandable, and buildable. RePlayDevs creates original open-source implementations — emulators, BIOS replacements, tools, and specs — so classic platforms can be preserved, studied, and played without relying on proprietary components.',
    'home.series.title': 'The RePlay series',
    'home.series.body': 'RePlay is our series of original reimplementations for classic platforms. Each project is built from public documentation and clean-room effort, with honest status reporting.',
    'home.featured.title': 'Featured project',
    'home.featured.label': 'Featured',
    'home.other.title': 'Other projects',
    'home.other.body': 'More projects across the RePlay series and related tools.',
    'home.news.title': 'Latest news',
    'home.news.all': 'All news',
    'home.join.title': 'Join / Contribute',
    'home.join.body': 'RePlayDevs is open source. You can contribute code, test on hardware or emulators, improve docs, or report issues.',
    'home.join.cta': 'How to contribute',
    'projects.title': 'Projects',
    'projects.lead': 'Open-source projects by RePlayDevs. Status is reported honestly; no compatibility is claimed without verification.',
    'projects.replay': 'RePlay series',
    'projects.related': 'Related projects & tools',
    'projects.related.note': 'Related projects are open-source tools in the same ecosystem. They are not claimed as part of the RePlay product line unless stated.',
    'project.status': 'Status',
    'project.license': 'License',
    'project.languages': 'Languages',
    'project.repo': 'Repository',
    'project.release': 'Release',
    'project.docs': 'Documentation',
    'project.lastVerified': 'Last verified',
    'project.back': 'All projects',
    'downloads.title': 'Downloads',
    'downloads.lead': 'Only real, publicly available releases are listed here. Projects without a release are shown as in development.',
    'downloads.available': 'Available downloads',
    'downloads.none': 'No downloadable release yet.',
    'downloads.noRelease': 'No release yet',
    'downloads.inDev': 'In development / no release yet',
    'downloads.sourceOnly': 'Source available in repository',
    'downloads.viewRepo': 'View repository',
    'downloads.viewRelease': 'View release',
    'compat.title': 'Compatibility',
    'compat.lead': 'Compatibility is reported with scoped, verifiable statements. "Not verified" means we have not confirmed it — not that it fails.',
    'compat.levels.title': 'Status levels',
    'compat.levels.unverified': 'Not verified',
    'compat.levels.unverified.desc': 'Not tested or not confirmed. No claim is made.',
    'compat.levels.builds': 'Builds',
    'compat.levels.builds.desc': 'The artifact builds from source in the documented environment.',
    'compat.levels.boots': 'Boots / observed',
    'compat.levels.boots.desc': 'Observed to boot or reach a specific point in a stated environment. Not a general compatibility claim.',
    'compat.levels.limited': 'Limited',
    'compat.levels.limited.desc': 'Works for specific scoped cases; known limitations apply.',
    'compat.perProject': 'Project status (scoped)',
    'news.title': 'News',
    'news.lead': 'Project updates and releases from RePlayDevs.',
    'news.readMore': 'Details',
    'news.empty': 'No news items yet.',
    'roadmap.title': 'Roadmap',
    'roadmap.lead': 'A general direction for RePlayDevs. This roadmap describes focus areas, not delivery dates.',
    'roadmap.note': 'No dates are promised. Priorities may change based on research, testing, and contributor capacity.',
    'about.title': 'About',
    'about.lead': 'RePlayDevs is an open-source effort to build original technology for the future of retro gaming.',
    'contributing.title': 'Contributing',
    'contributing.lead': 'Contributions are welcome. Keep changes small, verifiable, and respectful of project licenses and clean-room boundaries.',
    'license.title': 'License',
    'license.lead': 'License information for this website and the projects it describes.',
    'notFound.title': 'Page not found',
    'notFound.body': 'The page you requested does not exist or has moved.',
    'notFound.home': 'Go to home',
    'lang.switch': '日本語',
    'lang.switchLabel': 'Switch to Japanese',
    'lang.current': 'English',
  },
  ja: {
    'site.name': 'RePlayDevs',
    'site.tagline': 'Preserve. Rebuild. RePlay.',
    'site.sub': 'レトロゲームの未来を、オープンソースでつくる。',
    'nav.home': 'ホーム',
    'nav.projects': 'プロジェクト',
    'nav.downloads': 'ダウンロード',
    'nav.compatibility': '互換性',
    'nav.news': 'ニュース',
    'nav.roadmap': 'ロードマップ',
    'nav.about': '概要',
    'nav.contributing': '貢献する',
    'nav.license': 'ライセンス',
    'nav.main': 'メインナビゲーション',
    'nav.language': '言語',
    'nav.theme': 'テーマ',
    'nav.themeToggle': '配色テーマを切り替える',
    'nav.skip': '本文へ移動',
    'nav.menuOpen': 'メニューを開く',
    'nav.menuClose': 'メニューを閉じる',
    'footer.tagline': 'レトロゲームの未来を、オープンソースでつくる。',
    'footer.note': 'RePlayDevsは独自のオープンソース実装を開発しています。このサイトで著作権のあるゲーム資産を配布することはありません。',
    'footer.sections': 'サイト',
    'footer.projects': 'プロジェクト',
    'footer.community': 'コミュニティ',
    'home.hero.eyebrow': 'オープンソース / レトロゲーム',
    'home.hero.cta.projects': 'プロジェクトを見る',
    'home.hero.cta.featured': '注目: oss-3do-bios',
    'home.purpose.title': 'RePlayDevsが目指すこと',
    'home.purpose.body': 'レトロゲームの未来は、オープンで、理解できて、誰もがビルドできるものであるべきです。RePlayDevsはエミュレーター、BIOS置き換え、ツール、仕様などの独自オープンソース実装を通じて、プロプライエタリな部品に依存せずにクラシックプラットフォームを保存・研究・プレイできる基盤を作ります。',
    'home.series.title': 'RePlayシリーズ',
    'home.series.body': 'RePlayは、クラシックプラットフォーム向けの独自再実装シリーズです。各プロジェクトは公開資料とクリーンルームの取り組みに基づき、状況を正直に報告しながら開発しています。',
    'home.featured.title': '注目プロジェクト',
    'home.featured.label': '注目',
    'home.other.title': 'その他のプロジェクト',
    'home.other.body': 'RePlayシリーズと関連ツールのプロジェクトです。',
    'home.news.title': '最新ニュース',
    'home.news.all': 'ニュース一覧',
    'home.join.title': '参加 / 貢献',
    'home.join.body': 'RePlayDevsはオープンソースです。コード、実機・エミュレーターでの検証、ドキュメント改善、Issue報告などで参加できます。',
    'home.join.cta': '貢献方法を見る',
    'projects.title': 'プロジェクト',
    'projects.lead': 'RePlayDevsのオープンソースプロジェクトです。状況は正直に報告し、検証されていない互換性は主張しません。',
    'projects.replay': 'RePlayシリーズ',
    'projects.related': '関連プロジェクト・ツール',
    'projects.related.note': '関連プロジェクトは同じエコシステム内のオープンソースツールです。明記されていない限り、RePlay製品ラインの一部とは位置づけていません。',
    'project.status': 'ステータス',
    'project.license': 'ライセンス',
    'project.languages': '言語',
    'project.repo': 'リポジトリ',
    'project.release': 'リリース',
    'project.docs': 'ドキュメント',
    'project.lastVerified': '最終確認',
    'project.back': 'プロジェクト一覧',
    'downloads.title': 'ダウンロード',
    'downloads.lead': 'ここに掲載するのは、実際に公開されているリリースのみです。リリースがないプロジェクトは開発中として表示します。',
    'downloads.available': '入手可能なダウンロード',
    'downloads.none': 'ダウンロード可能なリリースはまだありません。',
    'downloads.noRelease': 'リリースなし',
    'downloads.inDev': '開発中 / リリース未公開',
    'downloads.sourceOnly': 'ソースコードはリポジトリで公開',
    'downloads.viewRepo': 'リポジトリを見る',
    'downloads.viewRelease': 'リリースを見る',
    'compat.title': '互換性',
    'compat.lead': '互換性は、範囲を限定した検証可能な表現で報告します。「未検証」は失敗を意味せず、まだ確認していないことを意味します。',
    'compat.levels.title': 'ステータスレベル',
    'compat.levels.unverified': '未検証',
    'compat.levels.unverified.desc': 'テストまたは確認が行われていません。主張は行いません。',
    'compat.levels.builds': 'ビルド確認',
    'compat.levels.builds.desc': '文書化された環境でソースからビルドできることを確認。',
    'compat.levels.boots': '起動/観測',
    'compat.levels.boots.desc': '特定の環境で起動または特定地点まで到達したことを観測。一般的な互換性の主張ではありません。',
    'compat.levels.limited': '限定的',
    'compat.levels.limited.desc': '限定されたケースで動作します。既知の制限があります。',
    'compat.perProject': 'プロジェクト別ステータス（範囲付き）',
    'news.title': 'ニュース',
    'news.lead': 'RePlayDevsからのプロジェクト更新とリリース情報です。',
    'news.readMore': '詳細',
    'news.empty': 'ニュースはまだありません。',
    'roadmap.title': 'ロードマップ',
    'roadmap.lead': 'RePlayDevsの大まかな方向性です。このロードマップは注力領域を示すもので、納期を約束するものではありません。',
    'roadmap.note': '日程は約束しません。調査・検証・貢献者の状況により優先度は変わることがあります。',
    'about.title': '概要',
    'about.lead': 'RePlayDevsは、レトロゲームの未来のために独自技術を作るオープンソースの取り組みです。',
    'contributing.title': '貢献する',
    'contributing.lead': '貢献を歓迎します。変更は小さく、検証可能に、各プロジェクトのライセンスとクリーンルームの境界を尊重して行ってください。',
    'license.title': 'ライセンス',
    'license.lead': 'このウェブサイトおよび掲載プロジェクトのライセンス情報です。',
    'notFound.title': 'ページが見つかりません',
    'notFound.body': 'お探しのページは存在しないか、移動しました。',
    'notFound.home': 'ホームへ戻る',
    'lang.switch': 'English',
    'lang.switchLabel': 'Switch to English',
    'lang.current': '日本語',
  },
} as const;

export type UIKey = keyof typeof ui.en;

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui.en[key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, maybe] = url.pathname.split('/');
  if (maybe in ui) return maybe as Lang;
  return defaultLang;
}

function is404Path(path: string): boolean {
  return path === '/404' || path === '/404/' || path === '/404.html' || path === '/404/index.html';
}

export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean === '' ? '/' : clean;
  // Astro generates root 404 as /404.html (not /404/index.html).
  if (is404Path(normalized)) {
    return lang === defaultLang ? '/404.html' : `/${lang}/404/`;
  }
  if (lang === defaultLang) return normalized;
  return normalized === '/' ? `/${lang}/` : `/${lang}${normalized}`;
}

/** Returns the equivalent path in the other locale. */
export function switchLocalePath(url: URL): string {
  const lang = getLangFromUrl(url);
  const target: Lang = lang === 'en' ? 'ja' : 'en';
  const path = url.pathname;
  if (lang === 'ja') {
    const stripped = path.replace(/^\/ja(\/|$)/, '/');
    return localePath(target, stripped || '/');
  }
  return localePath(target, path);
}
