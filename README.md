# User Management Frontend

**Overview**

This frontend, built with Next.js, React, and TypeScript, provides a user interface for a user management system with role-based access control (RBAC). It integrates with a Node.js/Express backend to manage users, roles, and permissions via REST APIs. The application features a responsive navbar, login/register pages, and a user management dashboard (UserManagement component) for CRUD operations and role/permission assignments. Key challenges, such as the navbar not updating after login, were resolved using a combination of React Context and client-side navigation strategies.
Tools and Technologies

Next.js (14.2.3): Framework for server-side rendering, client-side navigation, and file-based routing.
React (18.2.0): Library for building reusable UI components.
TypeScript: Static typing for improved code reliability and developer experience.
Axios (1.6.7): HTTP client for making API requests to the backend.
Tailwind CSS: Utility-first CSS framework for styling components.
ESLint & Prettier: Linting and formatting for consistent code quality.

**Implementation Details**

**Architecture:**

File-Based Routing: Uses Next.js’s app/ directory for routes (/login, /users, /roles, /permissions).
Client-Side Components: Components like ClientLayout, Login, and UserManagement are marked "use client" for client-side interactivity.
Layout System: ClientLayout (app/layout.tsx) wraps all pages, providing a persistent navbar and main content area.


**Authentication**

Auth Context: Initially used a React Context (AuthContext) to manage the user state (JWT token, username, email) and provide login, register, and logout functions.
API Integration: Uses Axios (src/lib/api.ts) with an interceptor to include the Authorization: Bearer <token> header in all requests.


**User Management:**

Component: UserManagement (src/components/UserManagement.tsx) displays a table of users with options to create, update, delete, and assign roles/permissions.
Data Fetching: Fetches users, roles, and permissions from the backend (/api/users, /api/roles, /api/permissions) on the /users page, with protected routes redirecting to /login if unauthenticated.
State Management: Uses React’s useState and useEffect to fetch and update data, with useAuth ensuring only authenticated users access the dashboard.


## Usage

**Login:**

Navigate to /login, enter credentials, and submit. The app redirects to /users, and the navbar updates to show Users, Roles, Permissions, and Logout.

**User Management:**

On /users, use the UserManagement component to view, create, update, delete users, and assign roles/permissions.
Requires admin role with permissions like view_users, create_user, assign_role, and assign_permission.

**Key Approaches**

Client-Side State Management: Used Context user state updates across components.
Protected Routes: Implemented route guards in pages (e.g., /users/page.tsx) to redirect unauthenticated users to /login.
Responsive Design: Leveraged Tailwind CSS for a clean, responsive UI.
Type Safety: Used TypeScript for type-safe API calls, state management, and component props.

**Dependencies**

next: ^14.2.3
react: ^18.2.0
axios: ^1.6.7
typescript: ^5.0.2
See package.json for full list.

