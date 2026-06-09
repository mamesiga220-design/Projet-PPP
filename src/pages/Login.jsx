import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login({ setAuth }) {
  const [token, setToken]   = useState('')
  const [erreur, setErreur] = useState('')
  const navigate = useNavigate()

  const connexion = () => {
    if (token === 'smartcampus_secret_2024') {
      localStorage.setItem('admin_token', token)
      setAuth(true)
      navigate('/admin')
    } else {
      setErreur('Token incorrect. Accès refusé.')
    }
  }

  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(135deg, #1B4F8A 0%, #0d2d52 100%)',
      display:'flex', flexDirection:'column'
    }}>
      {/* Header */}
      <div style={{background:'rgba(0,0,0,0.2)', padding:'14px 2rem', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <span style={{fontSize:'28px'}}>🎓</span>
          <div>
            <div style={{color:'white', fontWeight:'700', fontSize:'18px'}}>SmartCampus</div>
            <div style={{color:'#93c5fd', fontSize:'12px'}}>ESP Dakar</div>
          </div>
        </div>
        <button onClick={() => navigate('/')} style={{
          background:'rgba(255,255,255,0.15)', color:'white',
          border:'1px solid rgba(255,255,255,0.3)', padding:'8px 18px',
          borderRadius:'8px', cursor:'pointer', fontSize:'13px'
        }}>
          👨‍🎓 Espace Étudiant
        </button>
      </div>

      {/* Formulaire */}
      <div style={{flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem'}}>
        <div style={{
          background:'white', borderRadius:'20px', padding:'2.5rem',
          width:'100%', maxWidth:'420px',
          boxShadow:'0 25px 60px rgba(0,0,0,0.3)'
        }}>
          <div style={{textAlign:'center', marginBottom:'2rem'}}>
            <div style={{fontSize:'52px'}}>🔐</div>
            <h1 style={{fontSize:'24px', fontWeight:'800', color:'#1B4F8A', marginTop:'8px'}}>Administration</h1>
            <p style={{color:'#718096', fontSize:'14px', marginTop:'4px'}}>Accès réservé aux administrateurs</p>
          </div>

          <div style={{marginBottom:'1.5rem'}}>
            <label style={{display:'block', fontSize:'13px', fontWeight:'600', color:'#4a5568', marginBottom:'6px'}}>
              Token administrateur
            </label>
            <input
              type="password"
              value={token}
              onChange={e => setToken(e.target.value)}
              placeholder="Entrez votre token admin"
              onKeyDown={e => e.key === 'Enter' && connexion()}
              style={{
                width:'100%', padding:'12px 16px',
                border:'1.5px solid #e2e8f0', borderRadius:'10px',
                fontSize:'14px', outline:'none', boxSizing:'border-box'
              }}
            />
          </div>

          {erreur && (
            <div style={{
              background:'#faece7', color:'#993c1d',
              padding:'10px 14px', borderRadius:'8px',
              marginBottom:'1rem', fontSize:'13px'
            }}>
              ⚠️ {erreur}
            </div>
          )}

          <button onClick={connexion} style={{
            width:'100%', background:'#1B4F8A', color:'white',
            border:'none', padding:'14px', borderRadius:'10px',
            fontSize:'15px', fontWeight:'700', cursor:'pointer'
          }}>
            Se connecter
          </button>
        </div>
      </div>
    </div>
  )
}