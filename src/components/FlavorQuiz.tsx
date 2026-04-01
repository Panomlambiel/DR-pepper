import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, RotateCcw } from 'lucide-react';

export default function FlavorQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const questions = [
    {
      q: "How do you like your energy?",
      options: ["Classic & Steady", "Bold & Intense", "Smooth & Sweet", "Light & Crisp"]
    },
    {
      q: "What's your favorite vibe?",
      options: ["Vintage Cool", "Modern Minimalist", "Sweet & Playful", "Mysterious & Deep"]
    }
  ];

  const handleAnswer = (ans: string) => {
    const newAnswers = [...answers, ans];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Simple logic for result
      if (newAnswers[0].includes("Classic")) setResult("Dr Pepper Original");
      else if (newAnswers[0].includes("Bold")) setResult("Dr Pepper Zero Sugar");
      else if (newAnswers[0].includes("Smooth")) setResult("Dr Pepper & Cream Soda");
      else setResult("Dr Pepper Cherry");
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto glass-morphism p-12 rounded-[3rem] border-drpepper-gold/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkles size={120} />
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="relative z-10"
            >
              <span className="text-drpepper-gold font-black tracking-[0.3em] uppercase text-[10px] mb-4 block">
                Flavor Matchmaker
              </span>
              <h2 className="text-3xl md:text-4xl font-black mb-8 uppercase italic">
                Discover Your <span className="text-drpepper-red">Perfect</span> Blend
              </h2>
              
              <div className="mb-8">
                <p className="text-sm font-bold text-drpepper-cream/40 uppercase tracking-widest mb-4">
                  Question {step + 1} of {questions.length}
                </p>
                <h3 className="text-xl font-bold mb-6">{questions[step].q}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[step].options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(opt)}
                      className="bg-white/5 hover:bg-drpepper-red border border-white/10 hover:border-transparent rounded-2xl p-4 text-sm font-bold transition-all text-left"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center relative z-10"
            >
              <Sparkles className="text-drpepper-gold mx-auto mb-6" size={48} />
              <h2 className="text-3xl font-black mb-2 uppercase italic">Your Match Is...</h2>
              <p className="text-5xl font-black text-drpepper-red mb-8 uppercase italic tracking-tighter">
                {result}
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <button className="bg-drpepper-red text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:scale-105 transition-all">
                  SHOP NOW <ArrowRight size={18} />
                </button>
                <button
                  onClick={reset}
                  className="bg-white/5 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
                >
                  RETAKE QUIZ <RotateCcw size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
