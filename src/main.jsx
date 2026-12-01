import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
// Theme is remembered between visits. Change the fallback only if you want a new default.
const savedTheme = localStorage.getItem('portfolio-theme')
const theme = ['gold', 'mint', 'sky'].includes(savedTheme) ? savedTheme : 'gold'
document.documentElement.dataset.theme = theme
createRoot(document.getElementById('root')).render(<App />)
