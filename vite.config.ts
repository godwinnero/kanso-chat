import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

const root = fileURLToPath(new URL('.', import.meta.url))
const cleanRoutes: Record<string, string> = {
  '/about': '/pages/about.html',
  '/how-it-works': '/pages/how-it-works.html',
  '/what-we-leave-out': '/pages/what-we-leave-out.html',
}

function cleanRoutePlugin(): Plugin {
  const rewrite = (request: { url?: string }) => {
    if (!request.url) return
    const url = new URL(request.url, 'http://kanso.local')
    const page = cleanRoutes[url.pathname]
    if (page) request.url = `${page}${url.search}`
  }

  return {
    name: 'kanso-clean-routes',
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        rewrite(request)
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        rewrite(request)
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [cleanRoutePlugin()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        about: resolve(root, 'pages/about.html'),
        howItWorks: resolve(root, 'pages/how-it-works.html'),
        whatWeLeaveOut: resolve(root, 'pages/what-we-leave-out.html'),
      },
    },
  },
})
