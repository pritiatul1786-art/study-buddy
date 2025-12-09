import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import CourseView from './components/CourseView';
import ChatBot from './components/ChatBot';
import QuizCard from './components/QuizCard';
import Dashboard from './components/Dashboard';
import { Tab } from './types';

const HomeView = ({ onChangeTab }: { onChangeTab: (t: Tab) => void }) => {
  return (
    <div className="p-6 pb-24 min-h-screen bg-gray-50 max-w-lg mx-auto">
      <div className="mb-10 text-center pt-8">
        <h1 className="text-4xl font-black text-indigo-900 tracking-tight">Study<span className="text-indigo-600">Buddy</span></h1>
        <p className="text-gray-500 mt-2 text-sm">Your Class 9 Android Companion</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => onChangeTab('courses')}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg>
          </div>
          <span className="font-bold text-gray-800">NCERT</span>
        </button>

        <button 
          onClick={() => onChangeTab('chat')}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" /></svg>
          </div>
          <span className="font-bold text-gray-800">AI Tutor</span>
        </button>

        <button 
          onClick={() => onChangeTab('quiz')}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" /></svg>
          </div>
          <span className="font-bold text-gray-800">Practice</span>
        </button>

        <button 
          onClick={() => onChangeTab('progress')}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>
          </div>
          <span className="font-bold text-gray-800">Stats</span>
        </button>
      </div>

      <div className="mt-8 p-6 bg-indigo-600 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-xl font-bold mb-1">Weekly Goal</h2>
          <p className="text-indigo-100 text-sm">3 lessons completed today. 2 more to go!</p>
          <button onClick={() => onChangeTab('courses')} className="mt-4 bg-white text-indigo-600 px-6 py-2 rounded-xl text-sm font-bold">Continue Study</button>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-10 transform scale-125 rotate-12">
           <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tab>('home');

  const renderContent = () => {
    switch (currentTab) {
      case 'home': return <HomeView onChangeTab={setCurrentTab} />;
      case 'courses': return <CourseView />;
      case 'chat': return <ChatBot />;
      case 'quiz': return <QuizCard />;
      case 'progress': return <Dashboard />;
      default: return <HomeView onChangeTab={setCurrentTab} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <main className="transition-all duration-300 min-h-screen relative pb-16">
        <div className="mx-auto max-w-lg bg-gray-50 min-h-screen">
          {renderContent()}
        </div>
      </main>

      <BottomNav currentTab={currentTab} setTab={setCurrentTab} />
    </div>
  );
};

export default App;