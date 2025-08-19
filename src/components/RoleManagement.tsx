import React, { useState, useEffect } from "react";
import {
  getRoles,
  createRole,
  updateRole,
  deleteRole,
  assignPermissionToRole,
} from "../lib/api";
import { Role, Permission } from "../types";

interface RoleManagementProps {
  permissions: Permission[];
}

const RoleManagement: React.FC<RoleManagementProps> = ({ permissions }) => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [newRole, setNewRole] = useState<Role>({ name: "", permissions: [] });
  const [editingRole, setEditingRole] = useState<Role | null>(null);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const res = await getRoles();
      setRoles(res.data);
    } catch (error) {
      console.error("Error fetching roles:", error);
    }
  };

  const handleCreateRole = async () => {
    try {
      await createRole(newRole);
      setNewRole({ name: "", permissions: [] });
      fetchRoles();
    } catch (error) {
      console.error("Error creating role:", error);
    }
  };

  const handleUpdateRole = async () => {
    if (!editingRole) return;
    try {
      await updateRole(editingRole._id!, editingRole);
      setEditingRole(null);
      fetchRoles();
    } catch (error) {
      console.error("Error updating role:", error);
    }
  };

  const handleDeleteRole = async (id: string) => {
    try {
      await deleteRole(id);
      fetchRoles();
    } catch (error) {
      console.error("Error deleting role:", error);
    }
  };

  const handleAssignPermission = async (
    roleId: string,
    permissionId: string
  ) => {
    try {
      await assignPermissionToRole({ roleId, permissionId });
      fetchRoles();
    } catch (error) {
      console.error("Error assigning permission:", error);
    }
  };

  console.log("🚀 ~ RoleManagement ~ roles:", roles);
  return (
    <div className="mt-10 p-8 bg-gray-50 rounded-xl shadow-lg max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Role Management</h2>

      <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Create New Role
        </h3>
        <div className="flex items-center gap-4">
          <input
            required
            type="text"
            placeholder="Enter role name"
            value={newRole.name}
            onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <button
            onClick={handleCreateRole}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Create Role
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-4 text-left text-gray-600 font-semibold">
                Role Name
              </th>
              <th className="p-4 text-left text-gray-600 font-semibold">
                Permissions
              </th>
              <th className="p-4 text-left text-gray-600 font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role: any) => (
              <tr
                key={role._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-4 text-gray-800">{role.name}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {role.permissions.map((perm: any) => {
                      const permId = typeof perm === "string" ? perm : perm._id;
                      return (
                        <span
                          key={permId}
                          className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                        >
                          {permissions.find((p) => p._id === permId)?.name ||
                            permId}
                        </span>
                      );
                    })}
                  </div>
                  <select
                    onChange={(e) =>
                      handleAssignPermission(role._id, e.target.value)
                    }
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
                    onClick={() => setEditingRole(role)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteRole(role._id)}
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

      {editingRole && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-700 mb-6">
              Edit Role
            </h3>
            <input
              type="text"
              value={editingRole.name}
              onChange={(e) =>
                setEditingRole({ ...editingRole, name: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
            />
            <div className="flex justify-end gap-4">
              <button
                onClick={handleUpdateRole}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
              >
                Save
              </button>
              <button
                onClick={() => setEditingRole(null)}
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

export default RoleManagement;
