import { graphqlClient } from './graphql';

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  message: string;
}

interface LoginRequest {
  emailOrUsername: string;
  password: string;
}

class AuthService {
  private static instance: AuthService;
  
  private constructor() {}
  
  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  async refreshAccessToken(): Promise<string | null> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return null;
    }

    try {
      const response = await fetch(`http://localhost:8000/graphql`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: `
            mutation RefreshToken($refreshToken: String!) {
              refreshToken(refreshToken: $refreshToken) {
                accessToken
                message
              }
            }
          `,
          variables: {
            refreshToken
          }
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.errors) {
        throw new Error(result.errors.map((error: { message: string }) => error.message).join(', '));
      }

      const tokenData = result.data.refreshToken;
      
      // Store new access token
      localStorage.setItem('accessToken', tokenData.accessToken);
      graphqlClient.setToken(tokenData.accessToken);
      
      return tokenData.accessToken;
    } catch (error) {
      console.error('Failed to refresh token:', error);
      this.logout();
      return null;
    }
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`http://localhost:8000/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
          mutation Login($input: LoginInput!) {
            login(input: $input) {
              accessToken
              refreshToken
              message
            }
          }
        `,
        variables: {
          input: credentials
        }
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    if (result.errors) {
      throw new Error(result.errors.map((error: any) => error.message).join(', '));
    }

    const loginData = result.data.login;
    
    // Store tokens
    localStorage.setItem('accessToken', loginData.accessToken);
    localStorage.setItem('refreshToken', loginData.refreshToken);
    
    // Set token in GraphQL client
    graphqlClient.setToken(loginData.accessToken);
    
    return loginData;
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    graphqlClient.setToken('');
  }

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;
    
    try {
      // Basic JWT validation - check if token is not expired
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  initializeAuth() {
    // Set auth service reference in GraphQL client to avoid circular imports
    graphqlClient.setAuthService(this);
    
    const token = this.getAccessToken();
    if (token && this.isAuthenticated()) {
      graphqlClient.setToken(token);
    } else {
      this.logout();
    }
  }
}

export const authService = AuthService.getInstance();