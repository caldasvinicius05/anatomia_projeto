export default function ResultScreen({ score, total, restart }) {
  return (
    <div className="container">
      <div className="card">
        <h1>Aula Concluída</h1>

        <h2>Pontuação Final</h2>

        <h3>
          {score} / {total}
        </h3>

        <button onClick={restart}>Reiniciar</button>
      </div>
    </div>
  );
}
