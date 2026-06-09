import { useState } from 'react'
import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Login           from './pages/Login'
import Dashboard       from './pages/Dashboard'
import Solde           from './pages/Solde'
import Recharger       from './pages/Recharger'
import Historique      from './pages/Historique'
import Etudiants       from './pages/Etudiants'
import PortailEtudiant from './pages/PortailEtudiant'
import './App.css'

function PrivateRoute({ children, auth }) {
  return auth ? children : <Navigate to="/admin/login" />
}

function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem('admin_token'))

  const deconnexion = () => {
    localStorage.removeItem('admin_token')
    setAuth(false)
  }

  return (
    <Routes>

      {/* Redirection ancienne route */}
      <Route path="/login" element={<Navigate to="/" />} />

      {/* ESPACE ÉTUDIANT — public */}
      <Route path="/" element={<PortailEtudiant />} />

      {/* ESPACE ADMIN */}
      <Route path="/admin/login" element={<Login setAuth={setAuth} />} />

      <Route path="/admin/*" element={
        <PrivateRoute auth={auth}>
          <div className="app">
            <nav className="navbar">
              <div className="navbar-brand">
                <span className="brand-icon">🎓</span>
                <span className="brand-name">SmartCampus</span>
                <span className="brand-sub">Administration</span>
              </div>
              <div className="navbar-links">
                <NavLink to="/admin"            end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
                <NavLink to="/admin/recharger"      className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Recharger</NavLink>
                <NavLink to="/admin/historique"     className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Historique</NavLink>
                <NavLink to="/admin/etudiants"      className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Étudiants</NavLink>
              </div>
              <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                <span style={{color:'#93c5fd', fontSize:'13px'}}>👤 Admin</span>
                <button onClick={deconnexion} style={{
                  background:'rgba(255,255,255,0.15)', color:'white',
                  border:'none', padding:'6px 14px', borderRadius:'6px',
                  cursor:'pointer', fontSize:'13px'
                }}>
                  Déconnexion
                </button>
              </div>
            </nav>
            <main className="main-content">
              <Routes>
                <Route path="/"           element={<Dashboard />} />
                <Route path="/recharger"  element={<Recharger />} />
                <Route path="/historique" element={<Historique />} />
                <Route path="/etudiants"  element={<Etudiants />} />
              </Routes>
            </main>
          </div>
        </PrivateRoute>
      } />

    </Routes>
  )
}

export default App