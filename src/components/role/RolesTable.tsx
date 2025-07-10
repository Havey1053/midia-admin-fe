/* eslint-disable react/prop-types */
import { useState } from "react";
import { Data, Role } from "../../store/Data";
import { RoleTableHeader } from "./RoleTableHeader";
import { RoleTable } from "./RoleTable";
import { AddRoleModal, EditRoleModal } from "./RoleModals";

export function RolesTable() {
  const { roles, addRole, updateRole, deleteRole, currentUser } = Data();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  
  const handleAddRole = (roleData: Omit<Role, 'id'>) => {
    addRole(roleData);
    setShowAddModal(false);
  };
  
  const handleEditRole = (roleId: number, updates: Partial<Role>) => {
    updateRole(roleId, updates);
    setEditingRole(null);
  };
  
  const handleDeleteRole = (roleId: number) => {
    if (window.confirm("Are you sure you want to delete this role?")) {
      deleteRole(roleId);
    }
  };
  
  const userRole = roles.find((role) => role.id === currentUser?.roleId);
  const isAdmin = userRole?.name.toLowerCase() === "admin";
  
  return (
    <div>
      <RoleTableHeader
        isAdmin={isAdmin}
        onAddRoleClick={() => setShowAddModal(true)}
      />
      
      <RoleTable
        roles={roles}
        isAdmin={isAdmin}
        onEditRole={(role) => setEditingRole(role)}
        onDeleteRole={handleDeleteRole}
      />
      
      {showAddModal && (
        <AddRoleModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAddRole}
        />
      )}
      
      {editingRole && (
        <EditRoleModal
          role={editingRole}
          onClose={() => setEditingRole(null)}
          onSave={(updates) => handleEditRole(editingRole.id, updates)}
        />
      )}
    </div>
  );
} 