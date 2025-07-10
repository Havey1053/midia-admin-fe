import { Role } from "../../store/Data";
import { RoleTableHead } from "./RoleTableHead";
import { RoleTableBody } from "./RoleTableBody";

interface RoleTableProps {
  roles: Role[];
  isAdmin: boolean;
  onEditRole: (role: Role) => void;
  onDeleteRole: (roleId: number) => void;
}

export const RoleTable = ({ roles, isAdmin, onEditRole, onDeleteRole }: RoleTableProps) => {
  return (
    <div className="bg-white dark:bg-gray-900 shadow-md rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <RoleTableHead isAdmin={isAdmin} />
        <RoleTableBody
          roles={roles}
          isAdmin={isAdmin}
          onEditRole={onEditRole}
          onDeleteRole={onDeleteRole}
        />
      </table>
    </div>
  );
}; 