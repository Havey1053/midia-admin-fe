import { useState } from "react";
import { Role } from "../../store/Data";

interface EditRoleModalProps {
  role: Role;
  onClose: () => void;
  onSave: (updates: Partial<Role>) => void;
}

export const EditRoleModal = ({ role, onClose, onSave }: EditRoleModalProps) => {
  const [roleName, setRoleName] = useState(role.name);
  const [selectedPermissions, setSelectedPermissions] = useState(role.permissions || []);
  
  const availablePermissions = [
    "POST_READ", "POST_WRITE", "POST_UPDATE", "POST_DELETE",
    "POST_PUBLISH", "POST_UNPUBLISH", "POST_COMMENT", "POST_REACT",
    "COMMENT_READ", "COMMENT_WRITE", "COMMENT_UPDATE", "COMMENT_DELETE", "COMMENT_REACT",
    "USER_LIST", "USER_CREATE", "USER_UPDATE", "USER_DELETE"
  ];

  const groupedPermissions = {
    'Post Permissions': availablePermissions.filter(p => p.startsWith('POST_')),
    'Comment Permissions': availablePermissions.filter(p => p.startsWith('COMMENT_')),
    'User Management': availablePermissions.filter(p => p.startsWith('USER_'))
  };
  
  const togglePermission = (permission: string) => {
    if (selectedPermissions.includes(permission)) {
      setSelectedPermissions(selectedPermissions.filter(p => p !== permission));
    } else {
      setSelectedPermissions([...selectedPermissions, permission]);
    }
  };
  
  const handleSave = () => {
    if (!roleName.trim()) {
      alert("Role name cannot be empty");
      return;
    }
    onSave({ id: role.id, name: roleName, permissions: selectedPermissions });
    onClose();
  };
  
  return (
    <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Edit Role
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Role Name
            </label>
            <input
              type="text"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Enter role name"
            />
          </div>
          
          <div>
            <h4 className="text-sm font-medium dark:text-gray-300 mb-2">Permissions</h4>
            {Object.entries(groupedPermissions).map(([group, permissions]) => (
              <div key={group} className="mb-4">
                <h5 className="text-sm font-medium dark:text-gray-400 mb-2">{group}</h5>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {permissions.map(permission => (
                    <label key={permission} className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                      <input
                        type="checkbox"
                        checked={selectedPermissions.includes(permission)}
                        onChange={() => togglePermission(permission)}
                        className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4 border-gray-300 dark:border-gray-600"
                      />
                      <span>{permission}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

interface AddRoleModalProps {
  onClose: () => void;
  onSave: (roleData: Omit<Role, 'id'>) => void;
}

export const AddRoleModal = ({ onClose, onSave }: AddRoleModalProps) => {
  const [roleName, setRoleName] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  
  const availablePermissions = [
    "POST_READ", "POST_WRITE", "POST_UPDATE", "POST_DELETE",
    "POST_PUBLISH", "POST_UNPUBLISH", "POST_COMMENT", "POST_REACT",
    "COMMENT_READ", "COMMENT_WRITE", "COMMENT_UPDATE", "COMMENT_DELETE", "COMMENT_REACT",
    "USER_LIST", "USER_CREATE", "USER_UPDATE", "USER_DELETE"
  ];

  const groupedPermissions = {
    'Post Permissions': availablePermissions.filter(p => p.startsWith('POST_')),
    'Comment Permissions': availablePermissions.filter(p => p.startsWith('COMMENT_')),
    'User Management': availablePermissions.filter(p => p.startsWith('USER_'))
  };
  
  const togglePermission = (permission: string) => {
    if (selectedPermissions.includes(permission)) {
      setSelectedPermissions(selectedPermissions.filter(p => p !== permission));
    } else {
      setSelectedPermissions([...selectedPermissions, permission]);
    }
  };
  
  const handleSave = () => {
    if (!roleName.trim()) {
      alert("Role name cannot be empty");
      return;
    }
    onSave({ name: roleName, permissions: selectedPermissions });
    onClose();
  };
  
  return (
    <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Add New Role
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Role Name
            </label>
            <input
              type="text"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Enter role name"
            />
          </div>
          
          <div>
            <h4 className="text-sm font-medium dark:text-gray-300 mb-2">Permissions</h4>
            {Object.entries(groupedPermissions).map(([group, permissions]) => (
              <div key={group} className="mb-4">
                <h5 className="text-sm font-medium dark:text-gray-400 mb-2">{group}</h5>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {permissions.map(permission => (
                    <label key={permission} className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                      <input
                        type="checkbox"
                        checked={selectedPermissions.includes(permission)}
                        onChange={() => togglePermission(permission)}
                        className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4 border-gray-300 dark:border-gray-600"
                      />
                      <span>{permission}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Create Role
          </button>
        </div>
      </div>
    </div>
  );
}; 