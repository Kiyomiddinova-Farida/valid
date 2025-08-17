export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  phoneNumber: number;
  password: string;
  confirmPassword: string;
  gender: string[];
}

export interface CreateUserRequest {
  fullName: string;
  username: string;
  email: string;
  phoneNumber: number;
  password: string;
  confirmPassword: string;
  gender: string[];
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> {
  id: string;
}
