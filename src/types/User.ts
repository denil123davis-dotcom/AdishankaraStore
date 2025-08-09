export interface User {
  id: string;
  collegeId: string;
  name: string;
  email: string;
  course: string;
  year: number;
  profileImage?: string;
  joinedDate: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}