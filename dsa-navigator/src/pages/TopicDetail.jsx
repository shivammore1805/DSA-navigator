import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { topics } from '../data/questions';
import { useProgress } from '../context/ProgressContext';
import { ChevronLeft, Search, Filter, ExternalLink, CheckCircle2, Circle } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const TopicDetail = () => {
  const { topicId } = useParams();
  const { solvedQuestions, toggleSolved, getTopicProgress } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  const topic = useMemo(() => topics.find((t) => t.id === topicId), [topicId]);
  
  if (!topic) return <div className="p-10 text-center">Topic not found</div>;

  const filteredQuestions = useMemo(() => {
    return topic.questions.filter((q) => {
      const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDifficulty = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
      return matchesSearch && matchesDifficulty;
    });
  }, [topic, searchQuery, difficultyFilter]);

  const progress = getTopicProgress(topic.id);
  const solvedCount = topic.questions.filter(q => solvedQuestions.includes(q.id)).length;

  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Easy': return 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400';
      case 'Medium': return 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400';
      case 'Hard': return 'text-rose-600 bg-rose-50 dark:bg-rose-900/20 dark:text-rose-400';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-slide-up">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 mb-8 group">
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm mb-10">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{topic.title}</h1>
            <p className="text-slate-500 dark:text-slate-400">{topic.description}</p>
          </div>
          <div className="min-w-[240px]">
            <ProgressBar progress={progress} solved={solvedCount} total={topic.questions.length} label="Topic Progress" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  difficultyFilter === diff
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((q) => (
            <div
              key={q.id}
              className={`group flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-md transition-all ${
                solvedQuestions.includes(q.id) ? 'bg-slate-50/50 dark:bg-slate-900/50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleSolved(q.id)}
                  className={`transition-colors duration-300 ${
                    solvedQuestions.includes(q.id) ? 'text-primary-600' : 'text-slate-300 hover:text-primary-400'
                  }`}
                >
                  {solvedQuestions.includes(q.id) ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </button>
                <div>
                  <h4 className={`font-semibold ${solvedQuestions.includes(q.id) ? 'text-slate-500 line-through' : 'text-slate-800 dark:text-slate-100'}`}>
                    {q.title}
                  </h4>
                  <span className={`inline-block px-2 py-0.5 mt-1 rounded text-[10px] font-bold uppercase tracking-wider ${getDifficultyColor(q.difficulty)}`}>
                    {q.difficulty}
                  </span>
                </div>
              </div>
              <a
                href={q.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all"
                title="Solve on LeetCode"
              >
                <ExternalLink size={20} />
              </a>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <p className="text-slate-500">No questions match your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicDetail;
