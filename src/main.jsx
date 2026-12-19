import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

const rootElement = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

if (rootElement.hasChildNodes() && !rootElement.hasAttribute('data-prerender-placeholder')) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
