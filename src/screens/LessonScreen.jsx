import SignLanguageVideo from "../components/SignLanguageVideo";

export default function LessonScreen({
  organ,
  onNext,
  currentIndex,
  totalLessons,
}) {
  const progress = ((currentIndex + 1) / totalLessons) * 100;

  return (
    <div className="container">
      <div className="card">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <p>
          Aula {currentIndex + 1} de {totalLessons}
        </p>

        <h2>{organ.name}</h2>

        <img src={organ.image} alt={organ.name} className="organ-image" />

        <SignLanguageVideo videoUrl={organ.signVideo} />

        <p>{organ.description}</p>

        <button onClick={onNext}>Próximo</button>
      </div>
    </div>
  );
}
