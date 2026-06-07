import { useState, useEffect } from "react";

import { organs } from "./data/organs"
import { shuffleArray } from "./utils/shuffle";

import WelcomeScreen from "./screens/WelcomeScreen";

import LessonScreen from "./screens/LessonScreen";

import QuizScreen from "./screens/QuizScreen";

import ResultScreen from "./screens/ResultScreen";

function App() {
  const [screen, setScreen] = useState("welcome");

  const [currentIndex, setCurrentIndex] = useState(0);

  const [score, setScore] = useState(0);

  const [lessonOrgans] = useState(shuffleArray(organs));

  useEffect(() => {
    lessonOrgans.forEach((organ) => {
      const img = new Image();
      img.src = organ.image;
    });
  }, [lessonOrgans]);

  const startLesson = () => {
    setScreen("lesson");
  };

  const nextLesson = () => {
    if (currentIndex < lessonOrgans.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
      setScreen("quiz");
    }
  };

  const answerQuestion = (selected) => {
    const current = lessonOrgans[currentIndex];

    if (selected === current.question.answer) {
      setScore(score + 1);
    }

    if (currentIndex < lessonOrgans.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setScreen("result");
    }
  };

  const restart = () => {
    window.location.reload();
  };

  if (screen === "welcome") {
    return <WelcomeScreen onStart={startLesson} />;
  }

  if (screen === "lesson") {
    return (
      <LessonScreen
        organ={lessonOrgans[currentIndex]}
        onNext={nextLesson}
        currentIndex={currentIndex}
        totalLessons={lessonOrgans.length}
      />
    );
  }

  if (screen === "quiz") {
    return (
      <QuizScreen
        question={lessonOrgans[currentIndex].question}
        onAnswer={answerQuestion}
      />
    );
  }

  return (
    <ResultScreen score={score} total={lessonOrgans.length} restart={restart} />
  );
}

export default App;
