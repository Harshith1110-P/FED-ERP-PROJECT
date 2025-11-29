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

## 🎯 Account Access Process

### **For Existing Users**
The system uses **pre-registered accounts only** for security. Use these credentials:

### **For New Users - Instant Account Creation**
If you don't have an account yet, follow these steps:

1. **Visit any server** (e.g., http://localhost:5173)
2. **Click "Request Account Access"** on the login page
3. **Fill out the account request form** with your details and create a strong password
4. **Submit your request** - account is created instantly
5. **Automatic login** with your chosen credentials
6. **Immediate access** to your role-specific dashboard
7. **Start using the ERP system** right away!

### **Account Request Form Requirements**
- **Full Name**: Your complete legal name
- **University Email**: Must end with @klu.edu
- **Role**: Student, Teacher, or Administrator
- **Department**: Your academic department
- **ID**: Student ID (for students) or Employee ID (for faculty/admin)
- **Password**: Strong password meeting security requirements
- **Confirm Password**: Must match the password field
- **Reason**: Why you need ERP system access
- **Contact**: Optional phone number for urgent contact

### **Password Requirements**
Your password must meet these security standards:
- **Minimum 8 characters** long
- **At least one uppercase letter** (A-Z)
- **At least one lowercase letter** (a-z)
- **At least one number** (0-9)
- **At least one special character** (!@#$%^&*()_+-=[]{}|;':",./<>?)

**Example strong passwords:**
- `MySecurePass123!`
- `University@2024`
- `KLUstudent#456`

### **What Happens After Submission?**
1. **Immediate Confirmation**: Success message displayed
2. **Administrator Review**: Request reviewed within 2-3 business days
3. **Email Notification**: Approval/rejection sent to your email
4. **Account Creation**: If approved, account added to system
5. **Credential Delivery**: Login details sent via email

### **Current Registered Accounts**

## 👤 How to Create New Accounts

### **Method 1: Admin User Management (Runtime)**
Administrators can add new accounts through the system interface:

1. **Login as Admin** using admin credentials
2. **Navigate to Admin Dashboard** → **User Management**
3. **Click "Add User"** button
4. **Fill in account details**:
   - Full Name
   - Email Address (must follow university format)
   - Role (Student/Teacher/Admin/Administrator)
5. **Click "Add User"** to create the account
6. **New account is immediately available** for login

### **Method 2: Manual Account Addition (Development)**
For development or bulk account creation:

1. **Open `src/utils/registeredAccounts.js`**
2. **Add new account object** to the `REGISTERED_ACCOUNTS` array:

```javascript
{
  id: 14, // Next sequential ID
  email: "new.student@klu.edu",
  password: "securepassword123",
  role: "student",
  name: "New Student Name",
  studentId: "STU2024006",
  department: "Computer Science",
  year: "1st Year"
}
```

3. **Save the file** and restart the development server
4. **New account is available** for immediate login

### **Account Format Guidelines**

#### **Student Accounts**
- **Email**: `firstname.lastname@student.klu.edu`
- **Password**: `student123` (standard) or custom
- **ID Format**: `STU2024XXX` (sequential)
- **Required Fields**: `studentId`, `department`, `year`

#### **Teacher Accounts**
- **Email**: `firstname.lastname@teacher.klu.edu`
- **Password**: `teacher123` (standard) or custom
- **ID Format**: `TCH2024XXX` (sequential)
- **Required Fields**: `employeeId`, `department`, `designation`

#### **Admin Accounts**
- **Email**: `role@klu.edu` (e.g., `admin@klu.edu`)
- **Password**: `admin123` (standard)
- **ID Format**: `ADM2024XXX` (sequential)
- **Required Fields**: `employeeId`, `department`, `designation`

#### **Administrator Accounts**
- **Email**: `title@klu.edu` (e.g., `director@klu.edu`)
- **Password**: `admin123` (standard)
- **ID Format**: `DIR2024XXX`, `DEA2024XXX` (sequential)
- **Required Fields**: `employeeId`, `department`, `designation`

### **Security Best Practices**

- **Use university email format** for all accounts
- **Set strong passwords** for production use
- **Assign appropriate roles** based on user responsibilities
- **Keep account IDs sequential** for database consistency
- **Document account creation** for audit purposes

### **Bulk Account Creation**

For adding multiple accounts, use this template:

```javascript
// Add to registeredAccounts.js
{
  id: 15,
  email: "bulk.student1@student.klu.edu",
  password: "student123",
  role: "student",
  name: "Bulk Student 1",
  studentId: "STU2024007",
  department: "Information Technology",
  year: "2nd Year"
},
{
  id: 16,
  email: "bulk.teacher1@teacher.klu.edu",
  password: "teacher123",
  role: "teacher",
  name: "Bulk Teacher 1",
  employeeId: "TCH2024005",
  department: "Electrical Engineering",
  designation: "Lecturer"
}
```

**Note**: After manual account addition, commit changes to version control for tracking.

### **👨‍🎓 Student Accounts**
| Email | Password | Name | Department |
|-------|----------|------|------------|
| john.doe@student.klu.edu | student123 | John Doe | Computer Science |
| jane.smith@student.klu.edu | student123 | Jane Smith | Electrical Engineering |
| bob.johnson@student.klu.edu | student123 | Bob Johnson | Mechanical Engineering |
| alice.brown@student.klu.edu | student123 | Alice Brown | Civil Engineering |
| charlie.wilson@student.klu.edu | student123 | Charlie Wilson | Information Technology |
| demo.student@student.klu.edu | demo123 | Demo Student | Computer Science |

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
