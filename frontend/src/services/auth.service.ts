import api from './api';

export interface RegisterData {
  email: string;
  nim: string;
  password: string;
  fullName: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    access_token: string;
    refresh_token: string;
    user: {
      id: string;
      email: string;
      nim: string;
      fullName: string;
      photoUrl?: string;
      role: string;
    };
  };
}

// Mock users untuk testing
const MOCK_USERS = [
  {
    email: 'admin@fkunp.ac.id',
    password: 'admin123',
    user: {
      id: '1',
      email: 'admin@fkunp.ac.id',
      nim: '2025001001',
      fullName: 'Admin Craniora',
      photoUrl: 'https://ui-avatars.com/api/?name=Admin+Craniora&background=001B46&color=fff',
      role: 'admin',
    }
  },
  {
    email: 'bendahara@fkunp.ac.id',
    password: 'bendahara123',
    user: {
      id: '2',
      email: 'bendahara@fkunp.ac.id',
      nim: '2025001002',
      fullName: 'Bendahara Kelas',
      photoUrl: 'https://ui-avatars.com/api/?name=Bendahara+Kelas&background=001B46&color=fff',
      role: 'bendahara',
    }
  },
  {
    email: 'mahasiswa@fkunp.ac.id',
    password: 'mahasiswa123',
    user: {
      id: '3',
      email: 'mahasiswa@fkunp.ac.id',
      nim: '2025001003',
      fullName: 'Mahasiswa Test',
      photoUrl: 'https://ui-avatars.com/api/?name=Mahasiswa+Test&background=001B46&color=fff',
      role: 'mahasiswa',
    }
  },
];

export const authService = {
  async register(data: RegisterData) {
    // Mock register
    return {
      success: true,
      message: 'Registration successful! Please login.',
    };
  },

  async login(data: LoginData): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Find mock user
    const mockUser = MOCK_USERS.find(
      u => u.email === data.email && u.password === data.password
    );

    if (!mockUser) {
      throw new Error('Invalid email or password');
    }

    const response: AuthResponse = {
      success: true,
      data: {
        access_token: 'mock-access-token-' + Date.now(),
        refresh_token: 'mock-refresh-token-' + Date.now(),
        user: mockUser.user,
      },
    };

    // Store tokens
    localStorage.setItem('access_token', response.data.access_token);
    localStorage.setItem('refresh_token', response.data.refresh_token);
    localStorage.setItem('user', JSON.stringify(response.data.user));

    return response;
  },

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated() {
    return !!localStorage.getItem('access_token');
  },
};
