import { Role, User } from "../../store/Data";
import { UserTableRow } from "./UserTableRow";

interface UserTableBodyProps {
  users: User[];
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

export const UserTableBody = ({
  users,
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
}: UserTableBodyProps) => {
  return (
    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
      {users.map((user) => (
        <UserTableRow
          key={user.id}
          user={user}
          roles={roles}
          canEdit={canEdit}
          canDelete={canDelete}
          activeDropdown={activeDropdown}
          getDisplayName={getDisplayName}
          getUserInitials={getUserInitials}
          onViewUser={onViewUser}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
          onToggleUserStatus={onToggleUserStatus}
          toggleDropdown={toggleDropdown}
        />
      ))}
    </tbody>
  );
}; 