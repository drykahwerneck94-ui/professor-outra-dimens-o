import { useState } from 'react'
import ARExperience from '../components/ARExperience.jsx'
import Surprise from '../components/Surprise.jsx'

const defaultMessage = 'Você foi selecionado para uma missão em outra dimensão. Infelizmente, continua tendo reunião pedagógica!'

export default function Home({ onAdmin }) {
  const [started, setStarted] = useState(false)
  const [showSurprise, setShowSurprise] = useState(false)
  const settings = JSON.parse(localStorage.getItem('teacher-surprise') || '{}')
  const teacherName = settings.name || 'Professor(a) especial'
  const message = settings.message || defaultMessage

  return <main className="shell">
    <header className="topline"><span>FUNEC RIACHO</span><span>EXPERIÊNCIA WEBAR</span></header>
    <section className="hero">
      <div className="eyebrow">PROJETO SECRETO · ACESSO AUTORIZADO</div>
      <div className="portal-mark" aria-hidden="true"><span>✦</span><b>◉</b><span>✦</span></div>
      <h1>PROFESSOR<br/><em>EM OUTRA</em><br/>DIMENSÃO</h1>
      <p className="lead">Uma missão especial espera por você.</p>
      {!started && <button className="primary" onClick={() => setStarted(true)}>INICIAR MISSÃO ↗</button>}
      {started && <ARExperience onFinish={() => setShowSurprise(true)} />}
      {showSurprise && <Surprise name={teacherName} message={message} />}
      <p className="hint">Aponte a câmera para o símbolo de portal impresso na caneca.</p>
    </section>
    <footer><span>CAFÉ · CAOS · COMPANHIA</span><button className="text-button" onClick={onAdmin}>Área de personalização</button></footer>
  </main>
}
