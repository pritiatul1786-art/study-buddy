
import React, { useState, useEffect } from 'react';
import { COURSES } from '../constants';
import { Topic } from '../types';
import { progressService } from '../services/progressService';

const CourseView: React.FC = () => {
  const [activeCourseId, setActiveCourseId] = useState(COURSES[0].id);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(COURSES[0].chapters[0].id);
  const [activeVideo, setActiveVideo] = useState<Topic | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    setCompletedIds(progressService.getCompletedTopicIds());
  }, []);

  const activeCourse = COURSES.find(c => c.id === activeCourseId) || COURSES[0];

  const handleToggleComplete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    progressService.toggleTopicCompletion(id);
    setCompletedIds(progressService.getCompletedTopicIds());
  };

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <h2 className="text-xl font-bold text-gray-800">My Courses</h2>
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
          {COURSES.map(course => (
            <button
              key={course.id}
              onClick={() => setActiveCourseId(course.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCourseId === course.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {course.title}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {activeVideo && (
          <div className="bg-black rounded-xl overflow-hidden shadow-lg aspect-video mb-6 relative group">
             {activeVideo.videoUrl ? (
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={`https://www.youtube.com/embed/${activeVideo.videoUrl}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
             ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-gray-900/80">
                  <p>Video not available</p>
                </div>
             )}
             
             <button 
                onClick={() => setActiveVideo(null)}
                className="absolute top-2 right-2 p-1 bg-black/50 rounded-full hover:bg-black/70 text-white z-20"
             >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
             </button>
             <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                <p className="text-white text-sm font-medium">{activeVideo.title}</p>
             </div>
          </div>
        )}

        <div className="space-y-3">
          {activeCourse.chapters.map((chapter) => (
            <div key={chapter.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <button
                onClick={() => setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)}
                className="w-full px-4 py-3 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex flex-col items-start">
                   <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wide">Chapter</span>
                   <span className="font-semibold text-gray-800">{chapter.title}</span>
                </div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    expandedChapter === chapter.id ? 'rotate-180' : ''
                  }`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {expandedChapter === chapter.id && (
                <div className="divide-y divide-gray-100">
                  {chapter.topics.map((topic) => (
                    <div key={topic.id} className="p-4 hover:bg-indigo-50 transition-colors flex gap-3 group">
                       <button onClick={(e) => handleToggleComplete(topic.id, e)} className="mt-1 flex-shrink-0">
                          {completedIds.includes(topic.id) ? (
                              <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center border border-green-200">
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                  </svg>
                              </div>
                          ) : (
                              <div className="w-6 h-6 rounded-full border-2 border-gray-300 hover:border-indigo-400"></div>
                          )}
                       </button>
                       <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-800">{topic.title}</h4>
                          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{topic.description}</p>
                          <div className="mt-2 flex items-center gap-2">
                             <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-500 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-11.25a.75.75 0 0 0-1.5 0v2.5h-2.5a.75.75 0 0 0 0 1.5h3.25a.75.75 0 0 0 .75-.75v-3.25Z" clipRule="evenodd" />
                                </svg>
                                {topic.duration}
                             </span>
                             <button 
                                onClick={() => setActiveVideo(topic)}
                                className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-medium hover:bg-indigo-200 flex items-center gap-1"
                             >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                  <path d="M6.3 2.84A1.5 1.5 0 0 0 4 4.11v11.78a1.5 1.5 0 0 0 2.3 1.27l9.344-5.891a1.5 1.5 0 0 0 0-2.538L6.3 2.841Z" />
                                </svg>
                                Watch Lesson
                             </button>
                          </div>
                       </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseView;
