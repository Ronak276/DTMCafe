import React from 'react'
import {createRoot} from 'react-dom/client'
import {HashRouter} from 'react-router-dom'
import {DemoProvider} from './lib/demo'
import {AppRoutes} from './routes'
import './styles.css'

const navigation = performance.getEntriesByType('navigation')[0]
if (navigation?.type === 'reload') {
  window.history.replaceState(window.history.state, '', '#/splash')
}

createRoot(document.getElementById('root')).render(<HashRouter><DemoProvider><AppRoutes/></DemoProvider></HashRouter>)
