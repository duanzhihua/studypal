/**
 * ChatHeader Component
 * Header for AI chat interface
 */
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface ChatHeaderProps {
  onBack?: () => void;
}

export default function ChatHeader({ onBack }: ChatHeaderProps) {
  const { user } = useAuth();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Back button */}
          <button
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="返回"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          {/* Title */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                AI 学习助手
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                基于你的学习数据提供个性化建议
              </p>
            </div>
          </div>
        </div>

        {/* User info (desktop) */}
        <div className="hidden sm:block text-right">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {user?.email}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            在线
          </p>
        </div>
      </div>
    </header>
  );
}
