import React from 'react';
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Data, User } from "../../store/Data";
import { AddUserModal, EditRoleModal } from "./UserBasicModals";
import { AssignRoleModal, UserProfileModal } from "./UserAdvancedModals";
import { UserTableHeader } from "./UserTableHeader";
import { UserTable } from "./UserTable";

export function UsersTable() {
    const { 
        currentUser, 
        roles, 
        users: storeUsers, 
        userConnection,
        loading,
        error,
        fetchUsers,
        addUser, 
        updateUser, 
        deleteUser,
        toggleUserStatus,
        assignRoleToUsers,
        clearError
    } = Data();
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showAssignRoleModal, setShowAssignRoleModal] = useState(false);
    const [viewingUser, setViewingUser] = useState<User | null>(null);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [itemsPerPage, setItemsPerPage] = useState(8);
    const [isInitialized, setIsInitialized] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const userRole = roles.find((role) => role.id === currentUser?.roleId);
    const isAdmin = userRole?.name.toLowerCase() === "admin";
    const isModerator = userRole?.name.toLowerCase() === "moderator";

    const canEdit = isAdmin || isModerator;
    const canDelete = isAdmin;

    const getDisplayName = (user: User) => {
        return user.profile?.fullName || user.user_name || user.name || "";
    };

    const getUserInitials = (user: User) => {
        const displayName = getDisplayName(user);
        return (displayName ?? "").split(" ").map(n => n[0]).join("");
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

    const handleAssignRole = async (data: { roleId: number; userIds: string[] }) => {
        const roleName = data.roleId === 1 ? 'ADMIN' : data.roleId === 2 ? 'MODERATOR' : 'USER';
        await assignRoleToUsers(roleName, data.userIds);
        setShowAssignRoleModal(false);
    };

    const handleToggleUserStatus = async (userId: string) => {
        if (window.confirm("Are you sure you want to toggle this user's status?")) {
            await toggleUserStatus(userId);
        }
    };

    const toggleDropdown = (userId: string) => {
        setActiveDropdown(activeDropdown === userId ? null : userId);
    };

    useEffect(() => {
        if (!isInitialized) {
            fetchUsers(itemsPerPage).then(() => setIsInitialized(true));
        }
    }, [fetchUsers, itemsPerPage, isInitialized]);

    useEffect(() => {
        if (isInitialized) {
            fetchUsers(itemsPerPage);
        }
    }, [itemsPerPage, fetchUsers, isInitialized]);

    useEffect(() => {
        const handleClickOutside = () => {
            setActiveDropdown(null);
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        return () => {
            if (error) {
                clearError();
            }
        };
    }, [error, clearError]);

    const filteredUsers = storeUsers.filter((user) => {
        const searchTermLower = searchTerm.toLowerCase();
        const displayName = getDisplayName(user);
        return (
            (displayName ?? "").toLowerCase().includes(searchTermLower) ||
            user.email.toLowerCase().includes(searchTermLower) ||
            user.id.toLowerCase().includes(searchTermLower) ||
            user.user_name?.toLowerCase().includes(searchTermLower) ||
            roles.find(r => r.id === user.roleId)?.name.toLowerCase().includes(searchTermLower)
        );
    });

    const sortedUsers = [...filteredUsers].sort((a, b) => getDisplayName(a).localeCompare(getDisplayName(b)));

    const currentUsers = isInitialized && !loading ? sortedUsers : [];
    
    const hasNextPage = userConnection?.pageInfo.hasNextPage ?? false;
    const hasPreviousPage = userConnection?.pageInfo.hasPreviousPage ?? false;

    const loadNextPage = () => {
        if (hasNextPage && userConnection?.pageInfo.endCursor) {
            fetchUsers(itemsPerPage, userConnection.pageInfo.endCursor);
            setCurrentPage(prev => prev + 1);
        }
    };

    const loadPreviousPage = () => {
        if (currentPage > 1) {
            // For cursor-based pagination, we'll start from the beginning
            // In a full implementation, you'd need to cache previous cursors
            fetchUsers(itemsPerPage);
            setCurrentPage(1);
        }
    };

    const handlePageChange = (pageNumber: number) => {
        if (pageNumber === 1) {
            fetchUsers(itemsPerPage);
            setCurrentPage(1);
        } else if (pageNumber > currentPage && hasNextPage) {
            loadNextPage();
        }
    };

    //const totalUsers = currentUsers.length; // Current page users count
    const totalPages = hasNextPage ? currentPage + 1 : currentPage; // Estimate based on hasNextPage
    
    const indexOfFirstUser = (currentPage - 1) * itemsPerPage + 1; // 1-based index for display
    const indexOfLastUser = (currentPage - 1) * itemsPerPage + currentUsers.length; // Actual end based on current data
    
    //const displayTotalUsers = hasNextPage ? `${indexOfLastUser}+` : indexOfLastUser.toString();
    
    // Generate page numbers - for cursor pagination, we show current page and estimate next
    const pageNumbers = [];
    if (currentPage === 1) {
        pageNumbers.push(1);
        if (hasNextPage) {
            pageNumbers.push(2);
        }
    } else {
        pageNumbers.push(1);
        if (currentPage > 2) {
            pageNumbers.push(currentPage - 1);
        }
        pageNumbers.push(currentPage);
        if (hasNextPage) {
            pageNumbers.push(currentPage + 1);
        }
    }

    const itemsPerPageOptions = [8, 16, 24, 32];

    const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
        setIsInitialized(false); 
    };

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center p-8">
                <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-4">
                    <h3 className="text-lg font-medium text-red-800 dark:text-red-200 mb-2">Error Loading Users</h3>
                    <p className="text-red-600 dark:text-red-300">{error}</p>
                </div>
                <button
                    onClick={() => {
                        clearError();
                        setIsInitialized(false);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Retry
                </button>
            </div>
        );
    }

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

            {loading && (
                <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">Loading users...</span>
                </div>
            )}

            {!loading && (
                <UserTable
                    users={currentUsers}
                    roles={roles}
                    canEdit={canEdit}
                    canDelete={canDelete}
                    activeDropdown={activeDropdown}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    pageNumbers={pageNumbers}
                    indexOfFirstUser={indexOfFirstUser - 1}
                    indexOfLastUser={indexOfLastUser}
                    totalUsers={indexOfLastUser}
                    hasNextPage={hasNextPage}
                    hasPreviousPage={currentPage > 1}
                    getDisplayName={getDisplayName}
                    getUserInitials={getUserInitials}
                    onViewUser={(user) => setViewingUser(user)}
                    onEditUser={(user) => setEditingUser(user)}
                    onDeleteUser={handleDeleteUser}
                    onToggleUserStatus={handleToggleUserStatus}
                    toggleDropdown={toggleDropdown}
                    onPageChange={handlePageChange}
                    onNextPage={loadNextPage}
                    onPreviousPage={loadPreviousPage}
                />
            )}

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
                    user={{
                        ...viewingUser,
                        stats: {
                            totalFollowers: viewingUser.stats?.totalFollowers ?? 0,
                            totalFollowings: viewingUser.stats?.totalFollowings ?? 0,
                            totalPosts: viewingUser.stats?.totalPosts ?? 0,
                        },
                    }}
                    roles={roles}
                    onClose={() => setViewingUser(null)}
                />
            )}
        </div>
    );
} 