import { CHAPTERS_META_BY_ID } from './data/chaptersIndex';
import { GAMES_META_BY_ID, isGameId, type GameId } from './data/gamesMeta';

export const APP_NAME = 'مفتاح التلاوة';

export const ROUTES = {
  HOME: '/',
  BEGINNER: '/beginner',
  TOOLS: '/tools',
  TOOL_LETTERS: '/tools/letters',
  TOOL_MADD: '/tools/madd',
  TOOL_FLASHCARDS: '/tools/flashcards',
  TOOL_COMPARISON: '/tools/comparison',
  GAMES: '/games',
  GAMES_DAILY: '/games/daily',
  GAMES_MISTAKES: '/games/mistakes',
} as const;

export type ToolId = 'letters' | 'madd' | 'flashcards' | 'comparison';

export interface ToolRouteItem {
  id: ToolId;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
}

export const TOOL_ITEMS: ToolRouteItem[] = [
  {
    id: 'letters',
    path: ROUTES.TOOL_LETTERS,
    title: 'مستكشف الحروف (٢٨ حرفًا)',
    shortTitle: 'مستكشف الحروف',
    description: 'اعرف حكم كل حرف في النون والميم واللام القمرية والشمسية ومخرجه وصفاته.',
  },
  {
    id: 'madd',
    path: ROUTES.TOOL_MADD,
    title: 'دليل المدود السريع',
    shortTitle: 'دليل المدود',
    description: 'مقارنة فورية لأنواع المدود، أسبابها (همز/سكون)، وحكمها، ومقدارها بالحركات.',
  },
  {
    id: 'flashcards',
    path: ROUTES.TOOL_FLASHCARDS,
    title: 'بطاقات المراجعة السريعة',
    shortTitle: 'بطاقات المراجعة',
    description: 'اختبر حفظك للتعريفات ومجموعات الحروف ومستثنيات رواية حفص.',
  },
  {
    id: 'comparison',
    path: ROUTES.TOOL_COMPARISON,
    title: 'جدول مقارنة النون والميم',
    shortTitle: 'جدول المقارنة',
    description: 'مقارنة شاملة لأحكام النون الساكنة والتنوين والميم الساكنة في جدول واحد.',
  },
];

export const TOOL_ITEMS_BY_ID: Record<ToolId, ToolRouteItem> = {
  letters: TOOL_ITEMS[0],
  madd: TOOL_ITEMS[1],
  flashcards: TOOL_ITEMS[2],
  comparison: TOOL_ITEMS[3],
};

export function isToolId(val: string | undefined): val is ToolId {
  return (
    val === 'letters' ||
    val === 'madd' ||
    val === 'flashcards' ||
    val === 'comparison'
  );
}

export function chapterPath(chapterId: string): string {
  return `/chapters/${chapterId}`;
}

export function gamePath(gameId: GameId): string {
  return `/games/${gameId}`;
}

export interface RouteMeta {
  title: string;
  breadcrumb?: string;
  isHome: boolean;
  isChapter: boolean;
  activeNavKey: string;
}

export function getRouteMeta(pathname: string): RouteMeta {
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (cleanPath === '/' || cleanPath === '/home') {
    return {
      title: `${APP_NAME} · مرجع تفاعلي في علم التجويد`,
      isHome: true,
      isChapter: false,
      activeNavKey: ROUTES.HOME,
    };
  }

  if (cleanPath === ROUTES.BEGINNER) {
    return {
      title: `مسار المبتدئ · ${APP_NAME}`,
      breadcrumb: 'مسار المبتدئ',
      isHome: false,
      isChapter: false,
      activeNavKey: ROUTES.BEGINNER,
    };
  }

  if (cleanPath === ROUTES.TOOLS) {
    return {
      title: `الأدوات التفاعلية · ${APP_NAME}`,
      breadcrumb: 'الأدوات التفاعلية',
      isHome: false,
      isChapter: false,
      activeNavKey: ROUTES.TOOLS,
    };
  }

  if (cleanPath.startsWith('/tools/')) {
    const toolId = cleanPath.slice('/tools/'.length);
    if (isToolId(toolId)) {
      const tool = TOOL_ITEMS_BY_ID[toolId];
      return {
        title: `${tool.shortTitle} · ${APP_NAME}`,
        breadcrumb: `الأدوات التفاعلية / ${tool.shortTitle}`,
        isHome: false,
        isChapter: false,
        activeNavKey: ROUTES.TOOLS,
      };
    }
  }

  if (cleanPath === ROUTES.GAMES) {
    return {
      title: `ساحة الألعاب والتحديات · ${APP_NAME}`,
      breadcrumb: 'ساحة الألعاب والتحديات',
      isHome: false,
      isChapter: false,
      activeNavKey: ROUTES.GAMES,
    };
  }

  if (cleanPath === ROUTES.GAMES_DAILY) {
    return {
      title: `تحدي اليوم · ${APP_NAME}`,
      breadcrumb: 'ساحة الألعاب / تحدي اليوم',
      isHome: false,
      isChapter: false,
      activeNavKey: ROUTES.GAMES,
    };
  }

  if (cleanPath === ROUTES.GAMES_MISTAKES) {
    return {
      title: `أخطائي للمراجعة · ${APP_NAME}`,
      breadcrumb: 'ساحة الألعاب / أخطائي',
      isHome: false,
      isChapter: false,
      activeNavKey: ROUTES.GAMES,
    };
  }

  if (cleanPath.startsWith('/games/')) {
    const gameId = cleanPath.slice('/games/'.length);
    if (isGameId(gameId)) {
      const game = GAMES_META_BY_ID[gameId];
      return {
        title: `${game.title} · ${APP_NAME}`,
        breadcrumb: `ساحة الألعاب / ${game.title}`,
        isHome: false,
        isChapter: false,
        activeNavKey: ROUTES.GAMES,
      };
    }
  }

  if (cleanPath.startsWith('/chapters/')) {
    const chapterId = cleanPath.slice('/chapters/'.length);
    const chapter = CHAPTERS_META_BY_ID[chapterId];
    if (chapter) {
      return {
        title: `${chapter.shortTitle} · ${APP_NAME}`,
        breadcrumb: chapter.shortTitle,
        isHome: false,
        isChapter: true,
        activeNavKey: chapterPath(chapter.id),
      };
    }
  }

  return {
    title: `صفحة غير موجودة (٤٠٤) · ${APP_NAME}`,
    breadcrumb: 'صفحة غير موجودة',
    isHome: false,
    isChapter: false,
    activeNavKey: '',
  };
}
