
const COMPLETED_TOPICS_KEY = 'studybuddy_completed_topics';
const QUIZ_HISTORY_KEY = 'studybuddy_quiz_history';

export interface QuizRecord {
  date: string;
  score: number;
  total: number;
}

export const progressService = {
  // Topics Logic
  getCompletedTopicIds: (): string[] => {
    const data = localStorage.getItem(COMPLETED_TOPICS_KEY);
    return data ? JSON.parse(data) : [];
  },

  toggleTopicCompletion: (topicId: string): boolean => {
    const completed = progressService.getCompletedTopicIds();
    let isNowCompleted = false;
    let updated;

    if (completed.includes(topicId)) {
      updated = completed.filter(id => id !== topicId);
      isNowCompleted = false;
    } else {
      updated = [...completed, topicId];
      isNowCompleted = true;
    }

    localStorage.setItem(COMPLETED_TOPICS_KEY, JSON.stringify(updated));
    return isNowCompleted;
  },

  isTopicCompleted: (topicId: string): boolean => {
    return progressService.getCompletedTopicIds().includes(topicId);
  },

  // Quiz Logic
  getQuizHistory: (): QuizRecord[] => {
    const data = localStorage.getItem(QUIZ_HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveQuizScore: (score: number, total: number) => {
    const history = progressService.getQuizHistory();
    const record: QuizRecord = {
      date: new Date().toISOString(),
      score,
      total
    };
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify([...history, record]));
  },

  // Analytics
  getStats: (totalTopicsCount: number) => {
    const completedCount = progressService.getCompletedTopicIds().length;
    const history = progressService.getQuizHistory();
    
    let totalScore = 0;
    history.forEach(r => totalScore += (r.score / r.total));
    const avgAccuracy = history.length > 0 ? Math.round((totalScore / history.length) * 100) : 0;

    return {
      completedCount,
      percentComplete: Math.round((completedCount / totalTopicsCount) * 100),
      avgAccuracy,
      sessionsCount: history.length
    };
  }
};
