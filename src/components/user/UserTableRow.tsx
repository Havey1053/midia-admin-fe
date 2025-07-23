import { Role, User } from "../../store/Data";
import { UserTableDropdown } from "./UserTableDropdown";

interface UserTableRowProps {
  user: User;
  roles: Role[];
  canEdit: boolean;
  canDelete: boolean;
  activeDropdown: string | null;
  getDisplayName: (user: User) => string;
  getUserInitials: (user: User) => string;
  onViewUser: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  onToggleUserStatus?: (userId: string) => void;
  toggleDropdown: (userId: string) => void;
}

export const UserTableRow = ({
  user,
  roles,
  canEdit,
  canDelete,
  activeDropdown,
  getDisplayName,
  getUserInitials,
  onViewUser,
  onEditUser,
  onDeleteUser,
  onToggleUserStatus,
  toggleDropdown
}: UserTableRowProps) => {
  const userRole = roles.find((role) => role.id === user.roleId);
  const displayName = getDisplayName(user);
  const userInitials = getUserInitials(user);
  const avatarUrl = user.profile?.avatarUrl;

  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800">
      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          {avatarUrl ? (
            <img 
              src={avatarUrl} 
              alt={displayName} 
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover"
            />
          ) : (
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <span className="text-gray-600 dark:text-gray-300 font-medium text-sm sm:text-lg">
                {userInitials}
              </span>
            </div>
          )}
          <div className="ml-2 sm:ml-4">
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              {displayName}
            </div>
            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {user.email}
            </div>
            {(user.user_name || user.username) && (
              <div className="hidden xs:block text-xs text-gray-400 dark:text-gray-500">
                @{user.user_name || user.username}
              </div>
            )}
          </div>
        </div>
      </td>
      <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900 dark:text-gray-300">{user.id}</div>
      </td>
      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
          userRole?.name.toLowerCase() === 'admin'
            ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
            : userRole?.name.toLowerCase() === 'moderator'
              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
              : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
        }`}>
          {userRole?.name || 'No Role'}
        </span>
      </td>
      <td className="hidden sm:table-cell px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          user.is_locked ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
        }`}>
          {user.is_locked ? 'Locked' : 'Active'}
        </span>
      </td>
      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <UserTableDropdown 
          userId={user.id}
          isActive={activeDropdown === user.id}
          canEdit={canEdit}
          canDelete={canDelete}
          userLocked={user.is_locked}
          onView={() => onViewUser(user)}
          onEdit={() => onEditUser(user)}
          onDelete={() => onDeleteUser(user.id)}
          onToggleStatus={onToggleUserStatus ? () => onToggleUserStatus(user.id) : undefined}
          toggleDropdown={toggleDropdown}
        />
      </td>
    </tr>
  );
}; 