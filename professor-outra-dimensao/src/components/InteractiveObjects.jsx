const objects = [
  ['☕', 'CAFÉ', 'Combustível oficial de quem ensina.'],
  ['📚', 'LIVROS & PROVAS', 'Corrigir é um exercício de fé.'],
  ['💻', 'TECNOLOGIA', 'Você reiniciou? Então vamos tentar de novo.'],
  ['🌀', 'MISSÕES', 'Ensinar, acolher, inspirar e respirar.']
]
export default function InteractiveObjects({ onSelect }) {
  return <div className="object-grid">
    {objects.map(([icon, title, message]) => <button className="object-card" key={title} onClick={() => onSelect({ title, message })}>
      <span>{icon}</span><b>{title}</b><small>Toque para descobrir</small>
    </button>)}
  </div>
}
