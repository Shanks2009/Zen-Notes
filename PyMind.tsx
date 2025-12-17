
import React, { useState, useEffect } from 'react';
import { BrainCircuit, Play, CheckCircle, XCircle, Trophy, Clock, Zap, RotateCcw } from 'lucide-react';
import { Storage } from '../utils/storage';

interface Question {
    id: number;
    type: 'output' | 'logic' | 'debug';
    question: string;
    codeSnippet?: string;
    options: string[];
    correctAnswer: number; // Index
    explanation: string;
    difficulty: 'easy' | 'medium' | 'hard';
}

const QUESTION_BANK: Question[] = [
    { id: 1, type: 'output', question: "What will be the output?", codeSnippet: "x = [1, 2, 3]\ny = x\ny.append(4)\nprint(x)", options: ["[1, 2, 3]", "[1, 2, 3, 4]", "Error", "None"], correctAnswer: 1, explanation: "Lists are mutable. y=x creates a reference, not a copy.", difficulty: 'medium' },
    { id: 2, type: 'output', question: "Predict the output:", codeSnippet: "for i in range(2, 5):\n    print(i, end=' ')", options: ["2 3 4 5", "2 3 4", "3 4 5", "Error"], correctAnswer: 1, explanation: "range excludes the stop value.", difficulty: 'easy' },
    { id: 3, type: 'logic', question: "Operator for exponentiation?", options: ["^", "**", "exp()", "//"], correctAnswer: 1, explanation: "** is power. ^ is XOR.", difficulty: 'easy' },
    { id: 4, type: 'debug', question: "Find error in tuple:", codeSnippet: "t = (1)", options: ["No error", "Missing comma", "Should be []", "Tuples cannot have 1 element"], correctAnswer: 1, explanation: "(1) is an int. (1,) is a tuple.", difficulty: 'medium' },
    { id: 5, type: 'output', question: "Output?", codeSnippet: "print('Python'[-2:])", options: ["on", "no", "py", "th"], correctAnswer: 0, explanation: "Negative slice from -2 index to end.", difficulty: 'hard' },
    { id: 6, type: 'output', question: "Output of bool conversion?", codeSnippet: "print(bool([]), bool([0]))", options: ["False True", "True True", "False False", "True False"], correctAnswer: 0, explanation: "Empty list is False. Non-empty list is True.", difficulty: 'medium' },
    { id: 7, type: 'logic', question: "Which is immutable?", options: ["List", "Dictionary", "Set", "Tuple"], correctAnswer: 3, explanation: "Tuples cannot be changed after creation.", difficulty: 'easy' },
    { id: 8, type: 'debug', question: "Correct way to open file safely?", codeSnippet: "# Which is best practice?", options: ["f = open('file')", "with open('file') as f:", "open('file').read()", "file.open()"], correctAnswer: 1, explanation: "'with' statement ensures file is closed automatically.", difficulty: 'medium' },
    { id: 9, type: 'output', question: "Output?", codeSnippet: "print(type(lambda x: x+1))", options: ["<class 'function'>", "<class 'lambda'>", "<class 'int'>", "Error"], correctAnswer: 0, explanation: "Lambdas are functions in Python.", difficulty: 'hard' },
    { id: 10, type: 'logic', question: "Keyword to define function?", options: ["func", "def", "function", "define"], correctAnswer: 1, explanation: "def is used to define functions.", difficulty: 'easy' },
    { id: 11, type: 'output', question: "Output?", codeSnippet: "x = {1, 2, 3}\nx.add(2)\nprint(x)", options: ["{1, 2, 3, 2}", "{1, 2, 3}", "Error", "{1, 2}"], correctAnswer: 1, explanation: "Sets contain unique elements. Adding duplicate does nothing.", difficulty: 'medium' },
    { id: 12, type: 'logic', question: "What is PEP 8?", options: ["Python Compiler", "Style Guide", "Virtual Env", "Database"], correctAnswer: 1, explanation: "PEP 8 is the style guide for Python code.", difficulty: 'easy' },
    { id: 13, type: 'debug', question: "What prints '10'?", codeSnippet: "x = '10'", options: ["print(x + 0)", "print(int(x))", "print(x * 1)", "print(float(x))"], correctAnswer: 1, explanation: "int(x) converts string '10' to integer 10. (Display format matches)", difficulty: 'easy' },
    { id: 14, type: 'output', question: "Output?", codeSnippet: "print(3 * '7')", options: ["21", "777", "37", "Error"], correctAnswer: 1, explanation: "String multiplication repeats the string.", difficulty: 'medium' },
    { id: 15, type: 'output', question: "Output?", codeSnippet: "print(10 // 3)", options: ["3.33", "3", "3.0", "4"], correctAnswer: 1, explanation: "// is floor division.", difficulty: 'easy' },
    { id: 16, type: 'logic', question: "Data type of {'a': 1}?", options: ["Set", "List", "Dictionary", "Tuple"], correctAnswer: 2, explanation: "Curly braces with key-value pairs is a dictionary.", difficulty: 'easy' },
    { id: 17, type: 'debug', question: "Identify the valid variable name:", options: ["2myVar", "my-var", "_myVar", "my Var"], correctAnswer: 2, explanation: "Variables cannot start with numbers, contain hyphens or spaces.", difficulty: 'medium' },
    { id: 18, type: 'output', question: "Output?", codeSnippet: "a = [1, 2]\nb = a[:]\na[0] = 9\nprint(b)", options: ["[9, 2]", "[1, 2]", "[9]", "Error"], correctAnswer: 1, explanation: "b = a[:] creates a shallow copy. Modifying a doesn't affect b.", difficulty: 'hard' },
    { id: 19, type: 'output', question: "Output?", codeSnippet: "print(not 0)", options: ["False", "True", "0", "1"], correctAnswer: 1, explanation: "0 is Falsy. not 0 is True.", difficulty: 'medium' },
    { id: 20, type: 'logic', question: "Method to remove last item from list?", options: ["delete()", "remove()", "pop()", "push()"], correctAnswer: 2, explanation: "pop() removes and returns the last element by default.", difficulty: 'easy' },
];

export const PyGame: React.FC = () => {
    const [gameState, setGameState] = useState<'menu' | 'playing' | 'result'>('menu');
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [timer, setTimer] = useState(30);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
    const [gameQuestions, setGameQuestions] = useState<Question[]>([]);
    const [gameOverMessage, setGameOverMessage] = useState("Well Played!");

    useEffect(() => {
        let interval: any;
        if (gameState === 'playing' && timer > 0 && !feedback) {
            interval = setInterval(() => setTimer(prev => prev - 1), 1000);
        } else if (timer === 0 && !feedback) {
            handleAnswer(-1); // Time out
        }
        return () => clearInterval(interval);
    }, [gameState, timer, feedback]);

    const startGame = () => {
        // Fetch solved IDs
        const stats = Storage.getStats();
        const solvedIds = stats.solvedQuestionIds || [];
        
        // Filter available questions
        let available = QUESTION_BANK.filter(q => !solvedIds.includes(q.id));
        
        // If run out or low, reset or recycle
        if (available.length < 5) {
             if(available.length === 0 && solvedIds.length > 0) {
                 // Reset history for infinite play
                 stats.solvedQuestionIds = [];
                 Storage.saveStats(stats);
                 available = [...QUESTION_BANK];
             } else {
                 // Mix remaining with some solved ones if needed, or just play remaining
             }
        }

        const count = Math.min(5, available.length);
        const shuffled = available.sort(() => 0.5 - Math.random()).slice(0, count);
        
        setGameQuestions(shuffled);
        setCurrentQIndex(0);
        setScore(0);
        setStreak(0);
        setTimer(30);
        setGameState('playing');
        setFeedback(null);
        setSelectedOption(null);
    };

    const handleAnswer = (index: number) => {
        setSelectedOption(index);
        const currentQ = gameQuestions[currentQIndex];
        
        if (index === currentQ.correctAnswer) {
            setFeedback('correct');
            setScore(prev => prev + 10 + (streak * 2)); // Streak bonus
            setStreak(prev => prev + 1);
            
            // Persist as solved
            const stats = Storage.getStats();
            if(!stats.solvedQuestionIds) stats.solvedQuestionIds = [];
            if(!stats.solvedQuestionIds.includes(currentQ.id)) {
                stats.solvedQuestionIds.push(currentQ.id);
                Storage.saveStats(stats);
            }

        } else {
            setFeedback('wrong');
            setStreak(0);
        }

        setTimeout(() => {
            if (currentQIndex < gameQuestions.length - 1) {
                setCurrentQIndex(prev => prev + 1);
                setTimer(30);
                setFeedback(null);
                setSelectedOption(null);
            } else {
                setGameState('result');
            }
        }, 2000);
    };

    return (
        <div className="h-full p-6 flex flex-col items-center justify-center bg-[#111] text-white font-sans overflow-hidden relative rounded-3xl">
            
            {/* Background Neural Network Effect (CSS) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #00ff00 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            {gameState === 'menu' && (
                <div className="text-center z-10 animate-in zoom-in duration-300">
                    <div className="mb-6 inline-block p-6 rounded-full bg-green-900/30 border-2 border-green-500 shadow-[0_0_30px_rgba(0,255,0,0.3)]">
                        <BrainCircuit size={64} className="text-green-400" />
                    </div>
                    <h1 className="text-5xl font-black mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">PyGame</h1>
                    <p className="text-gray-400 mb-8 max-w-md mx-auto">Master Computer Science logic through rapid-fire puzzles.</p>
                    
                    <button 
                        onClick={startGame}
                        className="group relative px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto"
                    >
                        <Play fill="currentColor" /> START CHALLENGE
                    </button>
                </div>
            )}

            {gameState === 'playing' && gameQuestions.length > 0 && (
                <div className="w-full max-w-2xl z-10">
                    {/* Header Stats */}
                    <div className="flex justify-between items-center mb-6 bg-gray-900/80 p-4 rounded-xl border border-gray-700 backdrop-blur-sm">
                        <div className="flex items-center gap-2 text-yellow-400">
                             <Trophy size={20} /> <span className="font-bold text-xl">{score}</span>
                        </div>
                        <div className="flex items-center gap-2 text-blue-400">
                             <Clock size={20} /> <span className={`font-mono font-bold text-xl ${timer < 10 ? 'text-red-500 animate-pulse' : ''}`}>{timer}s</span>
                        </div>
                        <div className="flex items-center gap-2 text-orange-500">
                             <Zap size={20} fill="currentColor" /> <span className="font-bold text-xl">x{streak}</span>
                        </div>
                    </div>

                    {/* Question Card */}
                    <div className="bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-700 relative overflow-hidden">
                        <div className="absolute top-0 left-0 h-1.5 bg-green-500 transition-all duration-500" style={{ width: `${((currentQIndex + 1) / gameQuestions.length) * 100}%` }}></div>

                        <div className="mb-6">
                            <span className="inline-block px-3 py-1 bg-gray-700 rounded text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                                {gameQuestions[currentQIndex].type}
                            </span>
                            <h2 className="text-2xl font-bold mb-4">{gameQuestions[currentQIndex].question}</h2>
                            
                            {gameQuestions[currentQIndex].codeSnippet && (
                                <pre className="bg-black p-4 rounded-xl font-mono text-green-400 text-sm overflow-x-auto border-l-4 border-green-600 shadow-inner">
                                    <code>{gameQuestions[currentQIndex].codeSnippet}</code>
                                </pre>
                            )}
                        </div>

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {gameQuestions[currentQIndex].options.map((opt, idx) => {
                                let btnClass = "bg-gray-700 hover:bg-gray-600 border-gray-600";
                                if (selectedOption !== null) {
                                    if (idx === gameQuestions[currentQIndex].correctAnswer) btnClass = "bg-green-600 border-green-400 ring-2 ring-green-400";
                                    else if (idx === selectedOption) btnClass = "bg-red-600 border-red-400";
                                    else btnClass = "bg-gray-700 opacity-50";
                                }

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => !feedback && handleAnswer(idx)}
                                        disabled={feedback !== null}
                                        className={`p-4 rounded-xl text-left font-medium transition-all border-2 ${btnClass} flex justify-between items-center`}
                                    >
                                        <span className="font-mono">{['A', 'B', 'C', 'D'][idx]}. {opt}</span>
                                        {feedback && idx === gameQuestions[currentQIndex].correctAnswer && <CheckCircle className="text-white" size={20} />}
                                        {feedback && idx === selectedOption && idx !== gameQuestions[currentQIndex].correctAnswer && <XCircle className="text-white" size={20} />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {gameState === 'result' && (
                 <div className="text-center z-10 bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-700 max-w-md w-full animate-in zoom-in duration-300">
                     <div className="mb-4">
                         <Trophy size={64} className="text-yellow-400 mx-auto" />
                     </div>
                     <h2 className="text-3xl font-bold mb-2">{score > 30 ? "Excellent!" : "Well Played!"}</h2>
                     <div className="text-6xl font-black text-white mb-6">{score}<span className="text-2xl text-gray-500 font-medium">pts</span></div>
                     <button 
                        onClick={startGame}
                        className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                     >
                        <RotateCcw size={18} /> Play Again
                     </button>
                 </div>
            )}
        </div>
    );
};
