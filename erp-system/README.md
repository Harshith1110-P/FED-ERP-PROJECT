# KL University ERP System - Frontend

A comprehensive university management system with role-based access control and separate servers for different user types.

## 🚀 Features

- **Multi-Role Support**: Student, Teacher, Admin, and Administrator roles
- **Role-Specific Servers**: Dedicated servers for each user type
- **Responsive Design**: Optimized for desktop and mobile devices
- **Modern UI**: Clean, professional interface with intuitive navigation
- **Real-time Data**: Mock data with realistic university scenarios
- **Complete Functionality**: Full CRUD operations and data management

## 🖥️ Separate Servers Setup

The ERP system provides **dedicated servers** for each user role, each running on a different port with pre-configured role selection.

### Server Configuration

| Role | Port | URL | Default Login |
|------|------|-----|---------------|
| **Student** | 5173 | http://localhost:5173 | Role: Student (pre-selected) |
| **Teacher** | 5174 | http://localhost:5174 | Role: Teacher (pre-selected) |
| **Admin** | 5175 | http://localhost:5175 | Role: Admin (pre-selected) |
| **Administrator** | 5176 | http://localhost:5176 | Role: Administrator (pre-selected) |

## 🏃‍♂️ Running the Servers

### Individual Servers

Run each server separately for specific role testing:

```bash
# Student Server (Port 5173)
npm run dev:student

# Teacher Server (Port 5174)
npm run dev:teacher

# Admin Server (Port 5175)
npm run dev:admin

# Administrator Server (Port 5176)
npm run dev:administrator
```

### All Servers at Once

Run all role-specific servers simultaneously:

```bash
npm run start:all
```

This will start all four servers concurrently, each on their respective ports.

## 🎯 User Roles & Features

### 👨‍🎓 Student Portal (Port 5173)
- **Academic Records**: View grades, GPA, and transcripts
- **Attendance Tracking**: Monitor class attendance
- **Teacher Communication**: Message instructors
- **Course Schedules**: View class timetables

### 👨‍🏫 Teacher Portal (Port 5174)
- **Student Management**: Access and update student records
- **Grade Assignment**: Enter and modify student grades
- **Revaluation Review**: Process grade change requests with marks modification
- **Class Scheduling**: Manage course timetables

### 👨‍💼 Admin Portal (Port 5175)
- **User Management**: Create, edit, delete, and manage user accounts
- **System Reports**: View analytics and usage statistics
- **Announcement Management**: Create and broadcast system messages
- **Course Administration**: Manage course catalogs

### 🏢 Administrator Portal (Port 5176)
- **Institutional Operations**: Oversee university-wide operations
- **Resource Management**: Manage infrastructure and resources
- **Advanced Analytics**: Comprehensive reporting and insights
- **System Administration**: Full administrative control

## 🔧 Technical Details

### Environment Variables
Each server uses `VITE_DEFAULT_ROLE` to pre-select the appropriate role:
- `VITE_DEFAULT_ROLE=student` → Student server
- `VITE_DEFAULT_ROLE=teacher` → Teacher server
- `VITE_DEFAULT_ROLE=admin` → Admin server
- `VITE_DEFAULT_ROLE=administrator` → Administrator server

### Build Commands
```bash
# Build for specific roles
npm run build:student      # Student-focused build
npm run build:teacher      # Teacher-focused build
npm run build:admin        # Admin-focused build
npm run build:administrator # Administrator-focused build
```

## 📊 Data & Functionality

### Mock Data Included
- **500+ Students** with complete academic records
- **50+ Teachers** with course assignments
- **100+ Courses** across multiple departments
- **Realistic Grades** and attendance records
- **Revaluation System** with marks modification
- **User Management** with role-based permissions

### Key Features
- ✅ **Role-Based Access Control**: Automatic permission management
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile
- ✅ **Data Persistence**: Local storage for session management
- ✅ **Form Validation**: Comprehensive input validation
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Navigation**: Intuitive menu systems for each role

## 🏗️ Architecture

```
erp-system/
├── src/
│   ├── components/        # Reusable UI components
│   ├── contexts/         # React Context for state management
│   ├── pages/           # Role-specific page components
│   │   ├── StudentDashboard.jsx
│   │   ├── TeacherDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── AdministratorDashboard.jsx
│   ├── utils/           # Utility functions
│   └── App.jsx         # Main application component
├── public/             # Static assets
└── package.json       # Dependencies and scripts
```

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start All Servers**
   ```bash
   npm run start:all
   ```

3. **Access Applications**
   - Student: http://localhost:5173
   - Teacher: http://localhost:5174
   - Admin: http://localhost:5175
   - Administrator: http://localhost:5176

4. **Login**
   - Use registered account credentials (see below)
   - Role is pre-selected based on server
   - Click "Sign in" to access the dashboard

## 🎯 Registered Account Credentials

The system uses **pre-registered accounts only** for security. Use these credentials:

### **👨‍🎓 Student Accounts**
| Email | Password | Name | Department |
|-------|----------|------|------------|
| john.doe@student.klu.edu | student123 | John Doe | Computer Science |
| jane.smith@student.klu.edu | student123 | Jane Smith | Electrical Engineering |
| bob.johnson@student.klu.edu | student123 | Bob Johnson | Mechanical Engineering |
| alice.brown@student.klu.edu | student123 | Alice Brown | Civil Engineering |
| charlie.wilson@student.klu.edu | student123 | Charlie Wilson | Information Technology |

### **👨‍🏫 Teacher Accounts**
| Email | Password | Name | Department |
|-------|----------|------|------------|
| dr.sarah.davis@teacher.klu.edu | teacher123 | Dr. Sarah Davis | Computer Science |
| prof.michael.johnson@teacher.klu.edu | teacher123 | Prof. Michael Johnson | Electrical Engineering |
| dr.emily.chen@teacher.klu.edu | teacher123 | Dr. Emily Chen | Mechanical Engineering |
| mr.robert.wilson@teacher.klu.edu | teacher123 | Mr. Robert Wilson | Civil Engineering |

### **👨‍💼 Admin Accounts**
| Email | Password | Name | Department |
|-------|----------|------|------------|
| admin@klu.edu | admin123 | System Administrator | IT Administration |
| manager@klu.edu | admin123 | Academic Manager | Academic Affairs |

### **🏢 Administrator Accounts**
| Email | Password | Name | Department |
|-------|----------|------|------------|
| director@klu.edu | admin123 | Dr. Robert Director | Executive |
| dean@klu.edu | admin123 | Prof. Lisa Dean | Executive |

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Intuitive Navigation**: Role-specific menu systems
- **Interactive Elements**: Hover effects and animations
- **Data Visualization**: Charts and progress indicators
- **Form Controls**: User-friendly input components
- **Responsive Layout**: Adapts to different screen sizes

## 🔐 Security Features

- **Registered Accounts Only**: Pre-approved user access control
- **Role-Based Access**: Automatic permission enforcement
- **Account Validation**: Email and password verification against registered accounts
- **Role Consistency**: Ensures selected role matches account registration
- **Input Validation**: Client-side and server-side validation
- **Session Management**: Secure user session handling
- **Data Protection**: Safe handling of sensitive information
- **No Public Registration**: Administrator-controlled account creation

## 📱 Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## 🐛 Troubleshooting

### Port Conflicts
If ports are already in use, the servers will automatically find available ports.

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Permission Issues
Ensure you have proper permissions to run development servers on the specified ports.

## 📞 Support

For technical support or questions:
- Check the console for error messages
- Verify all dependencies are installed
- Ensure ports 5173-5176 are available

## 📄 License

This project is part of the KL University ERP System demonstration.

---

**🎓 KL University ERP System - Empowering Education Through Technology**
