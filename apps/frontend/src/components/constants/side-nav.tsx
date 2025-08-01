import {
  PuzzleIcon,
  LogInIcon,
  LogOutIcon,
  SettingsIcon,
  BookOpenIcon,
  PlayIcon,
  TrophyIcon,
  UsersIcon,
  NewspaperIcon,
  TvIcon,
  BarChart3Icon,
  UserIcon,
  ClockIcon,
  GamepadIcon,
} from 'lucide-react';
const BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL ?? 'http://localhost:3000';
export const UpperNavItems = [
  {
    title: 'Play',
    icon: PlayIcon,
    href: '/game/random',
    color: 'text-green-500',
  },
  {
    title: 'Puzzles',
    icon: PuzzleIcon,
    href: '/puzzles',
    color: 'text-blue-500',
  },
  {
    title: 'Learn',
    icon: BookOpenIcon,
    href: '/learn',
    color: 'text-purple-500',
  },
  {
    title: 'Watch',
    icon: TvIcon,
    href: '/watch',
    color: 'text-red-500',
  },
  {
    title: 'News',
    icon: NewspaperIcon,
    href: '/news',
    color: 'text-orange-500',
  },
  {
    title: 'Social',
    icon: UsersIcon,
    href: '/social',
    color: 'text-pink-500',
    isChidren: true,
    children: [
      {
        title: 'Following',
        icon: UserIcon,
        href: '/social/following',
        color: 'text-pink-400',
      },
      {
        title: 'Clubs',
        icon: UsersIcon,
        href: '/social/clubs',
        color: 'text-pink-400',
      },
      {
        title: 'Forums',
        icon: NewspaperIcon,
        href: '/social/forums',
        color: 'text-pink-400',
      },
    ],
  },
  {
    title: 'More',
    icon: GamepadIcon,
    href: '/more',
    color: 'text-gray-500',
    isChidren: true,
    children: [
      {
        title: 'Tournament',
        icon: TrophyIcon,
        href: '/tournaments',
        color: 'text-yellow-400',
      },
      {
        title: 'Analysis',
        icon: BarChart3Icon,
        href: '/analysis',
        color: 'text-cyan-400',
      },
      {
        title: 'Archive',
        icon: ClockIcon,
        href: '/archive',
        color: 'text-gray-400',
      },
    ],
  },
];

export const LowerNavItems = [
  {
    title: 'Login',
    icon: LogInIcon,
    href: '/login',
    color: 'text-green-500',
  },
  {
    title: 'Logout',
    icon: LogOutIcon,
    href: `${BACKEND_URL}/auth/logout`,
    color: 'text-green-500',
  },
  {
    title: 'Settings',
    icon: SettingsIcon,
    href: '/settings',
    color: 'text-green-500',
  },
];
