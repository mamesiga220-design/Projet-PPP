import { useState } from 'react'
import api from '../api'

export default function Historique() {
  const [rfid, setRfid]               = useState('')
  const [transactions, setTransactions] = useState([])
  const [erreur, setErreur]           = useState('')
  const [loading, setLoading]         = useState(false)

  const charger = async () => {
    if (!rfid.trim()) return
    setErreur(''); setLoading(true)
    try {
      const r = await api.get('/historique/' + rfid.trim() + '?limit=50')
      setTransactions(r.data.data)
    } catch (e) {
      setErreur(e.response?.data?.error || 'Erreur réseau')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 style={{fontSize:'22px',fontWeight:'700',marginBottom:'1.5rem',color:'#1B4F8A'}}>
        Historique des transactions
      </h1>
      <div className="card">
        <h2>Recherche par carte RFID</h2>
        <div style={{display:'flex',gap:'1rem',alignItems:'flex-end'}}>
          <div className="form-group" style={{flex:1,marginBottom:0}}>
            <label>UID de la carte RFID</label>
            <input value={rfid} onChange={e => setRfid(e.target.value)} placeholder="ex: AA:BB:CC:11" onKeyDown={e => e.key==='Enter'&&charger()} />
          </div>
          <button className="btn btn-primary" onClick={charger} disabled={loading}>
            {loading ? 'Chargement...' : 'Charger'}
          </button>
        </div>
        {erreur && <div className="alert alert-error">{erreur}</div>}
      </div>

      {transactions.length > 0 && (
        <div className="card">
          <h2>Résultats ({transactions.length} transactions)</h2>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Service</th>
                <th>Type</th>
                <th>Montant</th>
                <th>Solde après</th>
                <th>Fraude</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td>{new Date(t.created_at).toLocaleString('fr-FR')}</td>
                  <td>{t.service}</td>
                  <td>
                    <span className={`badge ${t.type_op==='DEBIT' ? 'badge-warning' : 'badge-success'}`}>
                      {t.type_op}
                    </span>
                  </td>
                  <td>{(t.montant/100).toLocaleString()} FCFA</td>
                  <td>{(t.solde_apres/100).toLocaleString()} FCFA</td>
                  <td>
                    <span className={`badge ${t.est_fraude ? 'badge-danger' : 'badge-success'}`}>
                      {t.est_fraude ? 'Suspect' : 'Normal'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}