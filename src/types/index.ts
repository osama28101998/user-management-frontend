export interface User {
  _id?: string;
  username: string;
  email: string;
  password?: string;
  roles: string[];
  permissions: string[];
}

export interface Role {
  _id?: string;
  name: string;
  permissions: string[];
}

export interface Permission {
  _id?: string;
  name: string;
  description?: string;
}