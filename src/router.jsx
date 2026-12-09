import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'

const page = (path, load) => ({ path, lazy: () => load().then((m) => ({ Component: m.default })) })

export const router = createBrowserRouter(
  [
    {
      element: <App />,
      children: [
        { index: true, element: <Home /> },
        page('about', () => import('./pages/About')),
        page('landmarks', () => import('./pages/Landmarks')),
        page('directory', () => import('./pages/Directory')),
        page('*', () => import('./pages/NotFound')),
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)
