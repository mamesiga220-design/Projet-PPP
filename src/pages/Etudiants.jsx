import { useState, useEffect } from 'react'
import api from '../api'

export default function Etudiants() {
  const [etudiants, setEtudiants] = useState([])
  const [erreur, setErreur]       = useState('')
  const [recherche, setRecherche] = useState('')
  const [form, setForm]           = useState({ nom:'', prenom:'', email:'', numero_etud:'', filiere:'', annee:'', rfid_uid:'' })
  const [msg, setMsg]             = useState('')
  const [msgType, setMsgType]     = useState('')
  const [showForm, setShowForm]   = useState(false)

  const charger = () => {
    api.get('/etudiants')
      .then(r => setEtudiants(r.data.data))
      .catch(() => setErreur('Erreur de chargement'))
  }

  useEffect(() => { charger() }, [])

  const creer = async () => {
    if (!form.nom || !form.prenom || !form.email || !form.numero_etud) {
      setMsg('Remplissez les champs obligatoires (*)'); setMsgType('error'); return
    }
    try {
      await api.post('/etudiants', form)
      setMsg('Étudiant créé ! Mot de passe par défaut : 1234'); setMsgType('success')
      setForm({ nom:'', prenom:'', email:'', numero_etud:'', filiere:'', annee:'', rfid_uid:'' })
      setShowForm(false)
      charger()
    } catch (e) {
      setMsg(e.response?.data?.error === 'ETUDIANT_EXISTE_DEJA' ? 'Cet étudiant existe déjà.' : 'Erreur serveur.')
      setMsgType('error')
    }
  }

  const filtres = etudiants.filter(e =>
    (e.nom + e.prenom + e.numero_etud + (e.filiere||'')).toLowerCase().includes(recherche.toLowerCase())
  )

  const totalSoldes = etudiants.reduce((acc, e) => acc + e.solde, 0)

  return (
    <div>
      <h1 style={{fontSize:'22px',fontWeight:'700',marginBottom:'1.5rem',color:'#1B4F8A'}}>
        Gestion des étudiants
      </h1>

      {/* Stats rapides */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1rem',marginBottom:'1.5rem'}}>
        {[
          {label:'Total étudiants',value:etudiants.length,icon:'👥',color:'#1B4F8A'},
          {label:'Soldes totaux',value:(totalSoldes/100).toLocaleString()+' F',icon:'💰',color:'#1D9E75'},
          {label:'Comptes bloqués',value:etudiants.filter(e=>e.bloque).length,icon:'🔒',color:'#ef4444'},
        ].map(s=>(
          <div key={s.label} style={{background:'white',borderRadius:'12px',padding:'1.25rem',boxShadow:'0 1px 4px rgba(0,0,0,0.08)',borderLeft:'4px solid '+s.color}}>
            <div style={{fontSize:'22px'}}>{s.icon}</div>
            <div style={{fontSize:'24px',fontWeight:'800',color:s.color,margin:'4px 0'}}>{s.value}</div>
            <div style={{fontSize:'12px',color:'#718096'}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Barre outils */}
      <div style={{background:'white',borderRadius:'12px',padding:'1rem 1.5rem',marginBottom:'1rem',boxShadow:'0 1px 4px rgba(0,0,0,0.08)',display:'flex',gap:'1rem',alignItems:'center',flexWrap:'wrap'}}>
        <input
          value={recherche}
          onChange={e=>setRecherche(e.target.value)}
          placeholder="🔍 Rechercher un étudiant..."
          style={{flex:1,minWidth:'200px',padding:'10px 14px',border:'1.5px solid #e2e8f0',borderRadius:'8px',fontSize:'14px',outline:'none'}}
        />
        <button onClick={()=>setShowForm(!showForm)}
          style={{background:'#1B4F8A',color:'white',border:'none',padding:'10px 20px',borderRadius:'8px',cursor:'pointer',fontWeight:'600',fontSize:'14px',whiteSpace:'nowrap'}}>
          {showForm ? '✕ Fermer' : '+ Ajouter étudiant'}
        </button>
      </div>

      {/* Formulaire ajout */}
      {showForm && (
        <div style={{background:'white',borderRadius:'12px',padding:'1.5rem',marginBottom:'1rem',boxShadow:'0 1px 4px rgba(0,0,0,0.08)'}}>
          <h3 style={{fontSize:'16px',fontWeight:'600',color:'#1B4F8A',marginBottom:'1rem'}}>Nouvel étudiant</h3>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
            {[['nom','Nom *'],['prenom','Prénom *'],['email','Email *'],['numero_etud','N° Étudiant *'],['filiere','Filière'],['rfid_uid','UID RFID']].map(([k,l])=>(
              <div key={k}>
                <label style={{display:'block',fontSize:'13px',fontWeight:'500',color:'#4a5568',marginBottom:'4px'}}>{l}</label>
                <input value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} placeholder={l}
                  style={{width:'100%',padding:'10px 14px',border:'1.5px solid #e2e8f0',borderRadius:'8px',fontSize:'14px',outline:'none',boxSizing:'border-box'}} />
              </div>
            ))}
          </div>
          <div style={{marginTop:'1rem',display:'flex',gap:'10px',alignItems:'center'}}>
            <button onClick={creer}
              style={{background:'#1D9E75',color:'white',border:'none',padding:'10px 24px',borderRadius:'8px',cursor:'pointer',fontWeight:'600',fontSize:'14px'}}>
              Créer l'étudiant
            </button>
            <span style={{fontSize:'12px',color:'#718096'}}>Mot de passe par défaut : 1234</span>
          </div>
          {msg && <div style={{background:msgType==='success'?'#e1f5ee':'#faece7',color:msgType==='success'?'#085041':'#993c1d',padding:'10px 14px',borderRadius:'8px',marginTop:'1rem',fontSize:'13px'}}>{msg}</div>}
        </div>
      )}

      {/* Tableau étudiants */}
      <div style={{background:'white',borderRadius:'12px',boxShadow:'0 1px 4px rgba(0,0,0,0.08)',overflow:'hidden'}}>
        <div style={{padding:'1rem 1.5rem',borderBottom:'1px solid #e2e8f0',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h2 style={{fontSize:'16px',fontWeight:'600',color:'#1B4F8A',margin:0}}>
            Liste des étudiants ({filtres.length})
          </h2>
        </div>
        {erreur && <div style={{background:'#faece7',color:'#993c1d',padding:'10px 1.5rem',fontSize:'13px'}}>{erreur}</div>}
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'14px'}}>
            <thead>
              <tr style={{background:'#f7fafc'}}>
                {['Étudiant','N° Étudiant','Filière','Carte RFID','Solde','Statut'].map(h=>(
                  <th key={h} style={{padding:'12px 16px',textAlign:'left',fontWeight:'600',color:'#4a5568',borderBottom:'2px solid #e2e8f0',whiteSpace:'nowrap'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtres.map((e,i)=>(
                <tr key={e.id} style={{background:i%2===0?'white':'#fafafa'}}>
                  <td style={{padding:'12px 16px',borderBottom:'1px solid #f0f4f8'}}>
                    <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                      <div style={{width:'36px',height:'36px',background:'linear-gradient(135deg,#1B4F8A,#2E75B6)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:'white',fontSize:'13px',fontWeight:'700',flexShrink:0}}>
                        {e.prenom[0]}{e.nom[0]}
                      </div>
                      <div>
                        <div style={{fontWeight:'600',color:'#2d3748'}}>{e.prenom} {e.nom}</div>
                        <div style={{fontSize:'12px',color:'#a0aec0'}}>{e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{padding:'12px 16px',borderBottom:'1px solid #f0f4f8',fontWeight:'600',color:'#2d3748'}}>{e.numero_etud}</td>
                  <td style={{padding:'12px 16px',borderBottom:'1px solid #f0f4f8',color:'#718096'}}>{e.filiere||'-'}</td>
                  <td style={{padding:'12px 16px',borderBottom:'1px solid #f0f4f8'}}>
                    <code style={{fontSize:'11px',background:'#f7fafc',padding:'3px 8px',borderRadius:'6px',color:'#4a5568'}}>
                      {e.rfid_uid||'Non associé'}
                    </code>
                  </td>
                  <td style={{padding:'12px 16px',borderBottom:'1px solid #f0f4f8'}}>
                    <div style={{fontWeight:'800',fontSize:'15px',color:'#1D9E75'}}>{(e.solde/100).toLocaleString()} F</div>
                  </td>
                  <td style={{padding:'12px 16px',borderBottom:'1px solid #f0f4f8'}}>
                    <span style={{background:e.actif&&!e.bloque?'#e1f5ee':'#faece7',color:e.actif&&!e.bloque?'#085041':'#993c1d',padding:'4px 12px',borderRadius:'20px',fontSize:'12px',fontWeight:'600'}}>
                      {e.actif&&!e.bloque?'✅ Actif':'🔒 Bloqué'}
                    </span>
                  </td>
                </tr>
              ))}
              {filtres.length === 0 && (
                <tr><td colSpan="6" style={{textAlign:'center',padding:'2rem',color:'#a0aec0'}}>Aucun étudiant trouvé</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}