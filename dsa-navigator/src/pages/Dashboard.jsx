import React from 'react';
import { topics } from '../data/questions';
import TopicCard from '../components/TopicCard';
import ProgressBar from '../components/ProgressBar';
import { useProgress } from '../context/ProgressContext';
import { Trophy, Zap, Clock, RotateCcw } from 'lucide-react';

const Dashboard = () => {
  const { stats, resetAll } = useProgress();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      {/* Header Stats */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">
              Welcome back, <span className="text-primary-600">Coder!</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Track your progress and master Data Structures and Algorithms.
            </p>
          </div>
          <button
            onClick={resetAll}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl hover:bg-red-100 transition-colors"
          >
            <RotateCcw size={16} />
            Reset All Progress
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-5">
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 text-amber-600 rounded-2xl">
              <Trophy size={32} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Solved</p>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{stats.solved} / {stats.total}</h2>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm md:col-span-2">
            <ProgressBar
              progress={stats.percentage}
              label="Overall Completion"
              solved={stats.solved}
              total={stats.total}
              size="lg"
            />
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section id="topics">
        <div className="flex items-center gap-3 mb-8">
          <Zap className="text-primary-600" size={24} />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Topic-wise Roadmap</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
