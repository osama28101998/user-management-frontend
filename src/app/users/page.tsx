"use client";
import { useEffect, useState } from "react";
import UserManagement from "../../components/userManagement";
import { getRoles, getPermissions } from "../../lib/api";
import { Role, Permission } from "../../types";
import { useAuth } from "../../hooks/useAuth";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else {
      fetchData();
    }
  }, [user, loading, router]);

  const fetchData = async () => {
    try {
      const [rolesRes, permissionsRes] = await Promise.all([
        getRoles(),
        getPermissions(),
      ]);
      setRoles(rolesRes.data);
      setPermissions(permissionsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return <UserManagement roles={roles} permissions={permissions} />;
}
