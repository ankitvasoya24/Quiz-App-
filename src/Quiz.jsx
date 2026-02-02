import React, { useState } from "react";
import questions from './Question';

const Quiz = () => {
  
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentQ].answer) {
      setScore(score + 1);
    }
  
    const nextQ = currentQ + 1;
    if (nextQ < questions.length) {
      setCurrentQ(nextQ);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="quiz-container">
      {showResult ? (
        <div className="result">
          <h2>Quiz Completed!</h2>
          <p>
            Your Score: {score} / {questions.length}
          </p>
          <button onClick={restartQuiz} style={{backgroundColor:'red',color:'white',padding:'5px'}}>Restart Quiz</button>
        </div>
      ) : (
        <div className="question-card">
          <h2>{questions[currentQ].question}</h2>
          <div className="options">
            {questions[currentQ].options.map((option, index) => (
              <button key={index} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
          <p>
            Question {currentQ + 1} of {questions.length}
          </p>
        </div>
      )}
    </div>
  );
};

export default Quiz;