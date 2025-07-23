import React from 'react';
import { useState } from "react";
import { User, Role } from "../../store/Data";

interface ExtendedUser extends User {
  updated_at?: string;
  deleted_at?: string;
  created_at?: string;
  user_name?: string;
  followers?: number;
  followings?: number;
  is_locked?: boolean;
  is_email_verified?: boolean;
  social_accounts?: {
    provider: string;
    id: string;
  }[];
  stats: User["stats"];
}

export interface AssignRoleModalProps {
  roles: Role[];
  users: User[];
  onClose: () => void;
  onSave: (data: { roleId: number; userIds: string[] }) => void;
}

export interface UserProfileModalProps {
  user: ExtendedUser;
  roles: Role[];
  onClose: () => void;
}

export const AssignRoleModal = ({ roles, users, onClose, onSave }: AssignRoleModalProps) => {
  const [selectedRole, setSelectedRole] = useState(roles[0]?.id || "");
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRole(Number(e.target.value));
  };

  const toggleUserSelection = (userId: string) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(selectedUsers.filter(id => id !== userId));
    } else {
      setSelectedUsers([...selectedUsers, userId]);
    }
  };

  const removeSelectedUser = (userId: string) => {
    setSelectedUsers(selectedUsers.filter(id => id !== userId));
  };

  const handleSave = () => {
    if (!selectedRole) {
      alert("Please select a role");
      return;
    }
    if (selectedUsers.length === 0) {
      alert("Please select at least one user");
      return;
    }

    onSave({
      roleId: Number(selectedRole),
      userIds: selectedUsers
    });
  };

  const filteredUsers = users.filter(user =>
    !selectedUsers.includes(user.id) &&
    (user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const selectedUsersData = users.filter(user => selectedUsers.includes(user.id));

  const currentRole = roles.find(role => role.id === Number(selectedRole));

  return (
    <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pink-600 dark:text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Assign this role
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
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
              Select Role
            </label>
            <select
              value={selectedRole}
              onChange={handleRoleChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
              Select one or multiple employees to assign to this role <span className="font-semibold text-purple-700 dark:text-purple-400">&quot;{currentRole?.name}&quot;</span>
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
              {selectedUsersData.map(user => (
                <div
                  key={user.id}
                  className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1"
                >
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-2">
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                      {user.username.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{user.name}</span>
                  <button
                    onClick={() => removeSelectedUser(user.id)}
                    className="ml-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0114 0Z" />
                </svg>
              </div>
              <input
                type="text"
                className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5"
                placeholder="Search for an individual or team"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            <div className="mt-3 max-h-60 overflow-y-auto">
              {filteredUsers.length > 0 ? (
                filteredUsers.map(user => (
                  <div
                    key={user.id}
                    onClick={() => toggleUserSelection(user.id)}
                    className="flex items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer rounded-md"
                  >
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <span className="text-blue-600 dark:text-blue-400 font-medium">
                        {user.username.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400 p-2">No users found</p>
              )}
            </div>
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
            disabled={selectedUsers.length === 0}
          >
            Assign Role
          </button>
        </div>
      </div>
    </div>
  );
};

export const UserProfileModal = ({ user, roles, onClose }: UserProfileModalProps) => {
  const userRole = roles.find(role => role.id === user.roleId);
  const displayName = user.profile?.fullName || user.user_name || user.name;
  const avatarUrl = user.profile?.avatarUrl;
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            User Profile
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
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

        <div className="flex flex-col items-center mb-6">
          {avatarUrl ? (
            <img 
              src={avatarUrl} 
              alt={displayName} 
              className="h-24 w-24 rounded-full object-cover mb-4"
            />
          ) : (
            <div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center mb-4">
              <span className="text-blue-600 font-medium text-3xl">
                {(displayName ?? "").split(" ").map(n => n[0]).join("")}
              </span>
            </div>
          )}
          <h4 className="text-xl font-medium text-gray-900 dark:text-white">{displayName}</h4>
          {user.email && <p className="text-gray-600 dark:text-gray-400">{user.email}</p>}
          {userRole && (
            <div className="mt-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                userRole.name.toLowerCase() === 'admin'
                  ? 'bg-red-100 text-red-800'
                  : userRole.name.toLowerCase() === 'moderator'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-green-100 text-green-800'
              }`}>
                {userRole.name}
              </span>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="border-b pb-4">
            <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Basic Information</h5>
            
            {user.id && (
              <div className="mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">User ID</p>
                <p className="text-sm text-gray-900 dark:text-white">{user.id}</p>
              </div>
            )}
            
            {user.user_name && (
              <div className="mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Username</p>
                <p className="text-sm text-gray-900 dark:text-white">{user.user_name}</p>
              </div>
            )}
            
            {user.is_email_verified !== undefined && (
              <div className="mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Email Verification</p>
                <div className="flex items-center">
                  <span className={`h-2.5 w-2.5 rounded-full ${user.is_email_verified ? 'bg-green-500' : 'bg-red-500'} mr-2`}></span>
                  <p className="text-sm text-gray-900 dark:text-white">{user.is_email_verified ? 'Verified' : 'Not Verified'}</p>
                </div>
              </div>
            )}
            
            {user.is_locked !== undefined && (
              <div className="mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Account Status</p>
                <div className="flex items-center">
                  <span className={`h-2.5 w-2.5 rounded-full ${!user.is_locked ? 'bg-green-500' : 'bg-red-500'} mr-2`}></span>
                  <p className="text-sm text-gray-900 dark:text-white">{!user.is_locked ? 'Active' : 'Locked'}</p>
                </div>
              </div>
            )}
          </div>
          
          {user.profile && Object.values(user.profile).some(val => val) && (
            <div className="border-b pb-4">
              <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Profile Information</h5>
              
              {user.profile.phoneNumber && (
                <div className="mb-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Phone Number</p>
                  <p className="text-sm text-gray-900 dark:text-white">{user.profile.phoneNumber}</p>
                </div>
              )}
              
              {user.profile.birthDate && (
                <div className="mb-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Date of Birth</p>
                  <p className="text-sm text-gray-900 dark:text-white">{user.profile.birthDate}</p>
                </div>
              )}
              
              {user.profile.bio && (
                <div className="mb-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Bio</p>
                  <p className="text-sm text-gray-900 dark:text-white">{user.profile.bio}</p>
                </div>
              )}
            </div>
          )}
          
          {user.stats && Object.values(user.stats).some(val => val !== undefined) && (
            <div className="border-b pb-4">
              <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Statistics</h5>
              
              <div className="grid grid-cols-3 gap-2">
                {user.stats.totalFollowers !== undefined && (
                  <div className="bg-gray-50 dark:bg-gray-700 p-2 rounded text-center">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{user.stats.totalFollowers}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Followers</p>
                  </div>
                )}
                
                {user.stats.totalFollowings !== undefined && (
                  <div className="bg-gray-50 dark:bg-gray-700 p-2 rounded text-center">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{user.stats.totalFollowings}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Following</p>
                  </div>
                )}
                
                {user.stats.totalPosts !== undefined && (
                  <div className="bg-gray-50 dark:bg-gray-700 p-2 rounded text-center">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{user.stats.totalPosts}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Posts</p>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {((user.socialAccounts && user.socialAccounts.length > 0) || (user.social_accounts && user.social_accounts.length > 0)) && (
            <div className="border-b pb-4">
              <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Connected Accounts</h5>
              
              <div className="space-y-2">
                {(user.socialAccounts || user.social_accounts || []).map((account, index) => (
                  <div key={index} className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mr-2">
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{account.provider?.charAt(0).toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{account.provider}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {"id" in account
                          ? account.id
                          : "sub" in account
                          ? account.sub
                          : ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div>
            <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Account Timeline</h5>
            
            {user.created_at && (
              <div className="mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Created At</p>
                <p className="text-sm text-gray-900 dark:text-white">{formatDate(user.created_at)}</p>
              </div>
            )}
            
            {user.updated_at && (
              <div className="mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Last Updated</p>
                <p className="text-sm text-gray-900 dark:text-white">{formatDate(user.updated_at)}</p>
              </div>
            )}
            
            {user.deleted_at && (
              <div className="mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Deleted At</p>
                <p className="text-sm text-gray-900 dark:text-red-400">{formatDate(user.deleted_at)}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};