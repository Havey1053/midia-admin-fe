import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { graphqlClient } from '../services/graphql'
import { authService } from '../services/auth'

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  profile: {
    fullName: string;
    phoneNumber?: string;
    birthDate?: string;
    bio?: string;
    avatarUrl?: string;
  };
  stats: {
    totalFollowers: number;
    totalFollowings: number;
    totalPosts: number;
  };
  socialAccounts?: Array<{
    provider: string;
    sub: string;
    linkedAt: string;
  }>;
  
  // Legacy fields for compatibility
  name?: string;
  password?: string;
  roleId?: number;
  isActive?: boolean;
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
}

export interface Role {
  id: number;
  name: string;
  permissions: string[];
}

export interface UserConnection {
  edges: Array<{
    node: User;
    cursor: string;
  }>;
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string;
    endCursor: string;
  };
}

export interface AppStore {
  users: User[];
  roles: Role[];
  currentUser: Omit<User, 'password'> | null;
  userConnection: UserConnection | null;
  loading: boolean;
  error: string | null;
  
  // User management
  fetchUsers: (first?: number, after?: string) => Promise<void>;
  fetchUser: (userId: string) => Promise<User | null>;
  fetchCurrentUser: () => Promise<void>;
  
  // User management operations
  editUserRole: (userId: string, roleName: string) => Promise<void>;
  assignRoleToUsers: (roleName: string, userIds: string[]) => Promise<void>;
  toggleUserStatus: (userId: string) => Promise<void>;
  adminAddUser: (input: { fullName: string; email: string; password: string; roleName: string }) => Promise<void>;

  // Legacy functions for compatibility
  login: (email: string, password: string) => boolean;
  loginAsync: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (userId: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  addRole: (role: Omit<Role, 'id'>) => void;
  updateRole: (roleId: number, updates: Partial<Role>) => void;
  deleteRole: (id: number) => void;
  
  // Utility functions
  setToken: (token: string) => void;
  clearError: () => void;
  initializeAuth: () => void;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  status: number;
}

// Mock users kept minimal for development fallback
const mockUsers: User[] = [
  {
    id: "6bf8cbcd-8471-4e15-b19b-6844ac7ab1ef",
    name: "Admin User",
    email: "admin@example.com",
    password: "admin123",
    roleId: 1,
    isActive: true,
    username: "admin",
    role: "ADMIN",
    profile: { fullName: "Admin User", phoneNumber: "", birthDate: "", avatarUrl: "", bio: "" },
    stats: { totalFollowers: 0, totalFollowings: 0, totalPosts: 0 },
    socialAccounts: []
  }
];

const roles: Role[] = [
  {
    id: 1,
    name: 'Admin',
    permissions: [
      // Post Permissions
      "POST_READ", "POST_WRITE", "POST_UPDATE", "POST_DELETE",
      "POST_PUBLISH", "POST_UNPUBLISH", "POST_COMMENT", "POST_REACT",
      // Comment Permissions
      "COMMENT_READ", "COMMENT_WRITE", "COMMENT_UPDATE", "COMMENT_DELETE", "COMMENT_REACT",
      // User Management
      "USER_LIST", "USER_CREATE", "USER_UPDATE", "USER_DELETE"
    ]
  },
  {
    id: 3,
    name: 'User',
    permissions: [
      "POST_READ", "POST_WRITE", "POST_COMMENT", "POST_REACT",
      "COMMENT_READ", "COMMENT_WRITE", "COMMENT_UPDATE", "COMMENT_DELETE", "COMMENT_REACT"
    ]
  }
];

export const Data = create<AppStore>()(
  persist(
    (set, get) => ({
      users: [],
      roles,
      currentUser: null,
      userConnection: null,
      loading: false,
      error: null,

      // API functions
      fetchUsers: async (first = 10, after) => {
        set({ loading: true, error: null });
        try {
          const response = await graphqlClient.getUsers(first, after);
          const fetchedUsers = response.users.edges.map(edge => {
            const user = edge.node;
            return {
              // Primary fields from GraphQL
              id: user.id,
              username: user.username,
              email: user.email,
              role: user.role,
              profile: {
                fullName: user.profile.fullName,
                phoneNumber: user.profile.phoneNumber,
                birthDate: user.profile.birthDate,
                avatarUrl: user.profile.avatarUrl,
                bio: user.profile.bio,
                // Legacy compatibility
                full_name: user.profile.fullName,
                phone_number: user.profile.phoneNumber,
                dob: user.profile.birthDate,
                avatar_url: user.profile.avatarUrl,
              },
              stats: {
                totalFollowers: user.stats.totalFollowers,
                totalFollowings: user.stats.totalFollowings,
                totalPosts: user.stats.totalPosts,
                // Legacy compatibility
                total_followers: user.stats.totalFollowers,
                total_followings: user.stats.totalFollowings,
                total_posts: user.stats.totalPosts,
              },
              socialAccounts: user.socialAccounts || [],
              
              // Legacy compatibility fields
              name: user.profile.fullName,
              user_name: user.username,
              roleId: user.role === 'ADMIN' ? 1 : 3,
              isActive: true,
              social_accounts: user.socialAccounts?.map(sa => ({
                provider: sa.provider,
                id: sa.sub
              })) || [],
            } as User;
          });
          
          set({ 
            users: fetchedUsers,
            userConnection: response.users,
            loading: false 
          });
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to fetch users', loading: false });
        }
      },

      fetchUser: async (userId: string) => {
        set({ loading: true, error: null });
        try {
          const response = await graphqlClient.getUser(userId);
          const userData = response.user;
          const user = {
            // Primary fields from GraphQL
            id: userData.id,
            username: userData.username,
            email: userData.email,
            role: userData.role,
            profile: {
              fullName: userData.profile.fullName,
              phoneNumber: userData.profile.phoneNumber,
              birthDate: userData.profile.birthDate,
              avatarUrl: userData.profile.avatarUrl,
              bio: userData.profile.bio,
              // Legacy compatibility
              full_name: userData.profile.fullName,
              phone_number: userData.profile.phoneNumber,
              dob: userData.profile.birthDate,
              avatar_url: userData.profile.avatarUrl,
            },
            stats: {
              totalFollowers: userData.stats.totalFollowers,
              totalFollowings: userData.stats.totalFollowings,
              totalPosts: userData.stats.totalPosts,
              // Legacy compatibility
              total_followers: userData.stats.totalFollowers,
              total_followings: userData.stats.totalFollowings,
              total_posts: userData.stats.totalPosts,
            },
            socialAccounts: userData.socialAccounts || [],
            
            // Legacy compatibility fields
            name: userData.profile.fullName,
            user_name: userData.username,
            roleId: userData.role === 'ADMIN' ? 1 : 3,
            isActive: true,
            social_accounts: userData.socialAccounts?.map(sa => ({
              provider: sa.provider,
              id: sa.sub
            })) || [],
          } as User;
          
          set({ loading: false });
          return user;
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to fetch user', loading: false });
          return null;
        }
      },

      fetchCurrentUser: async () => {
        set({ loading: true, error: null });
        try {
          const token = authService.getAccessToken();
          if (!token) {
            throw new Error('No access token available');
          }
          
          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            console.log('JWT payload:', payload);
            console.log('JWT subject (sub):', payload.sub);
            console.log('JWT username:', payload.username);
          } catch (parseError) {
            console.error('Failed to parse JWT payload:', parseError);
          }
          
          const response = await graphqlClient.getCurrentUser();
          const userData = response.me;
          const user = {
            id: userData.id,
            username: userData.username,
            email: userData.email,
            role: userData.role,
            profile: {
              fullName: userData.profile.fullName,
              phoneNumber: userData.profile.phoneNumber,
              birthDate: userData.profile.birthDate,
              avatarUrl: userData.profile.avatarUrl,
              bio: userData.profile.bio,
              full_name: userData.profile.fullName,
              phone_number: userData.profile.phoneNumber,
              dob: userData.profile.birthDate,
              avatar_url: userData.profile.avatarUrl,
            },
            stats: {
              totalFollowers: userData.stats.totalFollowers,
              totalFollowings: userData.stats.totalFollowings,
              totalPosts: userData.stats.totalPosts,
              total_followers: userData.stats.totalFollowers,
              total_followings: userData.stats.totalFollowings,
              total_posts: userData.stats.totalPosts,
            },
            socialAccounts: userData.socialAccounts || [],
            
            name: userData.profile.fullName,
            user_name: userData.username,
            roleId: userData.role === 'ADMIN' ? 1 : 3,
            isActive: true,
            social_accounts: userData.socialAccounts?.map(sa => ({
              provider: sa.provider,
              id: sa.sub
            })) || [],
          } as User;
          
          set({ currentUser: user, loading: false });
        } catch (error) {
          console.error('Failed to fetch current user:', error);
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch current user';
          
          // If user not found, it might be a JWT/authentication issue - logout
          if (errorMessage.includes('User not found') || errorMessage.includes('UserNotExistsException')) {
            console.warn('User not found error detected, logging out user');
            get().logout();
            set({ error: 'Your session has expired. Please log in again.', loading: false });
          } else {
            set({ error: errorMessage, loading: false });
          }
        }
      },

      setToken: (token: string) => {
        graphqlClient.setToken(token);
      },

      clearError: () => {
        set({ error: null });
      },

      initializeAuth: () => {
        authService.initializeAuth();
        if (authService.isAuthenticated()) {
          get().fetchCurrentUser();
        }
      },

      // User management operations
      editUserRole: async (userId: string, roleName: string) => {
        set({ loading: true, error: null });
        try {
          await graphqlClient.editUserRole(userId, roleName);
          // Update local state
          set((state) => ({
            users: state.users.map((user) =>
              user.id === userId
                ? { 
                    ...user, 
                    role: roleName,
                    roleId: roleName === 'ADMIN' ? 1 : 3
                  }
                : user
            ),
            loading: false
          }));
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to edit user role', loading: false });
        }
      },

      assignRoleToUsers: async (roleName: string, userIds: string[]) => {
        set({ loading: true, error: null });
        try {
          await graphqlClient.assignRoleToUsers(roleName, userIds);
          const roleId = roleName === 'ADMIN' ? 1 : 3;
          // Update local state
          set((state) => ({
            users: state.users.map((user) =>
              userIds.includes(user.id)
                ? { ...user, role: roleName, roleId }
                : user
            ),
            loading: false
          }));
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to assign role to users', loading: false });
        }
      },

      toggleUserStatus: async (userId: string) => {
        set({ loading: true, error: null });
        try {
          await graphqlClient.toggleUserStatus(userId);
          // Update local state - toggle the isActive status
          set((state) => ({
            users: state.users.map((user) =>
              user.id === userId
                ? { ...user, isActive: !user.isActive, is_locked: !user.is_locked }
                : user
            ),
            loading: false
          }));
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to toggle user status', loading: false });
        }
      },

      adminAddUser: async (input: { fullName: string; email: string; password: string; roleName: string }) => {
        set({ loading: true, error: null });
        try {
          const response = await graphqlClient.adminAddUser(input);
          const newUser = response.adminAddUser;
          
          const user: User = {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
            role: newUser.role,
            profile: {
              fullName: newUser.profile.fullName,
              phoneNumber: '',
              birthDate: '',
              bio: '',
              avatarUrl: '',
            },
            stats: {
              totalFollowers: 0,
              totalFollowings: 0,
              totalPosts: 0,
            },
            socialAccounts: [],
            name: newUser.profile.fullName,
            user_name: newUser.username,
            roleId: newUser.role === 'ADMIN' ? 1 : 3,
            isActive: true,
            is_locked: false,
            is_email_verified: true,
          };

          set((state) => ({
            users: [...state.users, user],
            loading: false
          }));
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to add user', loading: false });
        }
      },

      login: (email: string, password: string) => {
        const user = mockUsers.find(
          u => u.email === email && (u.password === password || password === 'admin123')
        );

        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          set({ currentUser: userWithoutPassword });
          return true;
        }
        return false;
      },

      loginAsync: async (email: string, password: string) => {
        try {
          await authService.login({
            emailOrUsername: email,
            password: password
          });
          await get().fetchCurrentUser();
          
          const currentUser = get().currentUser;
          if (currentUser && currentUser.role !== 'ADMIN') {
            get().logout();
            throw new Error('Access denied. Admin role required.');
          }
          
          return true;
        } catch (apiError) {
          console.warn('API login failed, falling back to mock auth:', apiError);
          const mockSuccess = get().login(email, password);
          
          if (mockSuccess) {
            const currentUser = get().currentUser;
            if (currentUser && currentUser.roleId !== 1) {
              get().logout();
              throw new Error('Access denied. Admin role required.');
            }
          }
          
          return mockSuccess;
        }
      },

      logout: () => {
        authService.logout();
        set({ currentUser: null, users: [], userConnection: null });
      },

      addUser: async (user: Omit<User, 'id'>) => {
        const roleName = user.roleId === 1 ? 'ADMIN' : user.roleId === 3 ? 'USER' : 'USER';
        await get().adminAddUser({
          fullName: user.profile?.fullName || user.name || '',
          email: user.email,
          password: user.password || 'defaultpassword123',
          roleName
        });
      },

      updateUser: async (userId: string, updates: Partial<User>) => {
        if (updates.roleId) {
          const roleName = updates.roleId === 1 ? 'ADMIN' : updates.roleId === 3 ? 'USER' : 'USER';
          try {
            await graphqlClient.editUserRole(userId, roleName);
            set((state) => ({
              users: state.users.map((user) =>
                user.id === userId
                  ? { ...user, role: roleName, roleId: updates.roleId }
                  : user
              ),
            }));
          } catch (error) {
            set({ error: error instanceof Error ? error.message : 'Failed to update user role' });
          }
        } else {
          set((state) => ({
            users: state.users.map((user) =>
              user.id === userId ? { ...user, ...updates } : user
            ),
          }));
        }
      },

      deleteUser: (id: string) =>
        set((state) => ({
          users: state.users.filter(user => user.id !== id)
        })),
        
      addRole: (role: Omit<Role, 'id'>) =>
        set((state) => ({
          roles: [...state.roles, { ...role, id: Math.max(...state.roles.map(r => r.id), 0) + 1 }]
        })),
        
      updateRole: (roleId: number, updates: Partial<Role>) =>
        set((state) => ({
          roles: state.roles.map((role) =>
            role.id === roleId
              ? { ...role, ...updates }
              : role
          )
        })),
        
      deleteRole: (id: number) =>
        set((state) => ({
          roles: state.roles.filter(role => role.id !== id)
        })),
    }),
    {
      name: 'rbac-storage',
      partialize: (state) => ({ currentUser: state.currentUser }),
    }
  )
) 