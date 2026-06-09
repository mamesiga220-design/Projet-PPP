import { useState } from 'react'
import api from '../api'

const SERVICES = [
  { code:'PETIT_DEJ', nom:'Petit-déjeuner', icon:'☕', montant:5000,   desc:'50 FCFA' },
  { code:'DEJEUNER',  nom:'Déjeuner',       icon:'🍽️', montant:10000,  desc:'100 FCFA' },
  { code:'DINER',     nom:'Dîner',          icon:'🌙', montant:10000,  desc:'100 FCFA' },
  { code:'BIBLIO',    nom:'Bibliothèque',   icon:'📚', montant:50000,  desc:'500 FCFA' },
  { code:'TRANSPORT', nom:'Transport',      icon:'🚌', montant:15000,  desc:'150 FCFA' },
  { code:'LOGEMENT',  nom:'Logement',       icon:'🏠', montant:300000, desc:'3 000 FCFA' },
  { code:'REPRO',     nom:'Reprographie',   icon:'📄', montant:5000,   desc:'50 FCFA' },
]

export default function Paiement({ etudiant, onSoldeUpdate }) {
  const [selected, setSelected] = useState(null)
  const [loading, setLoading]   = useState(false)
  const [resultat, setResultat] = useState(null)
  const [erreur, setErreur]     = useState('')

  const payer = async () => {
    if (!selected) return
    if (!etudiant.rfid_uid) {
      setErreur("Aucune carte RFID associée. Contactez l'administration.")
      return
    }
    setErreur(''); setResultat(null); setLoading(true)
    try {
      const r = await api.post('/paiement', {
        rfid: etudiant.rfid_uid,
        montant: selected.montant,
        service_code: selected.code,
        terminal_id: 'WEB-ETUDIANT'
      })
      setResultat(r.data.data)
      onSoldeUpdate(r.data.data.solde_apres)
      setSelected(null)
    } catch (e) {
      const err = e.response?.data?.error
      setErreur(
        err === 'SOLDE_INSUFFISANT' ? 'Solde insuffisant. Rechargez votre compte.' :
        err === 'COMPTE_BLOQUE'     ? "Compte bloqué. Contactez l'administration." :
        err === 'CARTE_INCONNUE'    ? 'Carte RFID non associée à votre compte.' :
        'Erreur de paiement. Réessayez.'
      )
    } finally { setLoading(false) }
  }

  return (
    <div>
      <h2 style={{fontSize:'18px', fontWeight:'700', color:'#1B4F8A', marginBottom:'1.25rem'}}>
        💳 Effectuer un paiement
      </h2>

      <p style={{color:'#718096', fontSize:'13px', marginBottom:'1rem'}}>
        Sélectionnez un service puis confirmez le paiement :
      </p>

      {/* Grille des services */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(130px,1fr))', gap:'10px', marginBottom:'1.5rem'}}>
        {SERVICES.map(s => (
          <div key={s.code}
            onClick={() => { setSelected(s); setResultat(null); setErreur('') }}
            style={{
              background: selected?.code === s.code ? '#1B4F8A' : 'white',
              color:      selected?.code === s.code ? 'white'   : '#2d3748',
              borderRadius: '14px',
              padding: '16px 10px',
              textAlign: 'center',
              cursor: 'pointer',
              border: selected?.code === s.code ? '2px solid #1B4F8A' : '2px solid #e2e8f0',
              transition: 'all 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
            }}>
            <div style={{fontSize:'32px', marginBottom:'6px'}}>{s.icon}</div>
            <div style={{fontWeight:'600', fontSize:'13px', marginBottom:'4px'}}>{s.nom}</div>
            <div style={{fontSize:'12px', opacity:0.8, fontWeight:'700'}}>{s.desc}</div>
          </div>
        ))}
      </div>

      {/* Confirmation */}
      {selected && (
        <div style={{background:'#f7fafc', borderRadius:'14px', padding:'1.25rem', marginBottom:'1rem', border:'1px solid #e2e8f0'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div>
              <div style={{fontWeight:'700', fontSize:'16px', color:'#1a202c', marginBottom:'6px'}}>
                {selected.icon} {selected.nom}
              </div>
              <div style={{color:'#718096', fontSize:'13px'}}>
                Montant : <strong style={{color:'#1a202c'}}>{(selected.montant/100).toLocaleString()} FCFA</strong>
              </div>
              <div style={{color:'#718096', fontSize:'13px', marginTop:'2px'}}>
                Solde après : <strong style={{color: etudiant.solde >= selected.montant ? '#1D9E75' : '#ef4444'}}>
                  {((etudiant.solde - selected.montant)/100).toLocaleString()} FCFA
                </strong>
              </div>
            </div>
            <button
              onClick={payer}
              disabled={loading || etudiant.solde < selected.montant}
              style={{
                background: etudiant.solde >= selected.montant ? '#1D9E75' : '#cbd5e0',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '10px',
                fontWeight: '700',
                fontSize: '14px',
                cursor: etudiant.solde >= selected.montant ? 'pointer' : 'not-allowed',
                whiteSpace: 'nowrap'
              }}>
              {loading ? 'Paiement...' : '✅ Confirmer'}
            </button>
          </div>
          {etudiant.solde < selected.montant && (
            <div style={{fontSize:'12px', color:'#ef4444', marginTop:'8px'}}>
              ⚠️ Solde insuffisant — il vous manque {((selected.montant - etudiant.solde)/100).toLocaleString()} FCFA
            </div>
          )}
        </div>
      )}

      {erreur && (
        <div style={{background:'#faece7', color:'#993c1d', padding:'12px 16px', borderRadius:'10px', fontSize:'14px', marginBottom:'1rem'}}>
          ⚠️ {erreur}
        </div>
      )}

      {resultat && (
        <div style={{background:'#e1f5ee', color:'#085041', padding:'16px', borderRadius:'12px', fontSize:'14px', border:'1px solid #5dcaa5'}}>
          <div style={{fontWeight:'700', marginBottom:'6px', fontSize:'16px'}}>✅ Paiement effectué !</div>
          <div>Montant débité : <strong>{(resultat.montant_debite/100).toLocaleString()} FCFA</strong></div>
          <div>Nouveau solde : <strong>{(resultat.solde_apres/100).toLocaleString()} FCFA</strong></div>
        </div>
      )}
    </div>
  )
}