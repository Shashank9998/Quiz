// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App



// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// const questions = [
//   {
//     question: "Which hook is used for side effects in React?",
//     options: ["useState", "useEffect", "useContext", "useReducer"],
//     answer: "useEffect",
//   },
//   {
//     question: "What does Vite mean in French?",
//     options: ["Fast", "Light", "Tool", "Build"],
//     answer: "Fast",
//   },
// ];

// export default function QuizApp() {
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [score, setScore] = useState(0);
//   const [showScore, setShowScore] = useState(false);
//   const [highScore, setHighScore] = useState(
//     localStorage.getItem('highScore') || 0
//   );

//   const handleAnswer = (selected) => {
//     if (selected === questions[currentQuestion].answer) {
//       setScore(score + 1);
//     }

//     const nextQuestion = currentQuestion + 1;
//     if (nextQuestion < questions.length) {
//       setCurrentQuestion(nextQuestion);
//     } else {
//       setShowScore(true);
//       if (score + 1 > highScore) {
//         setHighScore(score + 1);
//         localStorage.setItem('highScore', score + 1);
//       }
//     }
//   };

//   const resetQuiz = () => {
//     setCurrentQuestion(0);
//     setScore(0);
//     setShowScore(false);
//   };

//   return (
//     <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
//       <div className="max-w-md w-full bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700">
//         <AnimatePresence mode="wait">
//           {showScore ? (
//             <motion.div
//               key="score"
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               className="text-center"
//             >
//               <h2 className="text-3xl font-bold mb-4">Quiz Finished!</h2>
//               <p className="text-xl mb-2">You scored {score} out of {questions.length}</p>
//               <p className="text-slate-400 mb-6">High Score: {highScore}</p>
//               <button 
//                 onClick={resetQuiz}
//                 className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl transition"
//               >
//                 Try Again
//               </button>
//             </motion.div>
//           ) : (
//             <motion.div
//               key={currentQuestion}
//               initial={{ x: 20, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               exit={{ x: -20, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="mb-8">
//                 <span className="text-indigo-400 font-medium">Question {currentQuestion + 1}/{questions.length}</span>
//                 <h2 className="text-2xl font-semibold mt-2 leading-tight">
//                   {questions[currentQuestion].question}
//                 </h2>
//               </div>

//               <div className="space-y-3">
//                 {questions[currentQuestion].options.map((option) => (
//                   <button
//                     key={option}
//                     onClick={() => handleAnswer(option)}
//                     className="w-full text-left p-4 rounded-xl bg-slate-700 hover:bg-slate-600 border border-slate-600 transition-colors"
//                   >
//                     {option}
//                   </button>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

const questions = [
  { q: "Which hook handles side effects?", a: "useEffect", o: ["useState", "useEffect", "useMemo", "useRef"] },
  { q: "What is the default port for Vite?", a: "5173", o: ["3000", "8080", "5173", "5000"] },
  { q: "Which CSS framework uses utility classes?", a: "Tailwind", o: ["Bootstrap", "Tailwind", "Sass", "Bulma"] },
  { q: "What does JSX stand for?", a: "JavaScript XML", o: ["JS Extension", "JavaScript XML", "Java Syntax", "JSON XML"] },
  { q: "React is maintained by which company?", a: "Meta", o: ["Google", "Amazon", "Meta", "Microsoft"] },
  { q: "Which command starts a Vite project?", a: "npm run dev", o: ["npm start", "npm run dev", "npm serve", "vite go"] },
  { q: "Virtual DOM improves what?", a: "Performance", o: ["Security", "Performance", "Storage", "SEO"] },
  { q: "What is GSAP used for?", a: "Animations", o: ["Database", "State", "Animations", "Routing"] },
  { q: "Which hook stores a mutable value?", a: "useRef", o: ["useRef", "useValue", "useState", "useMemo"] },
  { q: "How do you pass data to components?", a: "Props", o: ["State", "Props", "Params", "Links"] },
  { q: "What is the 'alt' attribute for?", a: "Images", o: ["Links", "Buttons", "Images", "Scripts"] },
  { q: "Which is a 'Strict Mode' benefit?", a: "Finding bugs", o: ["Faster UI", "Finding bugs", "Auto-save", "Dark mode"] },
  { q: "What does 'L' in LocalStorage mean?", a: "Local", o: ["List", "Live", "Local", "Link"] },
  { q: "Framer Motion is built for?", a: "React", o: ["Vue", "Angular", "React", "Svelte"] },
  { q: "What is a 'Pure Component'?", a: "Same props, same output", o: ["No state", "No props", "Same props, same output", "Fast UI"] },
  { q: "Redux is mainly for?", a: "State management", o: ["Routing", "State management", "Styling", "API"] },
  { q: "What is the 'key' prop for?", a: "List identity", o: ["Styling", "List identity", "Events", "Storage"] },
  { q: "Which tool bundles JavaScript?", a: "Webpack", o: ["Babel", "Webpack", "PostCSS", "Prettier"] },
  { q: "What is a React Fragment?", a: "<></>", o: ["<div>", "<span>", "<></>", "<section>"] },
  { q: "Conditional rendering uses?", a: "Ternary operator", o: ["Loops", "Ternary operator", "Classes", "Styles"] }
];

export default function LuxuryQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gameState, setGameState] = useState('start'); // 'start', 'quiz', 'end'
  const progressRef = useRef(null);

  // GSAP Timer Progress Bar
  useEffect(() => {
    if (gameState === 'quiz') {
      gsap.to(progressRef.current, {
        width: `${(timeLeft / 20) * 100}%`,
        duration: 1,
        ease: "power1.out",
        backgroundColor: timeLeft < 5 ? "#ef4444" : "#10b981"
      });

      if (timeLeft === 0) handleNext(false);
      const timer = setInterval(() => setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, gameState]);

  const handleNext = (isCorrect) => {
    if (isCorrect) setScore(score + 1);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setTimeLeft(20);
    } else {
      setGameState('end');
      const saved = localStorage.getItem('quizHigh') || 0;
      if (score > saved) localStorage.setItem('quizHigh', score);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 font-sans selection:bg-emerald-500/30">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
            className="text-center z-10">
            <h1 className="text-6xl font-black text-white mb-6 tracking-tighter">THE <span className="text-emerald-400">QUIZ</span></h1>
            <button onClick={() => setGameState('quiz')} className="px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition">START CHALLENGE</button>
          </motion.div>
        )}

        {gameState === 'quiz' && (
          <motion.div key={current} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
            className="w-full max-w-2xl bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl z-10">
            
            <div className="flex justify-between items-end mb-6">
              <span className="text-zinc-500 font-mono">QUESTION {current + 1}/20</span>
              <span className={`text-2xl font-mono ${timeLeft < 5 ? 'text-red-500' : 'text-white'}`}>{timeLeft}s</span>
            </div>

            {/* GSAP Progress Bar */}
            <div className="h-1 w-full bg-zinc-800 rounded-full mb-10 overflow-hidden">
              <div ref={progressRef} className="h-full bg-emerald-500 w-full" />
            </div>

            <h2 className="text-3xl font-bold text-white mb-8 leading-snug">{questions[current].q}</h2>

            <div className="grid grid-cols-1 gap-4">
              {questions[current].o.map((opt) => (
                <button key={opt} onClick={() => handleNext(opt === questions[current].a)}
                  className="group relative p-5 bg-zinc-800/50 border border-white/5 rounded-2xl text-left text-zinc-300 hover:text-white hover:bg-zinc-800 hover:border-emerald-500/50 transition-all">
                  <span className="relative z-10">{opt}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {gameState === 'end' && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center z-10">
            <h2 className="text-5xl font-bold text-white mb-2">Result</h2>
            <p className="text-7xl font-black text-emerald-400 mb-6">{score * 5}%</p>
            <p className="text-zinc-400 mb-8 font-mono">Best Score: {localStorage.getItem('quizHigh') || 0}/20</p>
            <button onClick={() => window.location.reload()} className="px-8 py-3 border border-white/20 text-white rounded-full hover:bg-white hover:text-black transition">REPLAY</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}