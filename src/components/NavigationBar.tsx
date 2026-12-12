import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Heart, Moon, Sun, Share2, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const SHARE_TITLE = 'بوصلة التدبّر';
const SHARE_TEXT = 'بوصلة التدبّر — رفيقك في رحلة التدبّر والتأمل: أذكار، أحاديث صحيحة، فرائد قرآنية، ومواقيت الصلاة';

export default function NavigationBar() {
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleShareApp = async () => {
    // Always share the home page, not the current sub-route
    const url = window.location.origin + '/';

    if (navigator.share) {
      try {
        await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url });
        return;
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-lg border-b-4 border-yellow-600 dark:border-yellow-500 relative">
      <div className="absolute inset-0 islamic-pattern opacity-30 dark:opacity-20"></div>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-green-800 hover:bg-green-700 text-white transition-all duration-300 shadow-lg hover:scale-105"
              aria-label="تبديل الوضع"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button
              onClick={handleShareApp}
              className="relative p-2 rounded-lg bg-green-800 hover:bg-green-700 text-white transition-all duration-300 shadow-lg hover:scale-105"
              aria-label="مشاركة التطبيق"
              title="مشاركة التطبيق"
            >
              {copied ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
              {copied && (
                <span
                  role="status"
                  className="absolute top-full mt-2 right-0 whitespace-nowrap rounded-md bg-gray-900 text-white text-xs px-2 py-1 shadow-lg"
                >
                  تم نسخ الرابط
                </span>
              )}
            </button>
          </div>

          <div className="flex gap-2 sm:gap-4 md:gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-1 sm:gap-2 px-3 sm:px-4 md:px-6 py-2 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-green-800 to-green-700 text-white shadow-lg transform scale-105'
                  : 'text-green-800 dark:text-green-400 hover:bg-green-50 dark:hover:bg-gray-800'
              }`
            }
          >
            <Home className="w-5 h-5" />
            <span className="hidden sm:inline font-medium" style={{ fontFamily: 'Traditional Arabic, Arial' }}>الرئيسية</span>
          </NavLink>

          <NavLink
            to="/muslim-guide"
            className={({ isActive }) =>
              `flex items-center gap-1 sm:gap-2 px-3 sm:px-4 md:px-6 py-2 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-green-800 to-green-700 text-white shadow-lg transform scale-105'
                  : 'text-green-800 dark:text-green-400 hover:bg-green-50 dark:hover:bg-gray-800'
              }`
            }
          >
            <BookOpen className="w-5 h-5" />
            <span className="hidden sm:inline font-medium" style={{ fontFamily: 'Traditional Arabic, Arial' }}>دليل المسلم</span>
          </NavLink>

          <NavLink
            to="/emotions"
            className={({ isActive }) =>
              `flex items-center gap-1 sm:gap-2 px-3 sm:px-4 md:px-6 py-2 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-green-800 to-green-700 text-white shadow-lg transform scale-105'
                  : 'text-green-800 dark:text-green-400 hover:bg-green-50 dark:hover:bg-gray-800'
              }`
            }
          >
            <Heart className="w-5 h-5" />
            <span className="hidden sm:inline font-medium" style={{ fontFamily: 'Traditional Arabic, Arial' }}>يومياتي</span>
          </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
