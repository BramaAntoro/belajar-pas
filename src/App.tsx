import { useEffect, useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { QuizScreen } from "./components/QuizScreen";
import { LeadForm } from "./components/LeadForm";
import { ResultScreen } from "./components/ResultScreen";
import type { LearningType } from "./data/results";
import { resultContent } from "./data/results";
import { scoreAnswers } from "./lib/scoring";
import "./App.css";

type Screen = "landing" | "quiz" | "form" | "result";

function App() {
  const [screen, setScreen] = useState<Screen>(() =>
    window.location.pathname === "/kuis" ? "quiz" : "landing",
  );
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(LearningType | undefined)[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const score = scoreAnswers(answers);
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    const handlePopState = () =>
      setScreen(window.location.pathname === "/kuis" ? "quiz" : "landing");
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const goToQuiz = () => window.history.pushState({}, "", "/kuis");
  const startQuiz = () => {
    setAnswers([]);
    setQuestionIndex(0);
    goToQuiz();
    setScreen("quiz");
  };
  const resetQuiz = () => {
    setQuestionIndex(0);
    setAnswers([]);
    setName("");
    setEmail("");
    setSubmitted(false);
    goToQuiz();
    setScreen("quiz");
  };
  const chooseAnswer = (answer: LearningType) =>
    setAnswers((current) => {
      const next = [...current];
      next[questionIndex] = answer;
      return next;
    });
  const submitForm = () => {
    setSubmitted(true);
    if (name.trim().length >= 2 && emailValid) setScreen("result");
  };

  if (screen === "landing") return <LandingPage onStart={startQuiz} />;
  if (screen === "quiz")
    return (
      <QuizScreen
        questionIndex={questionIndex}
        answers={answers}
        onAnswer={chooseAnswer}
        onBack={() => setQuestionIndex((index) => index - 1)}
        onNext={() =>
          questionIndex === 7
            ? setScreen("form")
            : setQuestionIndex((index) => index + 1)
        }
      />
    );
  if (screen === "form")
    return (
      <LeadForm
        name={name}
        email={email}
        submitted={submitted}
        onNameChange={setName}
        onEmailChange={setEmail}
        onSubmit={submitForm}
        onBack={() => setScreen("quiz")}
      />
    );
  const result = score.type ? resultContent[score.type] : null;
  return result ? (
    <ResultScreen
      name={name.trim()}
      result={result}
      score={score.counts}
      tied={score.tied}
      onReset={resetQuiz}
    />
  ) : null;
}

export default App;
