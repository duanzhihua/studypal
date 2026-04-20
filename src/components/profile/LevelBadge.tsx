import React from 'react';

interface LevelBadgeProps {
  level: number;
  consecutiveDays: number;
}

const LEVEL_INFO = {
  1: { name: '初级学习者', color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200', progress: 7 },
  2: { name: '中级学习者', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200', progress: 30 },
  3: { name: '高级学习者', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200', progress: 100 },
  4: { name: '学习大师', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', progress: 100 },
};

export const LevelBadge: React.FC<LevelBadgeProps> = ({ level, consecutiveDays }) => {
  const info = LEVEL_INFO[level as keyof typeof LEVEL_INFO] || LEVEL_INFO[1];
  const progressPercent = Math.min((consecutiveDays / info.progress) * 100, 100);

  return (
    <div className="mt-2">
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${info.color}`}>
        {info.name}
      </span>
      {level < 4 && (
        <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
        {level < 4 ? `还需 ${info.progress - consecutiveDays} 天升级` : '已达最高等级'}
      </p>
    </div>
  );
};
