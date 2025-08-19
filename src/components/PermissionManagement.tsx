import React, { useState, useEffect } from 'react';
import { getPermissions, createPermission, updatePermission, deletePermission } from '../lib/api';
import { Permission } from '../types';

const PermissionManagement: React.FC = () => {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [newPermission, setNewPermission] = useState<Permission>({ name: '', description: '' });
  const [editingPermission, setEditingPermission] = useState<Permission | null>(null);

  useEffect(() => {
    fetchPermissions();
  }, []);

  const fetchPermissions = async () => {
    try {
      const res = await getPermissions();
      setPermissions(res.data);
    } catch (error) {
      console.error('Error fetching permissions:', error);
    }
  };

  const handleCreatePermission = async () => {
    try {
      await createPermission(newPermission);
      setNewPermission({ name: '', description: '' });
      fetchPermissions();
    } catch (error) {
      console.error('Error creating permission:', error);
    }
  };

  const handleUpdatePermission = async () => {
    if (!editingPermission) return;
    try {
      await updatePermission(editingPermission._id!, editingPermission);
      setEditingPermission(null);
      fetchPermissions();
    } catch (error) {
      console.error('Error updating permission:', error);
    }
  };

  const handleDeletePermission = async (id: string) => {
    try {
      await deletePermission(id);
      fetchPermissions();
    } catch (error) {
      console.error('Error deleting permission:', error);
    }
  };

  return (
    <div className="mt-10 p-8 bg-gray-50 rounded-xl shadow-lg max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Permission Management</h2>

     
      <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Create New Permission</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Enter permission name"
            value={newPermission.name}
            onChange={(e) => setNewPermission({ ...newPermission, name: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <input
            type="text"
            placeholder="Enter description"
            value={newPermission.description}
            onChange={(e) => setNewPermission({ ...newPermission, description: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <button
            onClick={handleCreatePermission}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Create Permission
          </button>
        </div>
      </div>
 
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-4 text-left text-gray-600 font-semibold">Permission Name</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Description</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission._id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4 text-gray-800">{permission.name}</td>
                <td className="p-4 text-gray-800">{permission.description}</td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => setEditingPermission(permission)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeletePermission(permission._id!)}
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

     
      {editingPermission && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-700 mb-6">Edit Permission</h3>
            <input
              type="text"
              value={editingPermission.name}
              onChange={(e) => setEditingPermission({ ...editingPermission, name: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
              placeholder="Enter permission name"
            />
            <input
              type="text"
              value={editingPermission.description}
              onChange={(e) => setEditingPermission({ ...editingPermission, description: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
              placeholder="Enter description"
            />
            <div className="flex justify-end gap-4">
              <button
                onClick={handleUpdatePermission}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
              >
                Save
              </button>
              <button
                onClick={() => setEditingPermission(null)}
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

export default PermissionManagement;