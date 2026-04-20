import { ProfileCard } from '../components/profile/ProfileCard';
import { useAuth } from '../contexts/AuthContext';
import { useEffect } from 'react';

export default function ProfilePage() {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = '/login';
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <ProfileCard />
    </div>
  );
}
