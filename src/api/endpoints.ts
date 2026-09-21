export const apiEndpoints = {
  // Authentication & Registration
  login: '/login',
  register: '/register',

  // Users CRUD
  users: '/users',
  userById: (id: number | string): string => `/users/${id}`,

  // Resources (for additional API checks if needed)
  resources: '/unknown',
  resourceById: (id: number | string): string => `/unknown/${id}`,
} as const;
