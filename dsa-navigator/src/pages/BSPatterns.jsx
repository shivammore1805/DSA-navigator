import React from 'react';
import { bsPatterns } from '../data/bs-patterns';
import { Target, BookOpen, Lightbulb, ChevronRight } from 'lucide-react';

const BSPatterns = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <header className="mb-12 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-2xl mb-4">
          <Target size={32} />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Binary Search Patterns</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Binary search is more than just searching in a sorted array. Master the core logic and common patterns to solve complex problems.
        </p>
      </header>

      <div className="space-y-8">
        {bsPatterns.map((pattern, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-xl">
                <Lightbulb size={20} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{pattern.title}</h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-6">{pattern.description}</p>
            
            <div className="grid grid-cols-1 gap-3">
              {pattern.questions.map((q, qIndex) => (
                <div key={qIndex} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl group cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <div className="flex items-center gap-3">
                    <BookOpen size={18} className="text-slate-400" />
                    <span className="font-medium text-slate-700 dark:text-slate-200">{q.title}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      q.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' : 
                      q.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {q.difficulty}
                    </span>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-primary-500 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BSPatterns;
