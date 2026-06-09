import { useState } from 'react'
import api from '../api'

export default function Recharger() {
  const [rfid, setRfid]       = useState('')
  const [montant, setMontant] = useState('')
  const [msg, setMsg]         = useState('')
  const [type, setType]       = useState('')
  const [loading, setLoading] = useState(false)

  const recharger = async () => {
    if (!rfid.trim() || !montant) return
    const montantCentimes = Math.round(parseFloat(montant) * 100)
    if (isNaN(montantCentimes) || montantCentimes <= 0) {
      setMsg('Montant invalide'); setType('error'); return
    }
    setMsg(''); setLoading(true)
    try {
      const r = await api.post('/rechargement', {
        rfid: rfid.trim(),
        montant: montantCentimes,
        admin_id: 'ADMIN-001'
      })
      setMsg('Rechargement effectué ! Nouveau solde : ' + (r.data.data.solde_apres/100).toLocaleString() + ' FCFA')
      setType('success')
      setRfid(''); setMontant('')
    } catch (e) {
      setMsg(e.response?.data?.error || 'Erreur réseau')
      setType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 style={{fontSize:'22px',fontWeight:'700',marginBottom:'1.5rem',color:'#1B4F8A'}}>
        Recharger un compte
      </h1>
      <div className="card" style={{maxWidth:'500px'}}>
        <h2>Rechargement par carte RFID</h2>
        <div className="form-group">
          <label>UID de la carte RFID</label>
          <input value={rfid} onChange={e => setRfid(e.target.value)} placeholder="ex: AA:BB:CC:11" />
        </div>
        <div className="form-group">
          <label>Montant à recharger (FCFA)</label>
          <input value={montant} onChange={e => setMontant(e.target.value)} placeholder="ex: 5000" type="number" min="1" />
        </div>
        <button className="btn btn-success" onClick={recharger} disabled={loading}>
          {loading ? 'Traitement...' : 'Recharger'}
        </button>
        {msg && <div className={`alert alert-${type}`}>{msg}</div>}
      </div>
    </div>
  )
}