/**
 * PreferencesSection Component
 * App preferences including theme, language, notifications
 */
import { Moon, Globe, Bell, Mail } from 'lucide-react';

interface Preferences {
  theme: 'light' | 'dark';
  language: string;
  notifications: boolean;
  emailUpdates: boolean;
}

interface PreferencesSectionProps {
  preferences: Preferences;
  onChange: (field: string, value: any) => void;
}

const languages = [
  { code: 'zh-CN', name: '简体中文' },
  { code: 'en-US', name: 'English' },
  { code: 'ja-JP', name: '日本語' }
];

export default function PreferencesSection({ preferences, onChange }: PreferencesSectionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        偏好设置
      </h2>

      <div className="space-y-4">
        {/* Theme */}
        <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Moon className="w-5 h-5 text-gray-500" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">主题</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">选择应用外观</p>
            </div>
          </div>
          <select
            value={preferences.theme}
            onChange={(e) => onChange('theme', e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="light">浅色</option>
            <option value="dark">深色</option>
          </select>
        </div>

        {/* Language */}
        <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-gray-500" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">语言</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">选择界面语言</p>
            </div>
          </div>
          <select
            value={preferences.language}
            onChange={(e) => onChange('language', e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-gray-500" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">通知</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">接收应用通知</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.notifications}
              onChange={(e) => onChange('notifications', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        {/* Email Updates */}
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-gray-500" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">邮件更新</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">接收学习进度邮件</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.emailUpdates}
              onChange={(e) => onChange('emailUpdates', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>
        </div>
      </div>

      <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          ⚠️ 通知功能尚未实现。此设置仅为演示。
        </p>
      </div>
    </div>
  );
}
