import React from 'react';
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Data, User } from "../../store/Data";
import { AddUserModal, EditRoleModal } from "./UserBasicModals";
import { AssignRoleModal, UserProfileModal } from "./UserAdvancedModals";
import { UserTableHeader } from "./UserTableHeader";
import { UserTable } from "./UserTable";

export function UsersTable() {
    const { currentUser, roles, users: storeUsers, addUser, updateUser, deleteUser } = Data();
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showAssignRoleModal, setShowAssignRoleModal] = useState(false);
    const [viewingUser, setViewingUser] = useState<User | null>(null);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(8);

    const userRole = roles.find((role) => role.id === currentUser?.roleId);
    const isAdmin = userRole?.name.toLowerCase() === "admin";
    const isModerator = userRole?.name.toLowerCase() === "moderator";

    const canEdit = isAdmin || isModerator;
    const canDelete = isAdmin;

    const getDisplayName = (user: User) => {
        return user.profile?.full_name || user.user_name || user.name;
    };

    const getUserInitials = (user: User) => {
        const displayName = getDisplayName(user);
        return displayName.split(" ").map(n => n[0]).join("");
    };

    const handleEditSave = (userId: string, updates: Partial<User>) => {
        updateUser(userId, updates);
        setEditingUser(null);
    };

    const handleAddUser = (userData: Omit<User, 'id'>) => {
        addUser(userData);
        setShowAddModal(false);
    };

    const handleDeleteUser = (userId: string) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            deleteUser(userId);
        }
    };

    const handleAssignRole = (data: { roleId: number; userIds: string[] }) => {
        data.userIds.forEach(userId => {
            updateUser(userId, { roleId: data.roleId });
        });
        setShowAssignRoleModal(false);
    };

    const toggleDropdown = (userId: string) => {
        setActiveDropdown(activeDropdown === userId ? null : userId);
    };

    useEffect(() => {
        const handleClickOutside = () => {
            setActiveDropdown(null);
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    const filteredUsers = storeUsers.filter((user) => {
        const searchTermLower = searchTerm.toLowerCase();
        const displayName = getDisplayName(user);
        return (
            displayName.toLowerCase().includes(searchTermLower) ||
            user.email.toLowerCase().includes(searchTermLower) ||
            user.id.toLowerCase().includes(searchTermLower) ||
            user.user_name?.toLowerCase().includes(searchTermLower) ||
            roles.find(r => r.id === user.roleId)?.name.toLowerCase().includes(searchTermLower)
        );
    });

    const sortedUsers = [...filteredUsers].sort((a, b) => getDisplayName(a).localeCompare(getDisplayName(b)));

    const indexOfLastUser = currentPage * itemsPerPage;
    const indexOfFirstUser = indexOfLastUser - itemsPerPage;
    const currentUsers = sortedUsers.slice(indexOfFirstUser, indexOfLastUser);

    const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    const itemsPerPageOptions = [8, 16, 24, 32];

    const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1); 
    };

    return (
        <div>
            <UserTableHeader
                itemsPerPage={itemsPerPage}
                itemsPerPageOptions={itemsPerPageOptions}
                searchTerm={searchTerm}
                onItemsPerPageChange={handleItemsPerPageChange}
                onSearchChange={(e) => setSearchTerm(e.target.value)}
                onAddUserClick={() => setShowAddModal(true)}
                onAssignRoleClick={() => setShowAssignRoleModal(true)}
            />

            <UserTable
                users={currentUsers}
                roles={roles}
                canEdit={canEdit}
                canDelete={canDelete}
                activeDropdown={activeDropdown}
                currentPage={currentPage}
                totalPages={totalPages}
                pageNumbers={pageNumbers}
                indexOfFirstUser={indexOfFirstUser}
                indexOfLastUser={indexOfLastUser}
                totalUsers={sortedUsers.length}
                getDisplayName={getDisplayName}
                getUserInitials={getUserInitials}
                onViewUser={(user) => setViewingUser(user)}
                onEditUser={(user) => setEditingUser(user)}
                onDeleteUser={handleDeleteUser}
                toggleDropdown={toggleDropdown}
                onPageChange={paginate}
            />

            {editingUser && (
                <EditRoleModal
                    user={editingUser}
                    roles={roles}
                    onClose={() => setEditingUser(null)}
                    onSave={handleEditSave}
                />
            )}

            {showAddModal && (
                <AddUserModal
                    roles={roles}
                    onClose={() => setShowAddModal(false)}
                    onSave={handleAddUser}
                />
            )}

            {showAssignRoleModal && (
                <AssignRoleModal
                    users={storeUsers}
                    roles={roles}
                    onClose={() => setShowAssignRoleModal(false)}
                    onSave={handleAssignRole}
                />
            )}

            {viewingUser && (
                <UserProfileModal
                    user={viewingUser}
                    roles={roles}
                    onClose={() => setViewingUser(null)}
                />
            )}
        </div>
    );
} 