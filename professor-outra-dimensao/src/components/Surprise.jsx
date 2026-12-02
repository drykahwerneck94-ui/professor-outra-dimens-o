export default function Surprise({ name, message }) {
  return <section className="surprise">
    <div className="eyebrow">MISSÃO CONCLUÍDA</div>
    <div className="gift">✧ 🎁 ✧</div>
    <h2>VOCÊ FOI ESCOLHIDO(A)!</h2>
    <h3>{name}</h3>
    <p>{message}</p>
    <strong>FUNEC RIACHO · VOCÊ É DE OUTRA DIMENSÃO!</strong>
  </section>
}
