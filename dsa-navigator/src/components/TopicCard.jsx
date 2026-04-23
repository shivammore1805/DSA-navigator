import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

const TopicCard = ({ topic }) => {
  const { getTopicProgress, solvedQuestions } = useProgress();
  const IconComponent = Icons[topic.icon] || Icons.HelpCircle;
  const progress = getTopicProgress(topic.id);
  
  const solvedCount = topic.questions.filter(q => solvedQuestions.includes(q.id)).length;
  const totalCount = topic.questions.length;

  return (
    <Link
      to={`/topic/${topic.id}`}
      className="group block p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl group-hover:scale-110 transition-transform duration-300">
          <IconComponent size={24} />
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            {solvedCount}/{totalCount}
          </span>
          <div className="text-xl font-bold text-slate-800 dark:text-white">
            {Math.round(progress)}%
          </div>
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">
        {topic.title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
        {topic.description}
      </p>
      
      <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </Link>
  );
};

export default TopicCard;
