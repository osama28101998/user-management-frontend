import React, { useState, useEffect } from "react";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  assignRoleToUser,
  assignPermissionToUser,
} from "../lib/api";
import { User, Role, Permission } from "../types";

interface UserManagementProps {
  roles: Role[];
  permissions: Permission[];
}

const UserManagement: React.FC<UserManagementProps> = ({
  roles,
  permissions,
}) => {
  
  const [users, setUsers] = useState<User[]>([]);
  const [newUser, setNewUser] = useState<User>({
    username: "",
    email: "",
    password: "",
    roles: [],
    permissions: [],
  });
  const [editingUser, setEditingUser] = useState<User | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleCreateUser = async () => {
    try {
      await createUser(newUser);
      setNewUser({
        username: "",
        email: "",
        password: "",
        roles: [],
        permissions: [],
      });
      fetchUsers();
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  const handleUpdateUser = async () => {
    if (!editingUser) return;
    try {
      await updateUser(editingUser._id!, editingUser);
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleDeleteUser = async (id: string) => {
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const handleAssignRole = async (userId: string, roleId: string) => {
    try {
      await assignRoleToUser({ userId, roleId });
      fetchUsers();
    } catch (error) {
      console.error("Error assigning role:", error);
    }
  };

  const handleAssignPermission = async (
    userId: string,
    permissionId: string
  ) => {
    try {
      await assignPermissionToUser({ userId, permissionId });
      fetchUsers();
    } catch (error) {
      console.error("Error assigning permission:", error);
    }
  };

  return (
    <div className="mt-10 p-8 bg-gray-50 rounded-xl shadow-lg max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">User Management</h2>
      <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Create New User</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Enter username"
            value={newUser.username}
            onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <input
            type="email"
            placeholder="Enter email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <input
            type="password"
            placeholder="Enter password"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <button
            onClick={handleCreateUser}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Create User
          </button>
        </div>
      </div>
 
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-4 text-left text-gray-600 font-semibold">Username</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Email</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Roles</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Permissions</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4 text-gray-800">{user.username}</td>
                <td className="p-4 text-gray-800">{user.email}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {user.roles.map((role: any) => (
                      <span
                        key={role._id}
                        className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                      >
                        {role.name}
                      </span>
                    ))}
                  </div>
                  <select
                    onChange={(e) => handleAssignRole(user._id!, e.target.value)}
                    className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  >
                    <option value="">Assign Role</option>
                    {roles.map((role) => (
                      <option key={role._id} value={role._id}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {user.permissions.map((perm: any) => (
                      <span
                        key={typeof perm === "string" ? perm : perm._id}
                        className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                      >
                        {typeof perm === "string"
                          ? permissions.find((p) => p._id === perm)?.name || perm
                          : perm.name}
                      </span>
                    ))}
                  </div>
                  <select
                    onChange={(e) => handleAssignPermission(user._id!, e.target.value)}
                    className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  >
                    <option value="">Assign Permission</option>
                    {permissions.map((perm) => (
                      <option key={perm._id} value={perm._id}>
                        {perm.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => setEditingUser(user)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user._id!)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 
      {editingUser && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-700 mb-6">Edit User</h3>
            <input
              type="text"
              value={editingUser.username}
              onChange={(e) =>
                setEditingUser({ ...editingUser, username: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
              placeholder="Enter username"
            />
            <input
              type="email"
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({ ...editingUser, email: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
              placeholder="Enter email"
            />
            <div className="flex justify-end gap-4">
              <button
                onClick={handleUpdateUser}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
              >
                Save
              </button>
              <button
                onClick={() => setEditingUser(null)}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;