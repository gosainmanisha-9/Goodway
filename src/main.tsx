import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { getRouter } from './router'
import './styles.css'

const appElement = document.getElementById('app')

if (!appElement) {
  throw new Error('App mount element #app was not found.')
}

createRoot(appElement).render(<RouterProvider router={getRouter()} />)
