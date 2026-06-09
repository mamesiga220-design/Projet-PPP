import { useState } from 'react'

const MODES = [
  { id:'wave',    nom:'Wave',          icon:'🌊', couleur:'#00BCD4', instructions:'Envoyez le montant au +221 XX XXX XX XX puis entrez la référence.' },
  { id:'orange',  nom:'Orange Money',  icon:'🟠', couleur:'#FF6600', instructions:'Composez #144# sur votre téléphone et envoyez au marchand ESP.' },
  { id:'banque',  nom:'Virement Bancaire', icon:'🏦', couleur:'#1B4F8A', instructions:'Virement sur le compte SGBS N° 12345678 — Référence : votre numéro étudiant.' },
]

const MONTANTS = [2500, 5000, 10000, 25000, 50000, 100000]

export default function Rechargement({ etudiant }) {
  const [mode, setMode]         = useState(null)
  const [montant, setMontant]   = useState('')
  const [custom, setCustom]     = useState(false)
  const [reference, setRef]     = useState('')
  const [etape, setEtape]       = useState(1) // 1=choix mode, 2=montant, 3=confirmation
  const [envoye, setEnvoye]     = useState(false)

  const reset = () => { setMode(null); setMontant(''); setRef(''); setEtape(1); setEnvoye(false); setCustom(false) }

  const montantNum = parseInt(montant) * 100

  return (
    <div>
      <h2 style={{fontSize:'18px', fontWeight:'700', color:'#1B4F8A', marginBottom:'1.25rem'}}>
        💰 Recharger mon compte
      </h2>

      {/* Solde actuel */}
      <div style={{background:'linear-gradient(135deg,#1B4F8A,#2E75B6)', borderRadius:'14px', padding:'1.25rem', marginBottom:'1.5rem', color:'white', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <div style={{fontSize:'13px', opacity:0.8}}>Solde actuel</div>
          <div style={{fontSize:'28px', fontWeight:'800'}}>{(etudiant.solde/100).toLocaleString()} F</div>
        </div>
        <div style={{fontSize:'40px'}}>💳</div>
      </div>

      {/* Étape 1 — Choisir le mode */}
      {etape === 1 && (
        <div>
          <p style={{color:'#718096', fontSize:'14px', marginBottom:'1rem'}}>Choisissez votre mode de rechargement :</p>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'10px'}}>
            {MODES.map(m => (
              <div key={m.id} onClick={() => { setMode(m); setEtape(2) }}
                style={{background:'white', borderRadius:'14px', padding:'1.25rem', textAlign:'center', cursor:'pointer', border:'2px solid #e2e8f0', transition:'all 0.2s', boxShadow:'0 2px 8px rgba(0,0,0,0.06)'}}>
                <div style={{fontSize:'36px', marginBottom:'8px'}}>{m.icon}</div>
                <div style={{fontWeight:'700', fontSize:'14px', color:'#2d3748'}}>{m.nom}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Étape 2 — Choisir le montant */}
      {etape === 2 && mode && (
        <div>
          <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'1.25rem'}}>
            <button onClick={() => setEtape(1)} style={{background:'none', border:'none', cursor:'pointer', fontSize:'20px'}}>←</button>
            <span style={{fontSize:'24px'}}>{mode.icon}</span>
            <span style={{fontWeight:'700', color:'#1B4F8A', fontSize:'16px'}}>{mode.nom}</span>
          </div>

          <p style={{color:'#718096', fontSize:'14px', marginBottom:'1rem'}}>Choisissez le montant à recharger :</p>

          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'10px', marginBottom:'1rem'}}>
            {MONTANTS.map(m => (
              <div key={m}
                onClick={() => { setMontant(String(m/100)); setCustom(false) }}
                style={{
                  background: parseInt(montant)*100 === m ? '#1B4F8A' : 'white',
                  color: parseInt(montant)*100 === m ? 'white' : '#2d3748',
                  borderRadius:'10px', padding:'12px', textAlign:'center',
                  cursor:'pointer', border: parseInt(montant)*100 === m ? '2px solid #1B4F8A' : '2px solid #e2e8f0',
                  fontWeight:'700', fontSize:'14px'
                }}>
                {(m/100).toLocaleString()} F
              </div>
            ))}
          </div>

          <div style={{marginBottom:'1.25rem'}}>
            <label style={{display:'block', fontSize:'13px', fontWeight:'600', color:'#4a5568', marginBottom:'6px'}}>
              Ou entrez un montant personnalisé (FCFA) :
            </label>
            <input
              type="number"
              value={custom ? montant : ''}
              onChange={e => { setMontant(e.target.value); setCustom(true) }}
              placeholder="ex: 15000"
              style={{width:'100%', padding:'12px 16px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'14px', outline:'none', boxSizing:'border-box'}}
            />
          </div>

          <button
            onClick={() => montant && parseInt(montant) > 0 && setEtape(3)}
            disabled={!montant || parseInt(montant) <= 0}
            style={{width:'100%', background:'#1B4F8A', color:'white', border:'none', padding:'14px', borderRadius:'10px', fontSize:'15px', fontWeight:'700', cursor:'pointer'}}>
            Continuer →
          </button>
        </div>
      )}

      {/* Étape 3 — Instructions + confirmation */}
      {etape === 3 && mode && !envoye && (
        <div>
          <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'1.25rem'}}>
            <button onClick={() => setEtape(2)} style={{background:'none', border:'none', cursor:'pointer', fontSize:'20px'}}>←</button>
            <span style={{fontWeight:'700', color:'#1B4F8A', fontSize:'16px'}}>Instructions de paiement</span>
          </div>

          <div style={{background:'#f7fafc', borderRadius:'14px', padding:'1.25rem', marginBottom:'1.25rem', border:'1px solid #e2e8f0'}}>
            <div style={{display:'flex', justifyContent:'space-between', marginBottom:'12px'}}>
              <span style={{color:'#718096', fontSize:'14px'}}>Mode</span>
              <span style={{fontWeight:'700'}}>{mode.icon} {mode.nom}</span>
            </div>
            <div style={{display:'flex', justifyContent:'space-between', marginBottom:'12px'}}>
              <span style={{color:'#718096', fontSize:'14px'}}>Montant</span>
              <span style={{fontWeight:'700', color:'#1D9E75', fontSize:'18px'}}>{parseInt(montant).toLocaleString()} FCFA</span>
            </div>
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <span style={{color:'#718096', fontSize:'14px'}}>Étudiant</span>
              <span style={{fontWeight:'600'}}>{etudiant.prenom} {etudiant.nom}</span>
            </div>
          </div>

          <div style={{background:'#FFF8E1', borderRadius:'12px', padding:'1rem', marginBottom:'1.25rem', border:'1px solid #FFE082'}}>
            <div style={{fontWeight:'700', fontSize:'13px', color:'#F57F17', marginBottom:'6px'}}>📋 Instructions :</div>
            <div style={{fontSize:'13px', color:'#795548', lineHeight:'1.6'}}>{mode.instructions}</div>
            <div style={{fontSize:'13px', color:'#795548', marginTop:'6px'}}>Référence : <strong>{etudiant.numero_etud}</strong></div>
          </div>

          <div style={{marginBottom:'1.25rem'}}>
            <label style={{display:'block', fontSize:'13px', fontWeight:'600', color:'#4a5568', marginBottom:'6px'}}>
              Numéro de référence de la transaction :
            </label>
            <input
              value={reference}
              onChange={e => setRef(e.target.value)}
              placeholder="ex: WAVE-123456789"
              style={{width:'100%', padding:'12px 16px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'14px', outline:'none', boxSizing:'border-box'}}
            />
          </div>

          <button onClick={() => reference && setEnvoye(true)} disabled={!reference}
            style={{width:'100%', background: reference ? '#1D9E75' : '#cbd5e0', color:'white', border:'none', padding:'14px', borderRadius:'10px', fontSize:'15px', fontWeight:'700', cursor: reference ? 'pointer' : 'not-allowed'}}>
            ✅ Confirmer le rechargement
          </button>
        </div>
      )}

      {/* Confirmation finale */}
      {envoye && (
        <div style={{textAlign:'center', padding:'2rem'}}>
          <div style={{fontSize:'64px', marginBottom:'1rem'}}>⏳</div>
          <h3 style={{fontSize:'18px', fontWeight:'700', color:'#1B4F8A', marginBottom:'8px'}}>Demande envoyée !</h3>
          <p style={{color:'#718096', fontSize:'14px', marginBottom:'1.5rem', lineHeight:'1.6'}}>
            Votre demande de rechargement de <strong>{parseInt(montant).toLocaleString()} FCFA</strong> via <strong>{mode.nom}</strong> a été soumise.<br/>
            Votre compte sera crédité dans les <strong>30 minutes</strong> après vérification.
          </p>
          <div style={{background:'#f7fafc', borderRadius:'12px', padding:'1rem', marginBottom:'1.5rem', fontSize:'13px', color:'#718096'}}>
            Référence : <strong>{reference}</strong>
          </div>
          <button onClick={reset}
            style={{background:'#1B4F8A', color:'white', border:'none', padding:'12px 32px', borderRadius:'10px', fontWeight:'700', cursor:'pointer'}}>
            Nouveau rechargement
          </button>
        </div>
      )}
    </div>
  )
}