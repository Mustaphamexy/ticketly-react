# Ticketly - React Ticket Management Application

A modern, responsive ticket management application built with React, featuring user authentication, real-time statistics, and comprehensive ticket CRUD operations.

## Features

- **User Authentication**: Secure login and signup with email validation
- **Protected Routes**: Dashboard accessible only to authenticated users
- **Ticket Management**: Create, read, update, and delete tickets
- **Status Tracking**: Manage ticket status (Open, In Progress, Closed)
- **Priority Levels**: Categorize tickets by priority (Low, Medium, High)
- **Real-time Dashboard**: View ticket statistics and analytics
- **Toast Notifications**: User-friendly feedback for all actions
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Theme**: Modern dark interface with glassmorphism effects

## Tech Stack

- **React 18.x** - UI library
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library (FaCheck, FiX, FiInfo)
- **localStorage** - Client-side data persistence

## Project Structure

\`\`\`
src/
├── components/
│   ├── common/
│   │   ├── Toast.jsx           # Toast notification component
│   │   └── ProtectedRoute.jsx  # Route protection wrapper
│   ├── layout/
│   │   ├── Header.jsx          # Navigation header
│   │   └── Footer.jsx          # Footer component
│   └── tickets/
│       ├── TicketCard.jsx      # Individual ticket display
│       ├── TicketForm.jsx      # Ticket creation/editing form
│       └── TicketList.jsx      # List of tickets
├── context/
│   └── AuthContext.jsx         # Authentication context
├── pages/
│   ├── Landing.jsx             # Landing page
│   ├── Login.jsx               # Login page
│   ├── Signup.jsx              # Signup page
│   └── Dashboard.jsx           # Main dashboard
├── App.jsx                     # Main app component
└── main.jsx                    # Entry point
\`\`\`

## Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd ticketly
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Creating an Account
1. Click "Sign Up" on the landing page
2. Enter your full name, email, and password
3. Confirm your password and click "Create Account"

### Logging In
1. Click "Login" on the landing page
2. Enter your email and password
3. Click "Sign In"

### Managing Tickets
1. From the dashboard, click "New Ticket" to create a ticket
2. Fill in the ticket details:
   - **Title**: Brief ticket title
   - **Description**: Detailed description
   - **Priority**: Low, Medium, or High
   - **Category**: General, Bug, Feature, or Support
   - **Status**: Open, In Progress, or Closed
3. Click "Create Ticket" to save

### Editing Tickets
1. Click "Edit" on any ticket card
2. Modify the ticket details
3. Click "Update Ticket" to save changes

### Deleting Tickets
1. Click "Delete" on any ticket card
2. Confirm the deletion in the dialog

### Viewing Statistics
The dashboard displays real-time statistics:
- **Total Tickets**: Total number of tickets created
- **Open Tickets**: Tickets with "Open" status (green)
- **Closed Tickets**: Tickets with "Closed" status (gray)

## Test Credentials

You can create any account through the signup page. Example:
- **Email**: test@example.com
- **Password**: test123

## Features in Detail

### Authentication
- Email validation on signup and login
- Password strength requirements (minimum 6 characters)
- Password confirmation on signup
- Secure session management using localStorage

### Ticket Management
- Full CRUD operations (Create, Read, Update, Delete)
- Form validation with error messages
- Delete confirmation dialog
- Real-time ticket statistics

### User Experience
- Toast notifications for all actions
- Responsive design for all screen sizes
- Decorative UI elements for visual appeal
- Smooth transitions and animations
- Accessible form inputs with proper labels

### Data Persistence
- All data stored in browser's localStorage
- Separate storage per user
- Automatic data loading on page refresh

## Accessibility Features

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all interactive elements
- Sufficient color contrast for readability
- Toast notifications with proper ARIA roles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Status Colors

- **Open**: Green (#22c55e)
- **In Progress**: Amber (#f59e0b)
- **Closed**: Gray (#6b7280)

## Priority Colors

- **Low**: Blue (#3b82f6)
- **Medium**: Yellow (#eab308)
- **High**: Red (#ef4444)

## Known Limitations

- Data is stored locally in the browser (not synced across devices)
- No backend server integration
- No real email verification
- No password recovery mechanism

## Future Enhancements

- Backend API integration
- Real email verification
- Password reset functionality
- User profile management
- Ticket filtering and search
- Ticket assignment to team members
- Comments and activity logs
- Export tickets to PDF
- Dark/Light theme toggle

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For support, please open an issue on the repository or contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: October 2025
