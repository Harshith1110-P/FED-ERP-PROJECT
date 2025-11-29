// Registered accounts for KL University ERP System
// Only these accounts can log in to the system

export const REGISTERED_ACCOUNTS = [
  // Student Accounts
  {
    id: 1,
    email: 'john.doe@student.klu.edu',
    password: 'student123',
    role: 'student',
    name: 'John Doe',
    studentId: 'STU2024001',
    department: 'Computer Science',
    year: '3rd Year'
  },
  {
    id: 2,
    email: 'jane.smith@student.klu.edu',
    password: 'student123',
    role: 'student',
    name: 'Jane Smith',
    studentId: 'STU2024002',
    department: 'Electrical Engineering',
    year: '2nd Year'
  },
  {
    id: 3,
    email: 'bob.johnson@student.klu.edu',
    password: 'student123',
    role: 'student',
    name: 'Bob Johnson',
    studentId: 'STU2024003',
    department: 'Mechanical Engineering',
    year: '4th Year'
  },
  {
    id: 4,
    email: 'alice.brown@student.klu.edu',
    password: 'student123',
    role: 'student',
    name: 'Alice Brown',
    studentId: 'STU2024004',
    department: 'Civil Engineering',
    year: '1st Year'
  },
  {
    id: 5,
    email: 'charlie.wilson@student.klu.edu',
    password: 'student123',
    role: 'student',
    name: 'Charlie Wilson',
    studentId: 'STU2024005',
    department: 'Information Technology',
    year: '3rd Year'
  },

  // Teacher Accounts
  {
    id: 6,
    email: 'dr.sarah.davis@teacher.klu.edu',
    password: 'teacher123',
    role: 'teacher',
    name: 'Dr. Sarah Davis',
    employeeId: 'TCH2024001',
    department: 'Computer Science',
    designation: 'Associate Professor'
  },
  {
    id: 7,
    email: 'prof.michael.johnson@teacher.klu.edu',
    password: 'teacher123',
    role: 'teacher',
    name: 'Prof. Michael Johnson',
    employeeId: 'TCH2024002',
    department: 'Electrical Engineering',
    designation: 'Professor'
  },
  {
    id: 8,
    email: 'dr.emily.chen@teacher.klu.edu',
    password: 'teacher123',
    role: 'teacher',
    name: 'Dr. Emily Chen',
    employeeId: 'TCH2024003',
    department: 'Mechanical Engineering',
    designation: 'Assistant Professor'
  },
  {
    id: 9,
    email: 'mr.robert.wilson@teacher.klu.edu',
    password: 'teacher123',
    role: 'teacher',
    name: 'Mr. Robert Wilson',
    employeeId: 'TCH2024004',
    department: 'Civil Engineering',
    designation: 'Lecturer'
  },

  // Admin Accounts
  {
    id: 10,
    email: 'admin@klu.edu',
    password: 'admin123',
    role: 'admin',
    name: 'System Administrator',
    employeeId: 'ADM2024001',
    department: 'IT Administration',
    designation: 'System Administrator'
  },
  {
    id: 11,
    email: 'manager@klu.edu',
    password: 'admin123',
    role: 'admin',
    name: 'Academic Manager',
    employeeId: 'ADM2024002',
    department: 'Academic Affairs',
    designation: 'Academic Manager'
  },

  // Administrator Accounts
  {
    id: 12,
    email: 'director@klu.edu',
    password: 'admin123',
    role: 'administrator',
    name: 'Dr. Robert Director',
    employeeId: 'DIR2024001',
    department: 'Executive',
    designation: 'Director'
  },
  {
    id: 13,
    email: 'dean@klu.edu',
    password: 'admin123',
    role: 'administrator',
    name: 'Prof. Lisa Dean',
    employeeId: 'DEA2024001',
    department: 'Executive',
    designation: 'Dean'
  },
  // Example: New account added via manual process
  {
    id: 14,
    email: 'demo.student@student.klu.edu',
    password: 'demo123',
    role: 'student',
    name: 'Demo Student',
    studentId: 'STU2024006',
    department: 'Computer Science',
    year: '1st Year'
  }
];

// Helper function to find account by email and password
export const findAccount = (email, password) => {
  return REGISTERED_ACCOUNTS.find(
    account => account.email === email && account.password === password
  );
};

// Helper function to get all accounts by role
export const getAccountsByRole = (role) => {
  return REGISTERED_ACCOUNTS.filter(account => account.role === role);
};

// Helper function to check if email exists
export const emailExists = (email) => {
  return REGISTERED_ACCOUNTS.some(account => account.email === email);
};