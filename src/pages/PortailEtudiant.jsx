import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import Paiement     from './Paiement'
import Rechargement from './Rechargement'

export default function PortailEtudiant() {
  const [page, setPage]         = useState('login')
  const [onglet, setOnglet]     = useState('solde')
  const [etudiant, setEtudiant] = useState(null)
  const [historique, setHisto]  = useState([])
  const [numero, setNumero]     = useState('')
  const [mdp, setMdp]           = useState('')
  const [erreur, setErreur]     = useState('')
  const [loading, setLoading]   = useState(false)
  const navigate = useNavigate()

  const connexion = async () => {
    if (!numero.trim() || !mdp.trim()) { setErreur('Remplissez tous les champs'); return }
    setErreur(''); setLoading(true)
    try {
      const r = await api.post('/etudiant/login', {
        numero_etud: numero.trim(),
        mot_de_passe: mdp
      })
      const etud = r.data.data
      const h = await api.get('/historique/etudiant/' + etud.id + '?limit=10')
      setEtudiant(etud)
      setHisto(h.data.data)
      setPage('dashboard')
    } catch (e) {
      const err = e.response?.data?.error
      setErreur(
        err === 'ETUDIANT_INCONNU'       ? 'Numéro étudiant introuvable.' :
        err === 'MOT_DE_PASSE_INCORRECT' ? 'Mot de passe incorrect.' :
        err === 'COMPTE_BLOQUE'          ? "Compte bloqué. Contactez l'administration." :
        'Erreur de connexion au serveur.'
      )
    } finally { setLoading(false) }
  }

  const deconnexion = () => {
    setEtudiant(null); setHisto([])
    setNumero(''); setMdp(''); setErreur('')
    setPage('login'); setOnglet('solde')
  }

  const updateSolde = (nouveauSolde) => {
    setEtudiant(prev => ({...prev, solde: nouveauSolde}))
    api.get('/historique/etudiant/' + etudiant.id + '?limit=10')
      .then(r => setHisto(r.data.data))
  }

  // ─── PAGE LOGIN ───────────────────────────────────────────────
  if (page === 'login') return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg,#1B4F8A 0%,#0d2d52 100%)', display:'flex', flexDirection:'column'}}>

      <div style={{background:'rgba(0,0,0,0.2)', padding:'14px 2rem', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <span style={{fontSize:'28px'}}>🎓</span>
          <div>
            <div style={{color:'white', fontWeight:'700', fontSize:'18px'}}>SmartCampus</div>
            <div style={{color:'#93c5fd', fontSize:'12px'}}>ESP Dakar</div>
          </div>
        </div>
        <button onClick={() => navigate('/admin/login')}
          style={{background:'rgba(255,255,255,0.15)', color:'white', border:'1px solid rgba(255,255,255,0.3)', padding:'8px 18px', borderRadius:'8px', cursor:'pointer', fontSize:'13px'}}>
          🔐 Administration
        </button>
      </div>

      <div style={{flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem'}}>
        <div style={{background:'white', borderRadius:'20px', padding:'2.5rem', width:'100%', maxWidth:'420px', boxShadow:'0 25px 60px rgba(0,0,0,0.3)'}}>
          <div style={{textAlign:'center', marginBottom:'2rem'}}>
            <div style={{fontSize:'52px'}}>🎓</div>
            <h1 style={{fontSize:'24px', fontWeight:'800', color:'#1B4F8A', marginTop:'8px'}}>Espace Étudiant</h1>
            <p style={{color:'#718096', fontSize:'14px', marginTop:'4px'}}>Connectez-vous pour accéder à votre compte</p>
          </div>

          <div style={{marginBottom:'1rem'}}>
            <label style={{display:'block', fontSize:'13px', fontWeight:'600', color:'#4a5568', marginBottom:'6px'}}>
              Numéro étudiant
            </label>
            <input
              value={numero}
              onChange={e => setNumero(e.target.value)}
              placeholder="ex: E2024001"
              onKeyDown={e => e.key === 'Enter' && connexion()}
              style={{width:'100%', padding:'12px 16px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'14px', outline:'none', boxSizing:'border-box'}}
            />
          </div>

          <div style={{marginBottom:'1.5rem'}}>
            <label style={{display:'block', fontSize:'13px', fontWeight:'600', color:'#4a5568', marginBottom:'6px'}}>
              Mot de passe
            </label>
            <input
              type="password"
              value={mdp}
              onChange={e => setMdp(e.target.value)}
              placeholder="Votre mot de passe"
              onKeyDown={e => e.key === 'Enter' && connexion()}
              style={{width:'100%', padding:'12px 16px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'14px', outline:'none', boxSizing:'border-box'}}
            />
          </div>

          {erreur && (
            <div style={{background:'#faece7', color:'#993c1d', padding:'10px 14px', borderRadius:'8px', marginBottom:'1rem', fontSize:'13px'}}>
              ⚠️ {erreur}
            </div>
          )}

          <button onClick={connexion} disabled={loading}
            style={{width:'100%', background:'#1B4F8A', color:'white', border:'none', padding:'14px', borderRadius:'10px', fontSize:'15px', fontWeight:'700', cursor:'pointer'}}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>

          <div style={{background:'#f7fafc', borderRadius:'10px', padding:'12px', marginTop:'1.5rem', fontSize:'12px', color:'#718096', textAlign:'center'}}>
            💡 Mot de passe par défaut : <strong>1234</strong>
          </div>
        </div>
      </div>
    </div>
  )

  // ─── DASHBOARD ÉTUDIANT ───────────────────────────────────────
  return (
    <div style={{minHeight:'100vh', background:'#f0f4f8'}}>

      {/* Navbar */}
      <div style={{background:'linear-gradient(135deg,#1B4F8A 0%,#0d2d52 100%)', padding:'14px 2rem', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 2px 10px rgba(0,0,0,0.2)'}}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <span style={{fontSize:'28px'}}>🎓</span>
          <div>
            <div style={{color:'white', fontWeight:'700', fontSize:'18px'}}>SmartCampus</div>
            <div style={{color:'#93c5fd', fontSize:'12px'}}>ESP Dakar</div>
          </div>
        </div>
        <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
          <span style={{color:'#93c5fd', fontSize:'13px'}}>👤 {etudiant.prenom} {etudiant.nom}</span>
          <button onClick={deconnexion}
            style={{background:'rgba(255,255,255,0.15)', color:'white', border:'1px solid rgba(255,255,255,0.3)', padding:'8px 16px', borderRadius:'8px', cursor:'pointer', fontSize:'13px'}}>
            Déconnexion
          </button>
        </div>
      </div>

      <div style={{padding:'1.5rem', maxWidth:'800px', margin:'0 auto'}}>

        {/* Carte solde */}
        <div style={{background:'linear-gradient(135deg,#1B4F8A,#2E75B6)', borderRadius:'20px', padding:'1.5rem 2rem', marginBottom:'1.5rem', color:'white', boxShadow:'0 10px 30px rgba(27,79,138,0.4)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem'}}>
          <div style={{display:'flex', alignItems:'center', gap:'14px'}}>
            <div style={{width:'54px', height:'54px', background:'rgba(255,255,255,0.2)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px', fontWeight:'800'}}>
              {etudiant.prenom[0]}{etudiant.nom[0]}
            </div>
            <div>
              <div style={{fontWeight:'700', fontSize:'18px'}}>{etudiant.prenom} {etudiant.nom}</div>
              <div style={{color:'#93c5fd', fontSize:'13px'}}>N° {etudiant.numero_etud} — {etudiant.filiere || 'Informatique'}</div>
            </div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontSize:'13px', color:'#93c5fd'}}>Solde disponible</div>
            <div style={{fontSize:'36px', fontWeight:'900', lineHeight:1}}>{(etudiant.solde/100).toLocaleString('fr-FR')}</div>
            <div style={{fontSize:'14px', color:'#93c5fd'}}>FCFA</div>
          </div>
        </div>

        {/* Onglets navigation */}
        <div style={{display:'flex', gap:'6px', marginBottom:'1.5rem', background:'white', padding:'6px', borderRadius:'12px', boxShadow:'0 1px 4px rgba(0,0,0,0.08)'}}>
          {[
            { id:'solde',      label:'📊 Mon Solde' },
            { id:'paiement',   label:'💳 Payer' },
            { id:'recharge',   label:'💰 Recharger' },
            { id:'historique', label:'📋 Historique' },
          ].map(o => (
            <button key={o.id} onClick={() => setOnglet(o.id)}
              style={{
                flex: 1, padding: '10px 8px', border: 'none', borderRadius: '8px',
                cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                background: onglet === o.id ? '#1B4F8A' : 'transparent',
                color:      onglet === o.id ? 'white'   : '#718096',
                transition: 'all 0.2s'
              }}>
              {o.label}
            </button>
          ))}
        </div>

        {/* Contenu */}
        <div style={{background:'white', borderRadius:'20px', padding:'1.5rem', boxShadow:'0 4px 20px rgba(0,0,0,0.08)'}}>

          {/* MON SOLDE */}
          {onglet === 'solde' && (
            <div>
              <h2 style={{fontSize:'17px', fontWeight:'700', color:'#1B4F8A', marginBottom:'1.25rem'}}>
                📊 Récapitulatif du compte
              </h2>
              <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(120px,1fr))', gap:'10px', marginBottom:'1.5rem'}}>
                {[
                  { icon:'☕', label:'Petits-déj.',  nb: Math.floor(etudiant.solde / 5000)   },
                  { icon:'🍽️', label:'Déjeuners',    nb: Math.floor(etudiant.solde / 10000)  },
                  { icon:'🌙', label:'Dîners',        nb: Math.floor(etudiant.solde / 10000)  },
                  { icon:'🚌', label:'Transports',    nb: Math.floor(etudiant.solde / 15000)  },
                  { icon:'📚', label:'Biblio',         nb: Math.floor(etudiant.solde / 50000)  },
                  { icon:'📄', label:'Reprographie',  nb: Math.floor(etudiant.solde / 5000)   },
                ].map(item => (
                  <div key={item.label} style={{background:'#f7fafc', borderRadius:'12px', padding:'12px', textAlign:'center', border:'1px solid #e2e8f0'}}>
                    <div style={{fontSize:'24px'}}>{item.icon}</div>
                    <div style={{fontSize:'22px', fontWeight:'800', color:'#1B4F8A'}}>{item.nb}</div>
                    <div style={{fontSize:'11px', color:'#718096'}}>{item.label}</div>
                  </div>
                ))}
              </div>
              <div style={{background:'linear-gradient(135deg,#1D9E75,#0d7a5a)', borderRadius:'14px', padding:'1.25rem', color:'white', textAlign:'center'}}>
                <div style={{fontSize:'13px', opacity:0.9, marginBottom:'4px'}}>Solde total disponible</div>
                <div style={{fontSize:'40px', fontWeight:'900'}}>{(etudiant.solde/100).toLocaleString('fr-FR')} FCFA</div>
              </div>
            </div>
          )}

          {/* PAIEMENT */}
          {onglet === 'paiement' && (
            <Paiement etudiant={etudiant} onSoldeUpdate={updateSolde} />
          )}

          {/* RECHARGEMENT */}
          {onglet === 'recharge' && (
            <Rechargement etudiant={etudiant} />
          )}

          {/* HISTORIQUE */}
          {onglet === 'historique' && (
            <div>
              <h2 style={{fontSize:'17px', fontWeight:'700', color:'#1B4F8A', marginBottom:'1.25rem'}}>
                📋 Historique des transactions
              </h2>
              {historique.length === 0 ? (
                <div style={{textAlign:'center', padding:'2rem', color:'#a0aec0'}}>
                  <div style={{fontSize:'40px', marginBottom:'8px'}}>📭</div>
                  <div>Aucune transaction pour le moment</div>
                </div>
              ) : historique.map(t => (
                <div key={t.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 0', borderBottom:'1px solid #f0f4f8'}}>
                  <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
                    <div style={{width:'40px', height:'40px', borderRadius:'10px', background: t.type_op==='DEBIT' ? '#faece7' : '#e1f5ee', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px'}}>
                      {t.type_op === 'DEBIT' ? '💳' : '💰'}
                    </div>
                    <div>
                      <div style={{fontSize:'14px', fontWeight:'600', color:'#2d3748'}}>{t.service}</div>
                      <div style={{fontSize:'12px', color:'#a0aec0'}}>{new Date(t.created_at).toLocaleString('fr-FR')}</div>
                    </div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontSize:'16px', fontWeight:'800', color: t.type_op==='DEBIT' ? '#ef4444' : '#1D9E75'}}>
                      {t.type_op === 'DEBIT' ? '-' : '+'}{(t.montant/100).toLocaleString()} F
                    </div>
                    <div style={{fontSize:'11px', color:'#a0aec0'}}>Solde: {(t.solde_apres/100).toLocaleString()} F</div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}