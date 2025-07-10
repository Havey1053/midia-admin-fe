import { Role } from "../../store/Data";
import { PermissionChip } from "./PermissionChip";

interface RoleTableRowProps {
  role: Role;
  isAdmin: boolean;
  onEditRole: (role: Role) => void;
  onDeleteRole: (roleId: number) => void;
}

export const RoleTableRow = ({ role, isAdmin, onEditRole, onDeleteRole }: RoleTableRowProps) => {
  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-medium text-gray-900 dark:text-white">{role.name}</div>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-wrap">
          {role.permissions && role.permissions.length > 0 ? (
            role.permissions.map((permission) => (
              <PermissionChip key={permission} label={permission} />
            ))
          ) : (
            <span className="text-sm text-gray-500 dark:text-gray-400">No permissions</span>
          )}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900 dark:text-gray-300">3 users</div>
      </td>
      {isAdmin && (
        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
          <button
            onClick={() => onEditRole(role)}
            className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 mr-4"
          >
            Edit
          </button>
          <button
            onClick={() => onDeleteRole(role.id)}
            className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300"
            disabled={role.name.toLowerCase() === "admin"}
          >
            Delete
          </button>
        </td>
      )}
    </tr>
  );
}; 