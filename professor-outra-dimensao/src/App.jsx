import { useState } from 'react'
import Home from './pages/Home.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  const [page, setPage] = useState(window.location.hash === '#admin' ? 'admin' : 'home')
  function navigate(next) {
    setPage(next)
    window.location.hash = next === 'admin' ? 'admin' : ''
  }
  return page === 'admin'
    ? <Admin onBack={() => navigate('home')} />
    : <Home onAdmin={() => navigate('admin')} />
}
