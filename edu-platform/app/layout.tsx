import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EduPlatform - World-Class Online Education',
  description: 'Access premium courses taught by industry experts. Learn at your own pace, earn certificates, and advance your career.',
  keywords: 'online education, courses, learning, certificates, skills',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
