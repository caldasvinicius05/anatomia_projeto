export default function QuizScreen({ question, onAnswer }) {
  return (
    <div className="container">
      <div className="card">
        <h2>{question.text}</h2>

        {question.options.map((option) => (
          <button key={option} onClick={() => onAnswer(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
