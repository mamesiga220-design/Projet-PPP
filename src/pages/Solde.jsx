import { useState } from 'react'
import api from '../api'

export default function Solde() {
  const [rfid, setRfid]     = useState('')
  const [data, setData]     = useState(null)
  const [erreur, setErreur] = useState('')
  const [loading, setLoading] = useState(false)

  const consulter = async () => {
    if (!rfid.trim()) return
    setErreur(''); setData(null); setLoading(true)
    try {
      const r = await api.get('/comptes/' + rfid.trim())
      setData(r.data.data)
    } catch (e) {
      setErreur(e.response?.data?.error || 'Erreur réseau')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 style={{fontSize:'22px',fontWeight:'700',marginBottom:'1.5rem',color:'#1B4F8A'}}>
        Consulter un solde
      </h1>
      <div className="card" style={{maxWidth:'500px'}}>
        <h2>Recherche par carte RFID</h2>
        <div className="form-group">
          <label>UID de la carte RFID</label>
          <input
            value={rfid}
            onChange={e => setRfid(e.target.value)}
            placeholder="ex: AA:BB:CC:11"
            onKeyDown={e => e.key === 'Enter' && consulter()}
          />
        </div>
        <button className="btn btn-primary" onClick={consulter} disabled={loading}>
          {loading ? 'Recherche...' : 'Consulter'}
        </button>

        {erreur && <div className="alert alert-error">{erreur}</div>}

        {data && (
          <div className="result-box">
            <div className="result-row">
              <span className="result-label">Nom</span>
              <span className="result-value">{data.prenom} {data.nom}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Numéro étudiant</span>
              <span className="result-value">{data.numero_etud}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Solde</span>
              <span className="solde-amount">{(data.solde/100).toLocaleString()} FCFA</span>
            </div>
            <div className="result-row">
              <span className="result-label">Statut</span>
              <span className={`badge ${data.bloque ? 'badge-danger' : 'badge-success'}`}>
                {data.bloque ? 'Bloqué' : 'Actif'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}