# User Management CRUD Application

A modern React TypeScript application with user registration and management capabilities, featuring dark mode and offline detection.

## Features

- **User Registration Form** - Beautiful form with validation using react-hook-form and yup
- **User Management Table** - CRUD operations with search functionality
- **Dark Mode Toggle** - Switch between light and dark themes with smooth transitions
- **Offline Detection** - Shows network status using useHooks
- **Responsive Design** - Mobile-friendly interface
- **Modern UI** - Clean, gradient-based design matching the provided mockups

## Technology Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4
- **Form Management**: React Hook Form + Yup validation
- **State Management**: Redux Toolkit
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Custom Hooks**: useHooks for network status detection

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header with theme toggle
│   └── EditUserModal.tsx # Modal for editing users
├── pages/              # Page components
│   ├── Home.tsx        # User table with CRUD operations
│   └── Register.tsx    # User registration form
├── store/              # Redux store configuration
│   ├── store.ts        # Store setup
│   ├── userSlice.ts    # User state management
│   └── hooks.ts        # Typed Redux hooks
├── services/           # API services
│   └── api.ts          # MockAPI integration
├── hooks/              # Custom hooks
│   └── useNetworkStatus.ts # Network status detection
├── context/            # React context
│   └── ThemeContext.tsx # Theme management
└── types/              # TypeScript type definitions
    └── user.ts         # User interface types
```

## API Integration

The application integrates with [MockAPI](https://68a108826f8c17b8f5d906b2.mockapi.io/register) for:
- Fetching users
- Creating new users
- Updating existing users
- Deleting users

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd register-login
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### 1. User Registration Form
- Two-column layout matching the design mockup
- Form validation with Yup schema
- Password confirmation matching
- Gender selection with checkboxes
- Gradient submit button

### 2. User Management Table
- Responsive table with user information
- Search functionality across name, username, and email
- Edit and delete actions for each user
- Avatar initials with gradient backgrounds
- Hover effects and smooth transitions

### 3. Dark Mode
- Toggle between light and dark themes
- Persistent theme preference in localStorage
- Smooth color transitions
- Consistent dark mode styling across all components

### 4. Network Status
- Real-time network connectivity detection
- Visual indicators for online/offline status
- Uses useHooks for reliable network state monitoring

### 5. State Management
- Redux Toolkit for global state management
- React Query for server state and caching
- Optimistic updates for better UX
- Error handling and loading states

## Customization

### Adding New Fields
To add new user fields, update:
1. `src/types/user.ts` - Add new field to interfaces
2. `src/pages/Register.tsx` - Add form field with validation
3. `src/pages/Home.tsx` - Display new field in table
4. `src/components/EditUserModal.tsx` - Allow editing new field

### Styling
The application uses Tailwind CSS with custom color schemes and animations. Modify `tailwind.config.js` to customize:
- Color palette
- Animation durations
- Custom components

### API Endpoints
Update `src/services/api.ts` to change API endpoints or add new API methods.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
