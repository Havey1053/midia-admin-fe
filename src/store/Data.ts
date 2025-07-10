import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  roleId: number;
  isActive: boolean;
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
  stats?: {
    total_followers?: number;
    total_followings?: number;
    total_posts?: number;
  };
  profile?: {
    full_name?: string;
    phone_number?: string;
    dob?: string;
    avatar_url?: string;
    bio?: string;
  };
}

export interface Role {
  id: number;
  name: string;
  permissions: string[];
}

export interface AppStore {
  users: User[];
  roles: Role[];
  currentUser: Omit<User, 'password'> | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (userId: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  addRole: (role: Omit<Role, 'id'>) => void;
  updateRole: (roleId: number, updates: Partial<Role>) => void;
  deleteRole: (id: number) => void;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  status: number;
}

export const users: User[] = [
  {
    id: "5a4b3c2d-1e0f-9g8h-7i6j-5k4l3m2n1o0p",
    name: "Alex Morgan",
    email: "alex.morgan@example.com",
    password: "password123",
    roleId: 2,
    isActive: true,
    user_name: "alexmorgan",
    created_at: "2023-01-15T08:30:45.000Z",
    updated_at: "2024-03-22T14:22:18.000Z",
    is_locked: false,
    is_email_verified: true,
    social_accounts: [
      {
        provider: "Google",
        id: "alex.morgan@gmail.com"
      },
      {
        provider: "Facebook",
        id: "alex.morgan.fb"
      },
      {
        provider: "Twitter",
        id: "alexmorgan_official"
      }
    ],
    stats: {
      total_followers: 1458,
      total_followings: 342,
      total_posts: 87
    },
    profile: {
      full_name: "Alexandra Morgan",
      phone_number: "+1 (555) 123-4567",
      dob: "1992-07-18",
      avatar_url: "https://randomuser.me/api/portraits/women/42.jpg",
      bio: "Digital content creator and marketing specialist with over 5 years of experience in social media management and content strategy. Passionate about storytelling and brand development."
    }
  },
  {
    id: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
    name: "Jordan Smith",
    email: "j.smith@example.com",
    password: "securepass",
    roleId: 3,
    isActive: true,
    user_name: "jsmith",
    created_at: "2023-05-22T10:15:30.000Z",
    is_email_verified: true,
    stats: {
      total_posts: 12
    },
    profile: {
      full_name: "Jordan Taylor Smith",
      avatar_url: "https://randomuser.me/api/portraits/men/22.jpg"
    }
  },
  {
    id: "6bf8cbcd-8471-4e15-b19b-6844ac7ab1ef",
    name: "Admin User",
    email: "admin@example.com",
    password: "admin123",
    roleId: 1,
    isActive: true
  },
  {
    id: "7d32a9fb-b5cc-4d2b-9d1e-f1fd627e8ccf",
    name: "Moderator",
    email: "mod1@example.com",
    password: "mod123",
    roleId: 2,
    isActive: true
  },
  {
    id: "9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d",
    name: "Regular User",
    email: "user1@example.com",
    password: "user123",
    roleId: 3,
    isActive: true
  },
  {
    id: "2c3d4e5f-6a7b-8c9d-0e1f-2a3b4c5d6e7f",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    password: "password",
    roleId: 2,
    isActive: true
  },
  {
    id: "f1e2d3c4-b5a6-9876-5432-1fedcba98765",
    name: "Michael Chen",
    email: "m.chen@example.com",
    password: "password",
    roleId: 3,
    isActive: false
  },
  {
    id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    name: "Emily Brown",
    email: "emily.b@example.com",
    password: "password",
    roleId: 3,
    isActive: true
  },
  {
    id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    name: "David Wilson",
    email: "d.wilson@example.com",
    password: "password",
    roleId: 2,
    isActive: true
  },
  {
    id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
    name: "Lisa Anderson",
    email: "l.anderson@example.com",
    password: "password",
    roleId: 3,
    isActive: true
  },
  {
    id: "d4e5f6a7-b8c9-0123-defg-234567890123",
    name: "James Taylor",
    email: "j.taylor@example.com",
    password: "password",
    roleId: 3,
    isActive: false
  },
  {
    id: "e5f6a7b8-c9d0-1234-efgh-345678901234",
    name: "Maria Garcia",
    email: "m.garcia@example.com",
    password: "password",
    roleId: 2,
    isActive: true
  },
  {
    id: "f6a7b8c9-d0e1-2345-fghi-456789012345",
    name: "Robert Martinez",
    email: "r.martinez@example.com",
    password: "password",
    roleId: 3,
    isActive: true
  },
  {
    id: "a7b8c9d0-e1f2-3456-ghij-567890123456",
    name: "Jennifer Lee",
    email: "j.lee@example.com",
    password: "password",
    roleId: 3,
    isActive: true
  },
  {
    id: "b8c9d0e1-f2a3-4567-hijk-678901234567",
    name: "William Turner",
    email: "w.turner@example.com",
    password: "password",
    roleId: 2,
    isActive: false
  },
  {
    id: "c9d0e1f2-a3b4-5678-ijkl-789012345678",
    name: "Sophie White",
    email: "s.white@example.com",
    password: "password",
    roleId: 3,
    isActive: true
  },
  {
    id: "d0e1f2a3-b4c5-6789-jklm-890123456789",
    name: "Daniel Brown",
    email: "d.brown@example.com",
    password: "password",
    roleId: 2,
    isActive: true
  },
  {
    id: "e1f2a3b4-c5d6-7890-klmn-901234567890",
    name: "Emma Davis",
    email: "e.davis@example.com",
    password: "password",
    roleId: 3,
    isActive: true
  },
  {
    id: "f2a3b4c5-d6e7-8901-lmno-012345678901",
    name: "Oliver Wilson",
    email: "o.wilson@example.com",
    password: "password",
    roleId: 3,
    isActive: false
  },
  {
    id: "a3b4c5d6-e7f8-9012-mnop-123456789012",
    name: "Ava Thompson",
    email: "a.thompson@example.com",
    password: "password",
    roleId: 2,
    isActive: true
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
    id: 2,
    name: 'Moderator',
    permissions: [
      "POST_READ", "POST_WRITE", "POST_UPDATE",
      "POST_PUBLISH", "POST_UNPUBLISH", "POST_COMMENT", "POST_REACT",
      "COMMENT_READ", "COMMENT_WRITE", "COMMENT_UPDATE", "COMMENT_DELETE", "COMMENT_REACT",
      "USER_LIST"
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
    (set) => ({
      users: users,
      roles,
      currentUser: null,

      login: (email: string, password: string) => {
        const user = users.find(
          u => u.email === email && u.password === password
        );

        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          set({ currentUser: userWithoutPassword });
          return true;
        }
        return false;
      },

      logout: () => {
        set({ currentUser: null });
      },

      addUser: (user: Omit<User, 'id'>) =>
        set((state) => ({
          users: [...state.users, { 
            ...user, 
            id: Math.random().toString(36).substr(2, 9)
          }]
        })),

      updateUser: (userId: string, updates: Partial<User>) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === userId
              ? {
                ...user,
                ...updates,
                roleId: updates.roleId ? parseInt(updates.roleId.toString(), 10) : user.roleId
              }
              : user
          ),
        }));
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