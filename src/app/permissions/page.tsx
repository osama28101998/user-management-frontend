'use client'
import { useEffect } from 'react';
import PermissionManagement from '../../components/PermissionManagement';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function PermissionsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return <PermissionManagement />;
}