import React, { useState } from 'react';
import { CheckCircle, XCircle, Trophy, RefreshCcw } from 'lucide-react';
import { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "In a pure P2P network, is there a central server holding all the data?",
    options: ["Yes, always", "No, data is distributed", "Only for login"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Which type of P2P network uses 'flooding' to find files?",
    options: ["Structured (DHT)", "Unstructured", "Hybrid"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is the dual role of a peer?",
    options: ["Client & Server", "Master & Slave", "Admin & User"],
    correctAnswer: 0
  }
];

export const Tab6Quiz: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (qId: number, optionIdx: number) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmit = () => {
    let s = 0;
    questions.forEach(q => {
        if (selectedAnswers[q.id] === q.correctAnswer) s++;
    });
    setScore(s);
    setShowResults(true);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <h3 className="text-2xl font-bold text-white">Knowledge Check</h3>
        </div>

        <div className="space-y-8">
            {questions.map((q, idx) => (
                <div key={q.id} className="border-b border-slate-700 pb-6 last:border-0">
                    <p className="text-lg text-slate-200 font-medium mb-4">{idx + 1}. {q.question}</p>
                    <div className="space-y-3">
                        {q.options.map((opt, oIdx) => {
                            const isSelected = selectedAnswers[q.id] === oIdx;
                            const isCorrect = q.correctAnswer === oIdx;
                            
                            let btnClass = "w-full text-left px-4 py-3 rounded-lg border transition-all ";
                            
                            if (showResults) {
                                if (isCorrect) btnClass += "bg-green-900/30 border-green-500 text-green-200";
                                else if (isSelected && !isCorrect) btnClass += "bg-red-900/30 border-red-500 text-red-200";
                                else btnClass += "bg-slate-700/50 border-slate-700 opacity-50";
                            } else {
                                if (isSelected) btnClass += "bg-cyan-900/30 border-cyan-500 text-cyan-200";
                                else btnClass += "bg-slate-700 hover:bg-slate-600 border-slate-600 text-slate-300";
                            }

                            return (
                                <button
                                    key={oIdx}
                                    onClick={() => handleSelect(q.id, oIdx)}
                                    className={btnClass}
                                >
                                    <div className="flex justify-between items-center">
                                        <span>{opt}</span>
                                        {showResults && isCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
                                        {showResults && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500" />}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>

        {showResults ? (
            <div className="mt-8 p-6 bg-slate-900 rounded-xl text-center animate-pulse-fast">
                <p className="text-slate-400 uppercase tracking-wider text-xs">Final Score</p>
                <div className="text-4xl font-bold text-white my-2">{score} / {questions.length}</div>
                <p className="text-slate-300 mb-4">
                    {score === questions.length ? "Perfect! You're a P2P expert." : "Good try! Review the tabs and try again."}
                </p>
                <button 
                    onClick={resetQuiz}
                    className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-full text-white flex items-center gap-2 mx-auto"
                >
                    <RefreshCcw className="w-4 h-4" /> Try Again
                </button>
            </div>
        ) : (
            <button
                onClick={handleSubmit}
                disabled={Object.keys(selectedAnswers).length < questions.length}
                className="w-full mt-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-white font-bold text-lg shadow-lg"
            >
                Submit Answers
            </button>
        )}
      </div>
    </div>
  );
};