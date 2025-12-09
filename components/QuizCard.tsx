
import React, { useState } from 'react';
import { FLASHCARDS, QUIZ_QUESTIONS } from '../constants';
import { progressService } from '../services/progressService';

const QuizCard: React.FC = () => {
  const [mode, setMode] = useState<'flashcard' | 'quiz'>('flashcard');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleNextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
        setCurrentCardIndex((prev) => (prev + 1) % FLASHCARDS.length);
    }, 150);
  };

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === QUIZ_QUESTIONS[currentQuizIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuizIndex === QUIZ_QUESTIONS.length - 1) {
      setQuizFinished(true);
      progressService.saveQuizScore(score, QUIZ_QUESTIONS.length);
    } else {
      setSelectedOption(null);
      setShowExplanation(false);
      setCurrentQuizIndex((prev) => prev + 1);
    }
  };

  const resetQuiz = () => {
    setScore(0);
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setQuizFinished(false);
  };

  return (
    <div className="pb-20 min-h-screen bg-gray-50 flex flex-col items-center pt-8 px-4">
      <div className="bg-white p-1 rounded-full shadow-sm border border-gray-200 flex mb-8">
        <button
          onClick={() => setMode('flashcard')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === 'flashcard' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500'
          }`}
        >
          Flashcards
        </button>
        <button
          onClick={() => setMode('quiz')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === 'quiz' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500'
          }`}
        >
          Practice Quiz
        </button>
      </div>

      {mode === 'flashcard' ? (
        <div className="w-full max-w-sm">
          <div className="perspective-1000 h-64 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
            <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
              <div className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-xl flex flex-col items-center justify-center p-8 border border-gray-100">
                <span className="text-indigo-500 font-semibold text-xs uppercase tracking-widest mb-4">
                    {FLASHCARDS[currentCardIndex].category}
                </span>
                <h3 className="text-xl font-bold text-center text-gray-800">
                  {FLASHCARDS[currentCardIndex].question}
                </h3>
                <p className="absolute bottom-6 text-xs text-gray-400">Tap to flip</p>
              </div>
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-indigo-600 rounded-2xl shadow-xl flex flex-col items-center justify-center p-8 text-white">
                <h3 className="text-xl font-bold text-center">
                  {FLASHCARDS[currentCardIndex].answer}
                </h3>
              </div>
            </div>
          </div>
          <div className="mt-8 flex justify-center">
            <button
              onClick={(e) => { e.stopPropagation(); handleNextCard(); }}
              className="px-8 py-3 bg-white border border-gray-200 rounded-full text-gray-700 font-medium shadow-sm hover:shadow-md transition-all active:scale-95"
            >
              Next Card
            </button>
          </div>
        </div>
      ) : quizFinished ? (
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden text-center p-8">
           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
           </div>
           <h2 className="text-2xl font-bold text-gray-800">Quiz Completed!</h2>
           <p className="text-gray-500 mt-2">You scored</p>
           <p className="text-5xl font-black text-indigo-600 my-4">{score}<span className="text-xl text-gray-400 font-normal">/{QUIZ_QUESTIONS.length}</span></p>
           <button
              onClick={resetQuiz}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-md hover:bg-indigo-700 active:scale-95 transition-all"
           >
              Try Again
           </button>
        </div>
      ) : (
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-indigo-50 px-6 py-4 flex justify-between items-center border-b border-indigo-100">
             <span className="text-indigo-900 font-bold">Question {currentQuizIndex + 1}</span>
             <span className="text-indigo-600 text-sm font-medium">Score: {score}</span>
          </div>
          
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">
              {QUIZ_QUESTIONS[currentQuizIndex].question}
            </h3>
            
            <div className="space-y-3">
              {QUIZ_QUESTIONS[currentQuizIndex].options.map((option, idx) => {
                 let btnClass = "border-gray-200 hover:bg-gray-50 text-gray-700";
                 if (selectedOption !== null) {
                    if (idx === QUIZ_QUESTIONS[currentQuizIndex].correctAnswer) btnClass = "bg-green-100 border-green-300 text-green-800";
                    else if (idx === selectedOption) btnClass = "bg-red-100 border-red-300 text-red-800";
                    else btnClass = "opacity-50 border-gray-100";
                 }
                 return (
                    <button
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        disabled={selectedOption !== null}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all font-medium ${btnClass}`}
                    >
                        {option}
                    </button>
                 );
              })}
            </div>

            {showExplanation && (
                <div className="mt-6 p-4 bg-blue-50 rounded-xl text-sm text-blue-800">
                    <span className="font-bold block mb-1">Explanation:</span>
                    {QUIZ_QUESTIONS[currentQuizIndex].explanation}
                </div>
            )}
          </div>
          
          <div className="p-4 bg-gray-50 flex justify-end">
             <button
                onClick={handleNextQuestion}
                disabled={selectedOption === null}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium shadow-md hover:bg-indigo-700 disabled:opacity-50 transition-all"
             >
                {currentQuizIndex === QUIZ_QUESTIONS.length - 1 ? 'Finish' : 'Next'}
             </button>
          </div>
        </div>
      )}
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default QuizCard;
