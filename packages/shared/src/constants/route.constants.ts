export const APP_ROUTES = {
  home: '/',
  checkup: '/checkup',
  result: '/result/:checkupId',
  recovery: '/recovery/:checkupId',
  progress: '/progress/:checkupId',
  history: '/history',
} as const;
