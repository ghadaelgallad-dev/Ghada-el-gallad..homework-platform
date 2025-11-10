'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import type { Lesson } from '@/lib/types';

interface LessonPlayerProps {
  lesson: Lesson;
  locale: string;
  onComplete?: () => void;
}

const LessonPlayer: React.FC<LessonPlayerProps> = ({ lesson, locale, onComplete }) => {
  const t = useTranslations('course');
  const [isCompleted, setIsCompleted] = useState(false);

  const title = locale === 'ar' ? lesson.title.ar : lesson.title.en;
  const description = locale === 'ar' ? lesson.description.ar : lesson.description.en;

  // Extract YouTube video ID from URL
  const getYouTubeEmbedUrl = (url: string) => {
    const videoIdMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
    if (videoIdMatch) {
      return `https://www.youtube.com/embed/${videoIdMatch[1]}`;
    }
    return url;
  };

  const handleMarkComplete = () => {
    setIsCompleted(true);
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Video Player */}
      <div className="relative aspect-video bg-gray-900">
        <iframe
          src={getYouTubeEmbedUrl(lesson.videoUrl)}
          title={title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Lesson Info */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <span className="text-sm font-medium text-gray-500">{lesson.duration}</span>
        </div>

        <p className="text-gray-600 mb-6">{description}</p>

        {/* Resources */}
        {lesson.resources && lesson.resources.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('resources')}</h3>
            <div className="space-y-2">
              {lesson.resources.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 group-hover:text-primary-600">
                        {resource.name}
                      </p>
                      {resource.size && (
                        <p className="text-sm text-gray-500">{resource.size}</p>
                      )}
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Mark as Complete Button */}
        <button
          onClick={handleMarkComplete}
          disabled={isCompleted}
          className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
            isCompleted
              ? 'bg-green-100 text-green-700 cursor-not-allowed'
              : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-lg'
          }`}
        >
          {isCompleted ? (
            <span className="flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{t('completed')}</span>
            </span>
          ) : (
            t('startLearning')
          )}
        </button>
      </div>
    </div>
  );
};

export default LessonPlayer;
