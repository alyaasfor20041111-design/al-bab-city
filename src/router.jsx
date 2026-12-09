import { createBrowserRouter, Navigate } from 'react-router-dom'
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
        { path: '*', element: <Navigate to="/" replace /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)
