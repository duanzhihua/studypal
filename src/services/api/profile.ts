import apiClient from './client';

export interface UserProfile {
  id: number;
  user_id: number;
  avatar_url: string | null;
  consecutive_days: number;
  level: number;
  last_study_date: string | null;
}

export interface ProfileUpdate {
  avatar_url?: string;
}

export interface StudyActivity {
  consecutive_days: number;
  level: number;
}

export const profileApi = {
  async getProfile(): Promise<UserProfile> {
    const response = await apiClient.get<UserProfile>('/api/users/me/profile');
    return response.data;
  },

  async updateProfile(data: ProfileUpdate): Promise<UserProfile> {
    const response = await apiClient.put<UserProfile>('/api/users/me/profile', data);
    return response.data;
  },

  async uploadAvatar(file: File): Promise<{ avatar_url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post<{ avatar_url: string }>('/api/users/me/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  async recordStudy(): Promise<StudyActivity> {
    const response = await apiClient.post<StudyActivity>('/api/users/me/study');
    return response.data;
  },
};
