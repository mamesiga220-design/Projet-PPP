import { useEffect, useState } from 'react'
import api from '../api'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    api.get('/stats/dashboard')
      .then(r => setStats(r.data.data))
      .catch(() => setErreur('Impossible de charger les statistiques'))
  }, [])

  return (
    <div>
      <h1 style={{fontSize:'22px',fontWeight:'700',marginBottom:'1.5rem',color:'#1B4F8A'}}>
        Tableau de bord
      </h1>

      {erreur && <div className="alert alert-error">{erreur}</div>}

      {stats && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Transactions (7 jours)</div>
              <div className="stat-value">{stats.transactions_7j.total}</div>
              <div className="stat-sub">Volume : {(stats.transactions_7j.volume/100).toLocaleString()} FCFA</div>
            </div>
            <div className="stat-card green">
              <div className="stat-label">Étudiants actifs</div>
              <div className="stat-value">{stats.etudiants_actifs}</div>
              <div className="stat-sub">comptes actifs</div>
            </div>
            <div className="stat-card red">
              <div className="stat-label">Alertes fraude</div>
              <div className="stat-value">{stats.alertes_fraude}</div>
              <div className="stat-sub">non traitées</div>
            </div>
          </div>

          <div className="card">
            <h2>Activité par service (7 derniers jours)</h2>
            <table>
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Transactions</th>
                  <th>Volume total</th>
                </tr>
              </thead>
              <tbody>
                {stats.par_service.map(s => (
                  <tr key={s.nom}>
                    <td>{s.nom}</td>
                    <td>{s.nb}</td>
                    <td>{(s.total/100).toLocaleString()} FCFA</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}