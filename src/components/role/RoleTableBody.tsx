import { Role } from "../../store/Data";
import { RoleTableRow } from "./RoleTableRow";

interface RoleTableBodyProps {
  roles: Role[];
  isAdmin: boolean;
  onEditRole: (role: Role) => void;
  onDeleteRole: (roleId: number) => void;
}

export const RoleTableBody = ({ roles, isAdmin, onEditRole, onDeleteRole }: RoleTableBodyProps) => {
  return (
    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
      {roles.map((role) => (
        <RoleTableRow
          key={role.id}
          role={role}
          isAdmin={isAdmin}
          onEditRole={onEditRole}
          onDeleteRole={onDeleteRole}
        />
      ))}
    </tbody>
  );
}; 