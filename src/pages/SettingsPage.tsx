/**
 * Settings Page
 * Displays user settings and preferences
 */
import { mockSettings } from '../data/mockData';
import ProfileSection from '../components/settings/ProfileSection';
import PreferencesSection from '../components/settings/PreferencesSection';
import AccountSection from '../components/settings/AccountSection';
import { useState } from 'react';

export default function SettingsPage() {
  const [settings, setSettings] = useState(mockSettings);

  const handleProfileUpdate = (field: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value
      }
    }));
  };

  const handlePreferenceChange = (field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [field]: value
      }
    }));
  };

  const handleResetDefaults = () => {
    if (confirm('确定要恢复默认设置吗？')) {
      setSettings({
        ...mockSettings,
        preferences: {
          theme: 'dark',
          language: 'zh-CN',
          notifications: true,
          emailUpdates: false
        }
      });
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          设置
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          管理你的账户和偏好设置
        </p>
      </header>

      <div className="space-y-6">
        <ProfileSection
          profile={settings.profile}
          onUpdate={handleProfileUpdate}
        />

        <PreferencesSection
          preferences={settings.preferences}
          onChange={handlePreferenceChange}
        />

        <AccountSection account={settings.account} />

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            重置设置
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            恢复所有设置到默认值。此操作无法撤销。
          </p>
          <button
            onClick={handleResetDefaults}
            className="px-4 py-2 text-red-600 dark:text-red-400 border border-red-600 dark:border-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            恢复默认设置
          </button>
        </div>
      </div>
    </div>
  );
}
