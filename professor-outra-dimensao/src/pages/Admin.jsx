import { useState } from 'react'

export default function Admin({ onBack }) {
  const saved = JSON.parse(localStorage.getItem('teacher-surprise') || '{}')
  const [name, setName] = useState(saved.name || '')
  const [message, setMessage] = useState(saved.message || '')
  const [savedOk, setSavedOk] = useState(false)
  function save(e) {
    e.preventDefault()
    localStorage.setItem('teacher-surprise', JSON.stringify({ name, message }))
    setSavedOk(true)
  }
  return <main className="shell admin">
    <header className="topline"><span>FUNEC RIACHO</span><span>PERSONALIZAÇÃO</span></header>
    <section className="admin-card">
      <div className="eyebrow">PAINEL DE MISSÃO</div>
      <h1>Personalizar<br/><em>a surpresa</em></h1>
      <p>Preencha depois do sorteio. Por enquanto, os dados ficam salvos somente neste navegador.</p>
      <form onSubmit={save}>
        <label>Nome do professor</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Ex.: Prof. João" required />
        <label>Mensagem personalizada</label>
        <textarea value={message} onChange={e => setMessage(e.target.value)} rows="5" placeholder="Escreva uma mensagem especial…" required />
        <button className="primary">SALVAR PERSONALIZAÇÃO</button>
      </form>
      {savedOk && <p className="success">Personalização salva neste dispositivo!</p>}
      <button className="text-button" onClick={onBack}>← Voltar à experiência</button>
    </section>
  </main>
}
