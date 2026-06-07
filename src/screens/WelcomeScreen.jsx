export default function WelcomeScreen({ onStart }) {
  return (
    <div className="container">
      <div className="card">
        <h1>Bem-vindos às Aulas de Anatomia</h1>

        <p>Aprenda anatomia através de imagens, Libras e desafios.</p>

        <button onClick={onStart}>Iniciar Aula</button>
      </div>
    </div>
  );
}
