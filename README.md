# Contact Management App

A full-stack contact management application with role-based authentication and CRUD operations.

## Features

### 🔐 Authentication

- User registration and login
- JWT-based authentication
- Role-based access control (Admin/User)
- Protected routes

### 👥 Contact Management

- **Create** new contacts with name, email, phone, company, address, and notes
- **Read** all contacts (users see only their own, admins see all)
- **Update** existing contact information
- **Delete** contacts with confirmation
- **Search** contacts by name, email, phone, or company

### 🎭 Role-Based Access

- **Users**: Can only manage their own contacts
- **Admins**: Can view and manage all contacts in the system

## Tech Stack

### Backend

- **Node.js** with Express.js
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** enabled for cross-origin requests

### Frontend

- **React** with TypeScript
- **React Router** for navigation
- **Context API** for state management
- **Tailwind CSS** for styling
- **Vite** for fast development

## Project Structure

```
Task-two/
├── src/                    # Backend source
│   ├── Controllers/
│   │   ├── authController.ts
│   │   └── contactController.ts
│   ├── models/
│   │   ├── User.ts
│   │   └── Contact.ts
│   ├── Routes/
│   │   ├── userRoutes.ts
│   │   └── contactRoutes.ts
│   ├── middleware/
│   │   └── auth.ts
│   └── app.ts
├── Frontend/               # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   └── contacts/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.tsx
│   └── package.json
├── dbConfig.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. **Install dependencies:**

   ```bash
   cd Task-two
   npm install
   ```

2. **Environment Variables:**
   Create a `.env` file in the root directory:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=3000
   ```

3. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:3000`

### Frontend Setup

1. **Install dependencies:**

   ```bash
   cd Frontend
   npm install
   ```

2. **Start the frontend development server:**
   ```bash
   npm run dev
   ```
   App will run on `http://localhost:5173`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Contacts (Protected Routes)

- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get specific contact
- `POST /api/contacts` - Create new contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact
- `GET /api/contacts/search?q=query` - Search contacts

## Usage

### For Users

1. **Register/Login**: Create an account or sign in
2. **Add Contacts**: Click "Add Contact" to create new entries
3. **Search**: Use the search bar to find specific contacts
4. **Edit/Delete**: Use the icons on contact cards to modify or remove entries

### For Admins

- All user functionality plus:
- **View All Contacts**: See contacts from all users
- **Manage Any Contact**: Edit or delete any contact in the system

## Security Features

- **Password Hashing**: All passwords are hashed using bcrypt
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Backend and frontend route protection
- **Role-Based Access**: Different permissions for users and admins
- **Input Validation**: Frontend and backend data validation

## Development

### Backend Commands

```bash
npm run dev      # Start with nodemon (development)
npm run build    # Compile TypeScript
npm start        # Run compiled JavaScript
```

### Frontend Commands

```bash
npm run dev      # Start Vite development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Contact Schema

```typescript
{
  name: string (required)
  email: string (required)
  phone: string (required)
  address?: string
  company?: string
  notes?: string
  userId: ObjectId (auto-assigned)
  createdAt: Date
  updatedAt: Date
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes.
