import { useState, useEffect } from 'react'
import './App.css'
const API = (import.meta.env.VITE_API_URL || 'http://localhost:8080') + '/api/transactions'
export default function Admin({ onBack, token }) {
  const [transactions, setTransactions] = useState([])
  const [search, setSearch] = useState('')
  const load = async () => { const res = await fetch(API, {headers:{Authorization:'Bearer '+token}}); setTransactions(await res.json()) }
  useEffect(()=>{ load() },[])
  const del = async (id) => { if(!confirm('Delete this?')) return; await fetch(`${API}/${id}`, {method:'DELETE', headers:{Authorization:'Bearer '+token}}); load() }
  const delAll = async () => { if(!confirm('Delete ALL?')) return; for(let t of transactions){ await fetch(`${API}/${t.id}`, {method:'DELETE', headers:{Authorization:'Bearer '+token}}) } load() }
  const filtered = transactions.filter(t => t.title?.toLowerCase().includes(search.toLowerCase()))
  const income = transactions.filter(t=>t.type==='INCOME').reduce((s,t)=>s+t.amount,0)
  const expense = transactions.filter(t=>t.type==='EXPENSE').reduce((s,t)=>s+t.amount,0)
  return (
    <div className="container">
      <button onClick={onBack} className="edit">Back</button>
      <h1>Admin Panel - JWT + Role ADMIN</h1>
      <div className="summary"><div className="card blue"><span>Total Transactions</span><b>{transactions.length}</b></div><div className="card green"><span>Total Income</span><b>Rs {income}</b></div><div className="card red"><span>Total Expense</span><b>Rs {expense}</b></div><div className="card"><span>Balance</span><b>Rs {income-expense}</b></div></div>
      <div className="filters"><input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} /><button onClick={load}>Refresh</button><button onClick={delAll} style={{background:'#dc2626',color:'white',border:0,padding:'10px 14px',borderRadius:8,cursor:'pointer'}}>Delete All</button></div>
      <div className="list">{filtered.length===0 && <p className="empty">No transactions.</p>}{filtered.map(t=>(<div key={t.id} className="row"><div><b>#{t.id} - {t.title}</b><small>{t.category} - {t.date} - {t.type} - User: {t.username||'Guest'}</small></div><div className={t.type==='INCOME'?'amt inc':'amt exp'}>Rs {t.amount}</div><button onClick={()=>del(t.id)} className="del">X</button></div>))}</div>
    </div>
  )
}


