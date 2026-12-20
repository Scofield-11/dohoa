const base = import.meta.env.BASE_URL
export const sitePath = (path:string) => base + path.slice(1)
export const routePath = (path = location.pathname) =>
  path.startsWith(base) ? '/' + path.slice(base.length) : path
