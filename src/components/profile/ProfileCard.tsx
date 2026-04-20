import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { profileApi } from '../../services/api/profile';
import type { UserProfile } from '../../services/api/profile';
import { AvatarUpload } from './AvatarUpload';
import { LevelBadge } from './LevelBadge';

export const ProfileCard: React.FC = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await profileApi.getProfile();
      setProfile(data);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarUpdate = (avatarUrl: string) => {
    if (profile) {
      setProfile({ ...profile, avatar_url: avatarUrl });
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">我的 Profile</h1>
          <button
            onClick={logout}
            className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
          >
            登出
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6 mb-6">
          <AvatarUpload avatarUrl={profile?.avatar_url ?? null} onAvatarUpdate={handleAvatarUpdate} />
          <div className="flex-1 text-center md:text-left">
            <p className="text-gray-600 dark:text-gray-400">{user?.email}</p>
            <LevelBadge level={profile?.level || 1} consecutiveDays={profile?.consecutive_days || 0} />
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">学习统计</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">连续学习天数</p>
              <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{profile?.consecutive_days || 0}</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <p className="text-sm text-green-600 dark:text-green-400 mb-1">当前等级</p>
              <p className="text-3xl font-bold text-green-700 dark:text-green-300">Level {profile?.level || 1}</p>
            </div>
          </div>
        </div>

        <button
          onClick={async () => {
            try {
              await profileApi.recordStudy();
              await loadProfile();
            } catch (error) {
              console.error('Failed to record study:', error);
            }
          }}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          记录今日学习
        </button>
      </div>
    </div>
  );
};
