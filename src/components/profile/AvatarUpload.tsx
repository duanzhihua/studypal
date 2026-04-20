import React, { useRef, useState } from 'react';
import { profileApi } from '../../services/api/profile';

interface AvatarUploadProps {
  avatarUrl: string | null;
  onAvatarUpdate: (url: string) => void;
}

export const AvatarUpload: React.FC<AvatarUploadProps> = ({ avatarUrl, onAvatarUpdate }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
      alert('仅支持 JPG 和 PNG 格式');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('图片大小不能超过 2MB');
      return;
    }

    setIsUploading(true);
    try {
      const response = await profileApi.uploadAvatar(file);
      onAvatarUpdate(response.avatar_url);
    } catch (error) {
      console.error('Failed to upload avatar:', error);
      alert('上传失败，请稍后重试');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700 hover:opacity-80 transition-opacity disabled:opacity-50"
      >
        {avatarUrl ? (
          <img
            src={`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}${avatarUrl}`}
            alt="Avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-4xl">
            ?
          </div>
        )}
        {isUploading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        )}
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/jpg"
        onChange={handleFileSelect}
        className="hidden"
      />
      <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">点击上传头像</p>
    </div>
  );
};
