import { Role, User } from "../../store/Data";
import { UserTableBody } from "./UserTableBody";
import { UserTableHead } from "./UserTableHead";
import { UserTablePagination } from "./UserTablePagination";

interface UserTableProps {
  users: User[];
  roles: Role[];
  canEdit: boolean;
  canDelete: boolean;
  activeDropdown: string | null;
  currentPage: number;
  totalPages: number;
  pageNumbers: number[];
  indexOfFirstUser: number;
  indexOfLastUser: number;
  totalUsers: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  getDisplayName: (user: User) => string;
  getUserInitials: (user: User) => string;
  onViewUser: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  onToggleUserStatus?: (userId: string) => void;
  toggleDropdown: (userId: string) => void;
  onPageChange: (pageNumber: number) => void;
  onNextPage: () => void;
  onPreviousPage: () => void;
}

export const UserTable = ({
  users,
  roles,
  canEdit,
  canDelete,
  activeDropdown,
  currentPage,
  totalPages,
  pageNumbers,
  indexOfFirstUser,
  indexOfLastUser,
  totalUsers,
  hasNextPage,
  hasPreviousPage,
  getDisplayName,
  getUserInitials,
  onViewUser,
  onEditUser,
  onDeleteUser,
  onToggleUserStatus,
  toggleDropdown,
  onPageChange,
  onNextPage,
  onPreviousPage
}: UserTableProps) => {
  return (
    <div>
      <div className="mt-6 overflow-hidden shadow-md rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <UserTableHead />
            <UserTableBody
              users={users}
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
          </table>
        </div>
      </div>

      <UserTablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageNumbers={pageNumbers}
        indexOfFirstUser={indexOfFirstUser}
        indexOfLastUser={indexOfLastUser}
        totalUsers={totalUsers}
        hasNextPage={hasNextPage}
        hasPreviousPage={hasPreviousPage}
        onPageChange={onPageChange}
        onNextPage={onNextPage}
        onPreviousPage={onPreviousPage}
      />
    </div>
  );
}; 