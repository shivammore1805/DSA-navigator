import React, { createContext, useContext, useState, useEffect } from 'react';
import { topics } from '../data/questions';

const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const [solvedQuestions, setSolvedQuestions] = useState(() => {
    const saved = localStorage.getItem('solvedQuestions');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('solvedQuestions', JSON.stringify(solvedQuestions));
  }, [solvedQuestions]);

  const toggleSolved = (questionId) => {
    setSolvedQuestions((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const resetAll = () => {
    if (window.confirm('Are you sure you want to mark all as unsolved?')) {
      setSolvedQuestions([]);
    }
  };

  const getTopicProgress = (topicId) => {
    const topic = topics.find((t) => t.id === topicId);
    if (!topic) return 0;
    const topicQuestions = topic.questions.map((q) => q.id);
    const solvedInTopic = solvedQuestions.filter((id) => topicQuestions.includes(id));
    return (solvedInTopic.length / topicQuestions.length) * 100;
  };

  const stats = {
    total: topics.reduce((acc, t) => acc + t.questions.length, 0),
    solved: solvedQuestions.length,
    percentage: Math.round(
      (solvedQuestions.length / topics.reduce((acc, t) => acc + t.questions.length, 0)) * 100
    ) || 0,
  };

  return (
    <ProgressContext.Provider value={{ solvedQuestions, toggleSolved, resetAll, getTopicProgress, stats }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => useContext(ProgressContext);
