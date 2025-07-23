// Auth service will be set dynamically to avoid circular imports
let authServiceRef: any = null;

interface GraphQLResponse<T> {
  data: T;
  errors?: Array<{
    message: string;
    locations?: Array<{ line: number; column: number }>;
    path?: string[];
  }>;
}

interface UserConnection {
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

interface User {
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
  socialAccounts: Array<{
    provider: string;
    sub: string;
    linkedAt: string;
  }>;
}

class GraphQLClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor() {
    this.baseUrl = 'http://localhost:8000';
  }

  setToken(token: string) {
    this.token = token;
  }

  setAuthService(authService: any) {
    authServiceRef = authService;
  }

  private async request<T>(query: string, variables?: Record<string, any>, isRetry = false): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseUrl}/graphql`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        query,
        variables,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: GraphQLResponse<T> = await response.json();

    if (result.errors) {
      const errorMessage = result.errors.map(error => error.message).join(', ');
      
      // Check if error is related to authentication/user not found
      if (!isRetry && (errorMessage.includes('User not found') || errorMessage.includes('UNAUTHENTICATED') || errorMessage.includes('UserNotExistsException'))) {
        console.warn('Authentication error detected, attempting token refresh');
        
        // Try to refresh the token
        if (authServiceRef) {
          const newToken = await authServiceRef.refreshAccessToken();
          if (newToken) {
            this.token = newToken;
            // Retry the request once
            return this.request<T>(query, variables, true);
          }
        }
      }
      
      throw new Error(errorMessage);
    }

    return result.data;
  }

  async getUsers(first?: number, after?: string): Promise<{ users: UserConnection }> {
    const query = `
      query GetUsers($first: Int, $after: String) {
        users(first: $first, after: $after) {
          edges {
            node {
              id
              username
              email
              role
              profile {
                fullName
                phoneNumber
                birthDate
                bio
                avatarUrl
              }
              stats {
                totalFollowers
                totalFollowings
                totalPosts
              }
              socialAccounts {
                provider
                sub
                linkedAt
              }
            }
            cursor
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
            startCursor
            endCursor
          }
        }
      }
    `;

    return this.request<{ users: UserConnection }>(query, {
      first: first || 10,
      after,
    });
  }

  async getUser(userId: string): Promise<{ user: User }> {
    const query = `
      query GetUser($userId: ID!) {
        user(userId: $userId) {
          id
          username
          email
          role
          profile {
            fullName
            phoneNumber
            birthDate
            bio
            avatarUrl
          }
          stats {
            totalFollowers
            totalFollowings
            totalPosts
          }
          socialAccounts {
            provider
            sub
            linkedAt
          }
        }
      }
    `;

    return this.request<{ user: User }>(query, { userId });
  }

  async getCurrentUser(): Promise<{ me: User }> {
    const query = `
      query GetMe {
        me {
          id
          username
          email
          role
          profile {
            fullName
            phoneNumber
            birthDate
            bio
            avatarUrl
          }
          stats {
            totalFollowers
            totalFollowings
            totalPosts
          }
          socialAccounts {
            provider
            sub
            linkedAt
          }
        }
      }
    `;

    return this.request<{ me: User }>(query);
  }

  async editUserRole(userId: string, roleName: string): Promise<{ editUserRole: User }> {
    const mutation = `
      mutation EditUserRole($userId: ID!, $roleName: String!) {
        editUserRole(userId: $userId, roleName: $roleName) {
          id
          role
        }
      }
    `;

    return this.request<{ editUserRole: User }>(mutation, { userId, roleName });
  }

  async assignRoleToUsers(roleName: string, userIds: string[]): Promise<{ assignRoleToUsers: boolean }> {
    const mutation = `
      mutation AssignRoleToUsers($roleName: String!, $userIds: [ID!]!) {
        assignRoleToUsers(roleName: $roleName, userIds: $userIds)
      }
    `;

    return this.request<{ assignRoleToUsers: boolean }>(mutation, { roleName, userIds });
  }

  async toggleUserStatus(userId: string): Promise<{ toggleUserStatus: User }> {
    const mutation = `
      mutation ToggleUserStatus($userId: ID!) {
        toggleUserStatus(userId: $userId) {
          id
        }
      }
    `;

    return this.request<{ toggleUserStatus: User }>(mutation, { userId });
  }

  async adminAddUser(input: {
    fullName: string;
    email: string;
    password: string;
    roleName: string;
  }): Promise<{ adminAddUser: User }> {
    const mutation = `
      mutation AdminAddUser($input: AdminAddUserInput!) {
        adminAddUser(input: $input) {
          id
          username
          email
          role
          profile {
            fullName
          }
        }
      }
    `;

    return this.request<{ adminAddUser: User }>(mutation, { input });
  }
}

export const graphqlClient = new GraphQLClient();
export type { User, UserConnection };