import { useTranslations } from 'next-intl';
import Link from 'next/link';
import CourseCard from '@/components/CourseCard';
import { getCourses } from '@/lib/api';

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  // In a real app, this would fetch from Firestore
  // For now, we'll use static data
  const courses = [
    {
      id: 'course_001',
      title: {
        en: 'Complete Web Development Bootcamp',
        ar: 'دورة تطوير الويب الشاملة'
      },
      description: {
        en: 'Master modern web development with HTML, CSS, JavaScript, React, Node.js, and MongoDB.',
        ar: 'أتقن تطوير الويب الحديث باستخدام HTML و CSS و JavaScript و React و Node.js و MongoDB.'
      },
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      instructorId: 'teacher_001',
      instructorName: 'Dr. John Doe',
      level: 'beginner' as const,
      duration: '40 hours',
      lessonsCount: 120,
      studentsCount: 15420,
      rating: 4.8,
      price: 99.99,
      category: 'Web Development',
      tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
      createdAt: new Date(),
      updatedAt: new Date(),
      published: true
    },
    {
      id: 'course_002',
      title: {
        en: 'Machine Learning & AI Fundamentals',
        ar: 'أساسيات التعلم الآلي والذكاء الاصطناعي'
      },
      description: {
        en: 'Learn the fundamentals of Machine Learning and Artificial Intelligence using Python and TensorFlow.',
        ar: 'تعلم أساسيات التعلم الآلي والذكاء الاصطناعي باستخدام Python و TensorFlow.'
      },
      thumbnail: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800',
      instructorId: 'teacher_001',
      instructorName: 'Dr. John Doe',
      level: 'intermediate' as const,
      duration: '35 hours',
      lessonsCount: 95,
      studentsCount: 8750,
      rating: 4.9,
      price: 129.99,
      category: 'Data Science',
      tags: ['Python', 'Machine Learning', 'AI', 'TensorFlow'],
      createdAt: new Date(),
      updatedAt: new Date(),
      published: true
    },
    {
      id: 'course_003',
      title: {
        en: 'Mobile App Development with React Native',
        ar: 'تطوير تطبيقات الجوال باستخدام React Native'
      },
      description: {
        en: 'Build cross-platform mobile applications for iOS and Android using React Native.',
        ar: 'قم ببناء تطبيقات جوال متعددة المنصات لنظامي iOS و Android باستخدام React Native.'
      },
      thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
      instructorId: 'teacher_001',
      instructorName: 'Dr. John Doe',
      level: 'intermediate' as const,
      duration: '30 hours',
      lessonsCount: 85,
      studentsCount: 6230,
      rating: 4.7,
      price: 109.99,
      category: 'Mobile Development',
      tags: ['React Native', 'Mobile', 'iOS', 'Android'],
      createdAt: new Date(),
      updatedAt: new Date(),
      published: true
    }
  ];

  return (
    <HomePageClient locale={locale} courses={courses} />
  );
}

function HomePageClient({ locale, courses }: { locale: string; courses: any[] }) {
  const t = useTranslations();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 mb-6">
              {t('hero.title')}{' '}
              <span className="gradient-text">{t('hero.titleHighlight')}</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/${locale}/courses`}
                className="btn-primary text-lg px-8 py-4 shadow-premium"
              >
                {t('hero.cta')}
              </Link>
              <Link
                href={`/${locale}/courses`}
                className="btn-outline text-lg px-8 py-4"
              >
                {t('hero.ctaSecondary')}
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-slide-up">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">50K+</div>
              <div className="text-gray-600 font-medium">{t('hero.stats.students')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-secondary-600 mb-2">200+</div>
              <div className="text-gray-600 font-medium">{t('hero.stats.courses')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent-600 mb-2">50+</div>
              <div className="text-gray-600 font-medium">{t('hero.stats.instructors')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">98%</div>
              <div className="text-gray-600 font-medium">{t('hero.stats.satisfaction')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              {t('home.featuredCourses')}
            </h2>
            <p className="text-xl text-gray-600">
              Start learning with our most popular courses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} locale={locale} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href={`/${locale}/courses`} className="btn-primary">
              {t('home.allCourses')}
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              {t('home.whyChooseUs')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md card-hover text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('home.feature1Title')}</h3>
              <p className="text-gray-600">{t('home.feature1Desc')}</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md card-hover text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('home.feature2Title')}</h3>
              <p className="text-gray-600">{t('home.feature2Desc')}</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md card-hover text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('home.feature3Title')}</h3>
              <p className="text-gray-600">{t('home.feature3Desc')}</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md card-hover text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('home.feature4Title')}</h3>
              <p className="text-gray-600">{t('home.feature4Desc')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
