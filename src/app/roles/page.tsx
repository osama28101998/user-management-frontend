'use client'
import { useEffect, useState } from 'react';
import RoleManagement from '../../components/RoleManagement';
import { getPermissions } from '../../lib/api';
import { Permission } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function RolesPage() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else {
      fetchPermissions();
    }
  }, [user, loading, router]);

  const fetchPermissions = async () => {
    try {
      const res = await getPermissions();
      setPermissions(res.data);
    } catch (error) {
      console.error('Error fetching permissions:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return <RoleManagement permissions={permissions} />;
}