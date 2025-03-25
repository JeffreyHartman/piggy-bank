// Base API configuration
const API_URL = import.meta.env.VITE_API_URL || 'https://localhost:7057';

export interface UserInfo {
  username: string;
  isAuthenticated: boolean;
  fullName: string;
  email: string;
}

export async function fetchUserInfo(): Promise<UserInfo> {
  try {
    const response = await fetch(`${API_URL}/api/Users/info`, {
      credentials: 'include', // Important for Windows Auth
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch user info:', error);
    throw error;
  }
}