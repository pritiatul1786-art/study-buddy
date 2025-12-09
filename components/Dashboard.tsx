
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { progressService } from '../services/progressService';
import { COURSES } from '../constants';

const Dashboard: React.FC = () => {
  const totalTopicsCount = useMemo(() => {
    let count = 0;
    COURSES.forEach(c => c.chapters.forEach(ch => count += ch.topics.length));
    return count;
  }, []);

  const stats = useMemo(() => progressService.getStats(totalTopicsCount), [totalTopicsCount]);
  
  const chartData = useMemo(() => {
    const history = progressService.getQuizHistory();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const data = days.map(day => ({ name: day, count: 0 }));

    history.forEach(record => {
      const dayIndex = new Date(record.date).getDay();
      data[dayIndex].count += 1;
    });

    return data;
  }, []);

  return (
    <div className="pb-20 min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Progress</h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-xs font-medium uppercase">Topics Completed</p>
          <h2 className="text-3xl font-bold text-indigo-600 mt-1">{stats.completedCount}<span className="text-sm text-gray-400 font-normal">/{totalTopicsCount}</span></h2>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-xs font-medium uppercase">Avg Score</p>
          <h2 className="text-3xl font-bold text-green-500 mt-1">{stats.avgAccuracy}%</h2>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">Practice Streak</h3>
        <p className="text-xs text-gray-400 mb-4">Quiz sessions recorded this week</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#9CA3AF' }} 
              />
              <YAxis hide />
              <Tooltip 
                cursor={{fill: '#F3F4F6', radius: 4}}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              />
              <Bar dataKey="count" radius={[4, 4, 4, 4]} barSize={20}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.count > 0 ? '#4F46E5' : '#C7D2FE'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">Recent Quizzes</h3>
          <span className="text-xs text-indigo-600 font-medium">{stats.sessionsCount} total</span>
        </div>
        <div className="divide-y divide-gray-100 max-h-48 overflow-y-auto">
           {progressService.getQuizHistory().reverse().slice(0, 5).map((record, idx) => (
             <div key={idx} className="p-4 flex justify-between items-center">
                <div className="flex gap-3 items-center">
                   <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                      </svg>
                   </div>
                   <div>
                      <p className="text-sm font-medium text-gray-800">Practice Quiz Result</p>
                      <p className="text-[10px] text-gray-400">{new Date(record.date).toLocaleDateString()}</p>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-sm font-bold text-indigo-600">{record.score}/{record.total}</p>
                   <p className="text-[10px] text-gray-400">{Math.round((record.score/record.total)*100)}% accuracy</p>
                </div>
             </div>
           ))}
           {stats.sessionsCount === 0 && (
             <div className="p-8 text-center text-gray-400">
                <p>No quiz history found. Start practicing!</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
