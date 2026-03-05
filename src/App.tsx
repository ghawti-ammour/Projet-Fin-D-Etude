import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  LayoutDashboard, 
  LogOut, 
  Plus, 
  Search, 
  GraduationCap, 
  Clock, 
  BarChart3, 
  ChevronRight,
  Menu,
  X,
  Briefcase,
  Layers,
  AlertCircle,
  Check,
  Trash2,
  Edit2,
  MessageSquare,
  User,
  Camera,
  Save,
  Lock,
  Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserRole, 
  TeacherStatus, 
  ModuleType, 
  Teacher, 
  Module, 
  Assignment, 
  UserSession,
  Parcours,
  ParcoursType,
  LMDLevel,
  Message,
  MessageStatus
} from './types';
import { MOCK_TEACHERS, MOCK_MODULES, MOCK_ASSIGNMENTS, MOCK_PARCOURS } from './mockData';

// --- Components ---

const SplashScreen = ({ onComplete }: { onComplete: () => void, key?: React.Key }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage(1), 1000); // Show full text
    const timer2 = setTimeout(() => setStage(2), 3000); // Transition to S.A.C.H
    const timer3 = setTimeout(() => onComplete(), 5000); // Finish
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Logo Container */}
        <motion.div
          initial={{ scale: 0, rotate: -220, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 120, 
            damping: 15,
            duration: 1.2 
          }}
          className="w-28 h-28 bg-blue-600 rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.3)] mb-12 relative"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
          >
            <GraduationCap size={56} className="text-white" />
          </motion.div>
          
          {/* Orbiting particles */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 rounded-full"
              animate={{
                rotate: 360,
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                width: 4 + i * 2,
                height: 4 + i * 2,
                left: '50%',
                top: '50%',
                marginLeft: -2 - i,
                marginTop: -2 - i,
                transformOrigin: `${40 + i * 20}px ${40 + i * 20}px`
              }}
            />
          ))}
        </motion.div>

        {/* Text Animation Area */}
        <div className="h-20 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {stage === 1 && (
              <motion.div
                key="full-text"
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center"
              >
                <h2 className="text-blue-400 text-sm font-bold tracking-[0.3em] uppercase mb-2">System of</h2>
                <h2 className="text-white text-2xl font-light tracking-[0.1em] uppercase text-center px-4">
                  Affectation & Count Hours
                </h2>
              </motion.div>
            )}
            {stage >= 2 && (
              <motion.div
                key="abbreviation"
                initial={{ opacity: 0, scale: 0.8, letterSpacing: "1.5em", filter: "blur(20px)" }}
                animate={{ opacity: 1, scale: 1, letterSpacing: "0.4em", filter: "blur(0px)" }}
                transition={{ 
                  duration: 1.2,
                  type: "spring",
                  stiffness: 100
                }}
                className="flex flex-col items-center"
              >
                <h1 className="text-7xl font-black text-white font-display italic">
                  S.A.C.H
                </h1>
                <motion.div 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "100%", opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mt-4"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Immersive Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[150px]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_transparent_0%,_#050505_100%)]" />
      </div>
    </motion.div>
  );
};

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
  key?: React.Key;
}

const GlassCard = ({ children, className = "", delay = 0, onClick }: GlassCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className={`glass rounded-2xl p-4 sm:p-6 ${className}`}
    onClick={onClick}
  >
    {children}
  </motion.div>
);

const StatCard = ({ label, value, icon: Icon, colorClass = "text-blue-400", className = "" }: any) => (
  <GlassCard className={`flex items-center gap-4 ${className}`}>
    <div className={`p-3 rounded-xl bg-white/5 ${colorClass} shrink-0`}>
      <Icon size={24} />
    </div>
    <div className="min-w-0">
      <p className="text-xs sm:text-sm text-slate-400 font-medium truncate">{label}</p>
      <h3 className="text-xl sm:text-2xl font-bold text-white truncate">{value}</h3>
    </div>
  </GlassCard>
);

// --- Main App ---

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [session, setSession] = useState<UserSession | null>(null);
  const [parcours, setParcours] = useState<Parcours[]>(MOCK_PARCOURS);
  const [teachers, setTeachers] = useState<Teacher[]>(MOCK_TEACHERS);
  const [modules, setModules] = useState<Module[]>(MOCK_MODULES);
  const [assignments, setAssignments] = useState<Assignment[]>(MOCK_ASSIGNMENTS);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedParcoursId, setSelectedParcoursId] = useState<string | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);
  const [selectedParcoursType, setSelectedParcoursType] = useState<ParcoursType | null>(null);
  const [selectedLMDLevel, setSelectedLMDLevel] = useState<LMDLevel | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Modal State
  const [isParcoursModalOpen, setIsParcoursModalOpen] = useState(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [newlyCreatedTeacher, setNewlyCreatedTeacher] = useState<Teacher | null>(null);
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [isManageAssignmentsModalOpen, setIsManageAssignmentsModalOpen] = useState(false);
  const [isDeleteConfirmModalOpen, setIsDeleteConfirmModalOpen] = useState(false);
  const [isNewMessageModalOpen, setIsNewMessageModalOpen] = useState(false);
  const [replyToMessage, setReplyToMessage] = useState<Message | null>(null);
  const [teacherToDelete, setTeacherToDelete] = useState<Teacher | null>(null);
  const [selectedModuleForAssignment, setSelectedModuleForAssignment] = useState<Module | null>(null);
  const [assignmentError, setAssignmentError] = useState<string | null>(null);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  // Login Form State
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [adminProfile, setAdminProfile] = useState({
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@sach.com',
    password: 'admin',
    profilePhoto: ''
  });

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, tRes, mRes, aRes, msgRes, adminRes] = await Promise.all([
          fetch('/api/parcours'),
          fetch('/api/teachers'),
          fetch('/api/modules'),
          fetch('/api/assignments'),
          fetch('/api/messages'),
          fetch('/api/admin/profile')
        ]);

        if (pRes.ok) setParcours(await pRes.json());
        if (tRes.ok) setTeachers(await tRes.json());
        if (mRes.ok) setModules(await mRes.json());
        if (aRes.ok) setAssignments(await aRes.json());
        if (msgRes.ok) setMessages(await msgRes.json());
        if (adminRes.ok) setAdminProfile(await adminRes.json());
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  // Auth Logic
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!username || !password) {
      setLoginError('Please enter both username and password.');
      return;
    }

    // Simple mock validation
    if (selectedRole === UserRole.ADMIN) {
      if ((username === 'admin' || username === adminProfile.email) && password === adminProfile.password) {
        setSession({ id: adminProfile.id, role: UserRole.ADMIN, name: adminProfile.name });
      } else {
        setLoginError('Invalid administrator credentials.');
      }
    } else {
      // Find teacher by email and password
      const teacher = teachers.find(t => t.email.toLowerCase() === username.toLowerCase() && t.password === password);
      if (teacher) {
        setSession({ id: teacher.id, role: UserRole.TEACHER, name: teacher.name, teacherId: teacher.id });
      } else {
        setLoginError('Invalid faculty credentials.');
      }
    }
  };

  const handleLogout = () => {
    setSession(null);
    setSelectedRole(null);
    setUsername('');
    setPassword('');
    setActiveTab('dashboard');
  };

  // Calculation Logic
  const getTeacherLoad = (teacherId: string) => {
    const teacherAssignments = assignments.filter(a => a.teacherId === teacherId);
    const cm = teacherAssignments.filter(a => a.type === ModuleType.CM).reduce((acc, curr) => acc + curr.hours, 0);
    const td = teacherAssignments.filter(a => a.type === ModuleType.TD).reduce((acc, curr) => acc + curr.hours, 0);
    const tp = teacherAssignments.filter(a => a.type === ModuleType.TP).reduce((acc, curr) => acc + curr.hours, 0);
    return { cm, td, tp, total: cm + td + tp };
  };

  const globalStats = useMemo(() => {
    const totalHours = assignments.reduce((acc, curr) => acc + curr.hours, 0);
    const totalTeachers = teachers.length;
    const totalModules = modules.length;
    const totalParcours = parcours.length;
    return { totalHours, totalTeachers, totalModules, totalParcours };
  }, [assignments, teachers, modules, parcours]);

  const handleAddParcours = async (newParcours: Parcours) => {
    try {
      const res = await fetch('/api/parcours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newParcours)
      });
      if (res.ok) {
        setParcours(prev => [...prev, newParcours]);
        setIsParcoursModalOpen(false);
      }
    } catch (error) {
      console.error('Error adding parcours:', error);
    }
  };

  const handleAddTeacher = async (newTeacher: Teacher) => {
    try {
      const res = await fetch('/api/teachers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTeacher)
      });
      if (res.ok) {
        setTeachers(prev => [...prev, newTeacher]);
        setIsTeacherModalOpen(false);
        setNewlyCreatedTeacher(newTeacher);
      }
    } catch (error) {
      console.error('Error adding teacher:', error);
    }
  };

  const handleAddModule = async (newModule: Module) => {
    try {
      const res = await fetch('/api/modules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newModule)
      });
      if (res.ok) {
        setModules(prev => [...prev, newModule]);
        setIsModuleModalOpen(false);
      }
    } catch (error) {
      console.error('Error adding module:', error);
    }
  };

  const getTeacherCurrentHours = (teacherId: string) => {
    return assignments
      .filter(a => a.teacherId === teacherId)
      .reduce((acc, curr) => acc + curr.hours, 0);
  };

  const handleCreateAssignment = async (newAssignment: Assignment) => {
    const teacher = teachers.find(t => t.id === newAssignment.teacherId);
    if (!teacher) return;

    const currentHours = getTeacherCurrentHours(teacher.id);
    const isFull = teacher.status === TeacherStatus.PERMANENT && currentHours >= teacher.requiredHours;
    const isApproved = teacher.approvedOvertimeModuleIds.includes(newAssignment.moduleId);

    if (isFull && !isApproved) {
      setAssignmentError(`Professor ${teacher.name} has reached their required hours (${teacher.requiredHours}h). You cannot assign more modules unless they accept an overtime request.`);
      setTimeout(() => setAssignmentError(null), 6000);
      return;
    }

    try {
      if (editingAssignment) {
        const res = await fetch(`/api/assignments/${editingAssignment.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newAssignment)
        });
        if (res.ok) {
          setAssignments(prev => prev.map(a => a.id === editingAssignment.id ? newAssignment : a));
        }
      } else {
        const res = await fetch('/api/assignments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newAssignment)
        });
        if (res.ok) {
          setAssignments(prev => [...prev, newAssignment]);
        }
      }
      setIsAssignmentModalOpen(false);
      setSelectedModuleForAssignment(null);
      setEditingAssignment(null);
    } catch (error) {
      console.error('Error creating/updating assignment:', error);
    }
  };

  const handleDeleteAssignment = async (id: string) => {
    try {
      const res = await fetch(`/api/assignments/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setAssignments(prev => prev.filter(a => a.id !== id));
      }
    } catch (error) {
      console.error('Error deleting assignment:', error);
    }
  };

  const handleSendMessage = async (msg: Omit<Message, 'id' | 'createdAt' | 'status' | 'isRead'>) => {
    const newMessage: Message = {
      ...msg,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: MessageStatus.PENDING,
      isRead: false
    };
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMessage)
      });
      if (res.ok) {
        setMessages(prev => [...prev, newMessage]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleUpdateMessageStatus = async (messageId: string, status: MessageStatus) => {
    try {
      const res = await fetch(`/api/messages/${messageId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setMessages(prev => prev.map(m => {
          if (m.id === messageId) {
            const updated = { ...m, status, isRead: true };
            if (status === MessageStatus.ACCEPTED && m.moduleId) {
              setTeachers(teachers => teachers.map(t => {
                if (t.id === m.receiverId) {
                  return { ...t, approvedOvertimeModuleIds: [...t.approvedOvertimeModuleIds, m.moduleId!] };
                }
                return t;
              }));
            }
            return updated;
          }
          return m;
        }));
      }
    } catch (error) {
      console.error('Error updating message status:', error);
    }
  };

  const handleMarkMessagesAsRead = async () => {
    if (!session) return;
    const receiverId = session.role === UserRole.ADMIN ? 'admin' : session.teacherId;
    if (!receiverId) return;

    try {
      const res = await fetch(`/api/messages/read-all/${receiverId}`, { method: 'PUT' });
      if (res.ok) {
        setMessages(prev => prev.map(m => m.receiverId === receiverId ? { ...m, isRead: true } : m));
      }
    } catch (error) {
      console.error('Error marking messages as read:', error);
    }
  };

  useEffect(() => {
    if (activeTab === 'messages') {
      handleMarkMessagesAsRead();
    }
  }, [activeTab]);

  const handleUpdateAdminProfile = async (updatedProfile: any) => {
    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProfile)
      });
      if (res.ok) {
        setAdminProfile(updatedProfile);
      }
    } catch (error) {
      console.error('Error updating admin profile:', error);
    }
  };

  const handleUpdateTeacherProfile = async (updatedTeacher: Teacher) => {
    try {
      const res = await fetch(`/api/teachers/${updatedTeacher.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTeacher)
      });
      if (res.ok) {
        setTeachers(prev => prev.map(t => t.id === updatedTeacher.id ? updatedTeacher : t));
      }
    } catch (error) {
      console.error('Error updating teacher profile:', error);
    }
  };

  const handleDeleteTeacher = async (id: string) => {
    try {
      const res = await fetch(`/api/teachers/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setTeachers(prev => prev.filter(t => t.id !== id));
        setAssignments(prev => prev.filter(a => a.teacherId !== id));
      }
    } catch (error) {
      console.error('Error deleting teacher:', error);
    }
  };

  const isModuleFullyAssigned = (module: Module) => {
    const moduleAssignments = assignments.filter(a => a.moduleId === module.id);
    const assignedCM = moduleAssignments.filter(a => a.type === ModuleType.CM).reduce((acc, curr) => acc + curr.hours, 0);
    const assignedTD = moduleAssignments.filter(a => a.type === ModuleType.TD).reduce((acc, curr) => acc + curr.hours, 0);
    const assignedTP = moduleAssignments.filter(a => a.type === ModuleType.TP).reduce((acc, curr) => acc + curr.hours, 0);

    return assignedCM >= module.cmHours && 
           assignedTD >= module.tdHours && 
           assignedTP >= module.tpHours;
  };

  const handleOpenAssignmentModal = (module: Module) => {
    if (isModuleFullyAssigned(module)) {
      setAssignmentError(`Module ${module.code} is done affectation. All hours have been perfectly assigned.`);
      setTimeout(() => setAssignmentError(null), 4000);
      return;
    }
    setSelectedModuleForAssignment(module);
    setIsAssignmentModalOpen(true);
  };

  const unreadMessagesCount = useMemo(() => {
    if (!session) return 0;
    const receiverId = session.role === UserRole.ADMIN ? 'admin' : session.teacherId;
    return messages.filter(m => m.receiverId === receiverId && !m.isRead).length;
  }, [messages, session]);

  const modulesWithNoAssignmentsCount = useMemo(() => {
    return modules.filter(m => {
      const moduleAssignments = assignments.filter(a => a.moduleId === m.id);
      return moduleAssignments.length === 0;
    }).length;
  }, [modules, assignments]);

  const teacherNewAssignmentsCount = useMemo(() => {
    if (!session || session.role !== UserRole.TEACHER) return 0;
    const teacherAssignments = assignments.filter(a => a.teacherId === session.teacherId);
    const lastSeenCount = parseInt(localStorage.getItem(`lastSeenAssignments_${session.teacherId}`) || '0');
    return Math.max(0, teacherAssignments.length - lastSeenCount);
  }, [assignments, session]);

  useEffect(() => {
    if (activeTab === 'profile' && session?.role === UserRole.TEACHER) {
      const teacherAssignments = assignments.filter(a => a.teacherId === session.teacherId);
      localStorage.setItem(`lastSeenAssignments_${session.teacherId}`, teacherAssignments.length.toString());
    }
  }, [activeTab, assignments, session]);

  return (
    <AnimatePresence mode="wait">
      {showSplash ? (
        <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
      ) : !session ? (
        <motion.div 
          key="login-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="min-h-screen flex items-center justify-center p-4 bg-[#050505]"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="glass-dark w-full max-w-md rounded-3xl p-6 sm:p-8 border border-white/10"
          >
            <div className="flex flex-col items-center mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
                <GraduationCap size={32} className="text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white font-display">S.A.C.H</h1>
              <p className="text-slate-400 text-sm mt-1">Faculty Management System</p>
            </div>

            <AnimatePresence mode="wait">
              {!selectedRole ? (
                <motion.div 
                  key="role-selection"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  <button 
                    onClick={() => setSelectedRole(UserRole.ADMIN)}
                    className="w-full py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all flex items-center justify-between group"
                  >
                    <span>Login as Administrator</span>
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => setSelectedRole(UserRole.TEACHER)}
                    className="w-full py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold border border-white/10 transition-all flex items-center justify-between group"
                  >
                    <span>Login as Faculty Member</span>
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="login-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleLogin}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold text-white">
                      {selectedRole === UserRole.ADMIN ? 'Admin Login' : 'Faculty Login'}
                    </h2>
                    <button 
                      type="button"
                      onClick={() => {
                        setSelectedRole(null);
                        setLoginError('');
                      }}
                      className="text-xs text-blue-400 hover:text-blue-300 font-medium"
                    >
                      Change Role
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">
                        {selectedRole === UserRole.ADMIN ? 'Username' : 'Email Address'}
                      </label>
                      <input 
                        type="text" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder={selectedRole === UserRole.ADMIN ? "e.g., admin" : "e.g., alice.martin@univ.edu"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Password</label>
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                      />
                    </div>
                  </div>

                  {loginError && (
                    <p className="text-red-400 text-xs font-medium bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                      {loginError}
                    </p>
                  )}

                  <button 
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 transition-all"
                  >
                    Sign In
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            <p className="text-center text-slate-500 text-xs mt-8">
              &copy; 2024 University Faculty Management. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div 
          key="main-app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex min-h-screen overflow-hidden"
        >
      {/* Sidebar - Desktop */}
      <aside className={`hidden md:flex flex-col glass-dark border-r border-white/5 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-6 flex items-center gap-3">
          <div className="min-w-[40px] h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <GraduationCap size={24} className="text-white" />
          </div>
          {isSidebarOpen && <span className="text-xl font-bold text-white font-display">S.A.C.H</span>}
        </div>

        <nav className="flex-1 px-3 space-y-2 mt-4">
          <SidebarLink 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
            collapsed={!isSidebarOpen}
          />
          {session.role === UserRole.ADMIN && (
            <>
              <SidebarLink 
                icon={Users} 
                label="Teachers" 
                active={activeTab === 'teachers'} 
                onClick={() => setActiveTab('teachers')}
                collapsed={!isSidebarOpen}
              />
              <SidebarLink 
                icon={BookOpen} 
                label="Parcours & Modules" 
                active={activeTab === 'modules'} 
                onClick={() => {
                  setActiveTab('modules');
                  setSelectedParcoursId(null);
                  setSelectedSemester(null);
                  setSelectedParcoursType(null);
                  setSelectedLMDLevel(null);
                }}
                collapsed={!isSidebarOpen}
                badge={modulesWithNoAssignmentsCount > 0 ? 'error' : null}
              />
              <SidebarLink 
                icon={User} 
                label="My Profile" 
                active={activeTab === 'profile'} 
                onClick={() => setActiveTab('profile')}
                collapsed={!isSidebarOpen}
              />
              <SidebarLink 
                icon={MessageSquare} 
                label="Messages" 
                active={activeTab === 'messages'} 
                onClick={() => setActiveTab('messages')}
                collapsed={!isSidebarOpen}
                badge={unreadMessagesCount > 0 ? unreadMessagesCount : null}
              />
            </>
          )}
          {session.role === UserRole.TEACHER && (
            <>
              <SidebarLink 
                icon={User} 
                label="My Profile" 
                active={activeTab === 'profile'} 
                onClick={() => setActiveTab('profile')}
                collapsed={!isSidebarOpen}
                badge={teacherNewAssignmentsCount > 0 ? '!' : null}
              />
              <SidebarLink 
                icon={MessageSquare} 
                label="Messages" 
                active={activeTab === 'messages'} 
                onClick={() => setActiveTab('messages')}
                collapsed={!isSidebarOpen}
                badge={unreadMessagesCount > 0 ? unreadMessagesCount : null}
              />
            </>
          )}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
            <p className="text-slate-400 text-sm">Welcome back, {session.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-2">
              <Search size={18} className="text-slate-500 mr-2" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder:text-slate-500 w-40"
              />
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold overflow-hidden">
              {session.role === UserRole.TEACHER ? (
                teachers.find(t => t.id === session.teacherId)?.profilePhoto ? (
                  <img 
                    src={teachers.find(t => t.id === session.teacherId)?.profilePhoto} 
                    alt={session.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  session.name.charAt(0)
                )
              ) : (
                adminProfile.profilePhoto ? (
                  <img 
                    src={adminProfile.profilePhoto} 
                    alt={session.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  session.name.charAt(0)
                )
              )}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {session.role === UserRole.ADMIN ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard label="Total Teachers" value={globalStats.totalTeachers} icon={Users} colorClass="text-blue-400" />
                    <StatCard label="Active Modules" value={globalStats.totalModules} icon={BookOpen} colorClass="text-emerald-400" />
                    <StatCard label="Total Parcours" value={globalStats.totalParcours} icon={Layers} colorClass="text-indigo-400" />
                    <StatCard label="Total Hours" value={`${globalStats.totalHours}h`} icon={Clock} colorClass="text-amber-400" />
                  </div>

                  <GlassCard>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold text-white">Recent Assignments</h3>
                      <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="text-slate-500 text-sm border-bottom border-white/5">
                            <th className="pb-4 font-medium">Teacher</th>
                            <th className="pb-4 font-medium">Module</th>
                            <th className="pb-4 font-medium">Type</th>
                            <th className="pb-4 font-medium">Hours</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm">
                          {assignments.slice(0, 5).map((a) => {
                            const teacher = teachers.find(t => t.id === a.teacherId);
                            const module = modules.find(m => m.id === a.moduleId);
                            return (
                              <tr key={a.id} className="border-t border-white/5">
                                <td className="py-4 text-white font-medium">{teacher?.name}</td>
                                <td className="py-4 text-slate-300">{module?.name}</td>
                                <td className="py-4">
                                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                                    a.type === ModuleType.CM ? 'bg-blue-500/20 text-blue-400' :
                                    a.type === ModuleType.TD ? 'bg-emerald-500/20 text-emerald-400' :
                                    'bg-amber-500/20 text-amber-400'
                                  }`}>
                                    {a.type}
                                  </span>
                                </td>
                                <td className="py-4 text-white">{a.hours}h</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </GlassCard>
                </>
              ) : (
                <TeacherView 
                  teacherId={session.teacherId!} 
                  teachers={teachers} 
                  assignments={assignments} 
                  modules={modules} 
                  parcours={parcours}
                />
              )}
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {session.role === UserRole.TEACHER ? (
                <TeacherProfile 
                  teacherId={session.teacherId!} 
                  teachers={teachers} 
                  onUpdate={async (updatedTeacher) => {
                    await handleUpdateTeacherProfile(updatedTeacher);
                    setSession(prev => prev ? { ...prev, name: updatedTeacher.name } : null);
                  }}
                />
              ) : (
                <AdminProfile 
                  profile={adminProfile}
                  onUpdate={async (updatedProfile) => {
                    await handleUpdateAdminProfile(updatedProfile);
                    setSession(prev => prev ? { ...prev, name: updatedProfile.name } : null);
                  }}
                />
              )}
            </motion.div>
          )}

          {activeTab === 'teachers' && session.role === UserRole.ADMIN && (
            <motion.div 
              key="teachers"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Faculty Directory</h3>
                <button 
                  onClick={() => setIsTeacherModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all"
                >
                  <Plus size={18} /> Add Teacher
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {teachers.map((teacher) => {
                  const load = getTeacherLoad(teacher.id);
                  const progress = teacher.status === TeacherStatus.PERMANENT 
                    ? Math.min((load.total / teacher.requiredHours) * 100, 100)
                    : 0;

                  return (
                    <GlassCard key={teacher.id} className="group hover:border-white/30 transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-blue-400 overflow-hidden">
                            {teacher.profilePhoto ? (
                              <img src={teacher.profilePhoto} alt={teacher.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <Users size={24} />
                            )}
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-white">{teacher.name}</h4>
                            <p className="text-slate-400 text-sm">{teacher.grade} • {teacher.specialty}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                            teacher.status === TeacherStatus.PERMANENT ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-500/20 text-slate-400'
                          }`}>
                            {teacher.status}
                          </span>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setTeacherToDelete(teacher);
                              setIsDeleteConfirmModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 relative z-10"
                            title="Delete Teacher"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Current Load</span>
                          <span className="text-white font-medium">{load.total}h {teacher.status === TeacherStatus.PERMANENT && `/ ${teacher.requiredHours}h`}</span>
                        </div>
                        {teacher.status === TeacherStatus.PERMANENT && (
                          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              className={`h-full ${progress > 90 ? 'bg-red-500' : 'bg-blue-500'}`}
                            />
                          </div>
                        )}
                        <div className="flex gap-2">
                          <div className="flex-1 bg-white/5 rounded-lg p-2 text-center">
                            <p className="text-[10px] text-slate-500 uppercase font-bold">CM</p>
                            <p className="text-sm text-white font-bold">{load.cm}h</p>
                          </div>
                          <div className="flex-1 bg-white/5 rounded-lg p-2 text-center">
                            <p className="text-[10px] text-slate-500 uppercase font-bold">TD</p>
                            <p className="text-sm text-white font-bold">{load.td}h</p>
                          </div>
                          <div className="flex-1 bg-white/5 rounded-lg p-2 text-center">
                            <p className="text-[10px] text-slate-500 uppercase font-bold">TP</p>
                            <p className="text-sm text-white font-bold">{load.tp}h</p>
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'messages' && (
            <motion.div 
              key="messages"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Messages & Notifications</h3>
                {session.role === UserRole.TEACHER && (
                  <button 
                    onClick={() => setIsNewMessageModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all"
                  >
                    <Plus size={18} /> New Message to Admin
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {messages.filter(m => 
                  session.role === UserRole.ADMIN ? m.receiverId === 'admin' || m.senderId === 'admin' : m.receiverId === session.teacherId || m.senderId === session.teacherId
                ).length === 0 ? (
                  <GlassCard className="text-center py-12">
                    <MessageSquare size={48} className="mx-auto text-slate-600 mb-4 opacity-20" />
                    <p className="text-slate-500">No messages yet.</p>
                  </GlassCard>
                ) : (
                  messages
                    .filter(m => session.role === UserRole.ADMIN ? m.receiverId === 'admin' || m.senderId === 'admin' : m.receiverId === session.teacherId || m.senderId === session.teacherId)
                    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                    .map((msg) => (
                      <GlassCard key={msg.id} className="border border-white/5">
                        <div className="flex justify-between items-start">
                          <div className="flex gap-4">
                            <div className={`p-3 rounded-xl ${msg.senderId === 'admin' ? 'bg-blue-500/10 text-blue-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                              <Mail size={20} />
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-bold text-white">
                                  {msg.senderId === 'admin' ? 'Administration' : teachers.find(t => t.id === msg.senderId)?.name}
                                </span>
                                <span className="text-[10px] text-slate-500">{new Date(msg.createdAt).toLocaleString()}</span>
                              </div>
                              <p className="text-sm text-slate-300 mb-3">{msg.content}</p>
                              
                              {msg.moduleId && (
                                <div className="bg-white/5 rounded-lg p-3 border border-white/10 mb-3">
                                  <p className="text-xs font-bold text-blue-400 mb-1">Overtime Request</p>
                                  <p className="text-xs text-white">
                                    Module: {modules.find(m => m.id === msg.moduleId)?.name} ({msg.moduleType}) - {msg.hours}h
                                  </p>
                                </div>
                              )}

                              <div className="flex items-center gap-3">
                                {msg.status === MessageStatus.PENDING && msg.receiverId === session.teacherId && (
                                  <>
                                    <button 
                                      onClick={() => handleUpdateMessageStatus(msg.id, MessageStatus.ACCEPTED)}
                                      className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all"
                                    >
                                      Accept
                                    </button>
                                    <button 
                                      onClick={() => handleUpdateMessageStatus(msg.id, MessageStatus.REFUSED)}
                                      className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all"
                                    >
                                      Refuse
                                    </button>
                                  </>
                                )}
                                {msg.receiverId === (session.role === UserRole.ADMIN ? 'admin' : session.teacherId) && (
                                  <button 
                                    onClick={() => {
                                      setReplyToMessage(msg);
                                      setIsNewMessageModalOpen(true);
                                    }}
                                    className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-1"
                                  >
                                    <MessageSquare size={12} /> Reply
                                  </button>
                                )}
                                {msg.status !== MessageStatus.PENDING && msg.moduleId && (
                                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                                    msg.status === MessageStatus.ACCEPTED ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                                  }`}>
                                    {msg.status}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </GlassCard>
                    ))
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'modules' && session.role === UserRole.ADMIN && (
            <motion.div 
              key="modules"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {!selectedParcoursId ? (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-4">
                      {selectedParcoursType && (
                        <button 
                          onClick={() => {
                            if (selectedLMDLevel) setSelectedLMDLevel(null);
                            else setSelectedParcoursType(null);
                          }}
                          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 transition-all"
                        >
                          <ChevronRight size={20} className="transform rotate-180" />
                        </button>
                      )}
                      <h3 className="text-xl font-bold text-white">
                        {!selectedParcoursType ? 'Select System Type' : 
                         selectedParcoursType === ParcoursType.LMD && !selectedLMDLevel ? 'Select LMD Level' :
                         'Select Year'}
                      </h3>
                    </div>
                    <button 
                      onClick={() => setIsParcoursModalOpen(true)}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all"
                    >
                      <Plus size={18} /> Add Parcours
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {!selectedParcoursType ? (
                      <>
                        <GlassCard 
                          className="cursor-pointer hover:bg-white/5 transition-all border border-transparent hover:border-blue-500/30"
                          onClick={() => setSelectedParcoursType(ParcoursType.LMD)}
                        >
                          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
                            <Layers size={24} />
                          </div>
                          <h4 className="text-lg font-bold text-white mb-2">LMD System</h4>
                          <p className="text-sm text-slate-400 mb-4">Licence, Master, Doctorat hierarchy.</p>
                          <div className="flex items-center text-blue-400 text-xs font-bold uppercase tracking-wider">
                            Select <ChevronRight size={14} className="ml-1" />
                          </div>
                        </GlassCard>
                        <GlassCard 
                          className="cursor-pointer hover:bg-white/5 transition-all border border-transparent hover:border-blue-500/30"
                          onClick={() => setSelectedParcoursType(ParcoursType.INGENIEUR)}
                        >
                          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4">
                            <Briefcase size={24} />
                          </div>
                          <h4 className="text-lg font-bold text-white mb-2">Ingénieur System</h4>
                          <p className="text-sm text-slate-400 mb-4">5-year engineering cycle.</p>
                          <div className="flex items-center text-indigo-400 text-xs font-bold uppercase tracking-wider">
                            Select <ChevronRight size={14} className="ml-1" />
                          </div>
                        </GlassCard>
                      </>
                    ) : selectedParcoursType === ParcoursType.LMD && !selectedLMDLevel ? (
                      <>
                        <GlassCard 
                          className="cursor-pointer hover:bg-white/5 transition-all border border-transparent hover:border-blue-500/30"
                          onClick={() => setSelectedLMDLevel(LMDLevel.LICENCE)}
                        >
                          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
                            <GraduationCap size={24} />
                          </div>
                          <h4 className="text-lg font-bold text-white mb-2">Licence</h4>
                          <p className="text-sm text-slate-400 mb-4">3-year undergraduate program.</p>
                          <div className="flex items-center text-emerald-400 text-xs font-bold uppercase tracking-wider">
                            Select <ChevronRight size={14} className="ml-1" />
                          </div>
                        </GlassCard>
                        <GlassCard 
                          className="cursor-pointer hover:bg-white/5 transition-all border border-transparent hover:border-blue-500/30"
                          onClick={() => setSelectedLMDLevel(LMDLevel.MASTER)}
                        >
                          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-4">
                            <GraduationCap size={24} />
                          </div>
                          <h4 className="text-lg font-bold text-white mb-2">Master</h4>
                          <p className="text-sm text-slate-400 mb-4">2-year graduate program.</p>
                          <div className="flex items-center text-amber-400 text-xs font-bold uppercase tracking-wider">
                            Select <ChevronRight size={14} className="ml-1" />
                          </div>
                        </GlassCard>
                      </>
                    ) : (
                      parcours
                        .filter(p => p.type === selectedParcoursType && (selectedParcoursType === ParcoursType.INGENIEUR || p.level === selectedLMDLevel))
                        .map((p) => (
                          <GlassCard 
                            key={p.id} 
                            className="cursor-pointer hover:bg-white/5 transition-all border border-transparent hover:border-blue-500/30"
                            onClick={() => setSelectedParcoursId(p.id)}
                          >
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
                              <Clock size={24} />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-2">{p.name}</h4>
                            <p className="text-sm text-slate-400 mb-4 line-clamp-2">{p.description}</p>
                            <div className="flex items-center text-blue-400 text-xs font-bold uppercase tracking-wider">
                              Select Year <ChevronRight size={14} className="ml-1" />
                            </div>
                          </GlassCard>
                        ))
                    )}
                  </div>
                </>
              ) : !selectedSemester ? (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setSelectedParcoursId(null)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 transition-all"
                      >
                        <ChevronRight size={20} className="transform rotate-180" />
                      </button>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {parcours.find(p => p.id === selectedParcoursId)?.name}
                        </h3>
                        <p className="text-xs text-slate-500">Select Semester</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
                    <GlassCard 
                      className="cursor-pointer hover:bg-white/5 transition-all border border-transparent hover:border-blue-500/30"
                      onClick={() => setSelectedSemester(1)}
                    >
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
                        <Clock size={24} />
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">Semester 1</h4>
                      <p className="text-sm text-slate-400 mb-4">View modules for the first semester.</p>
                      <div className="flex items-center text-blue-400 text-xs font-bold uppercase tracking-wider">
                        Select <ChevronRight size={14} className="ml-1" />
                      </div>
                    </GlassCard>
                    
                    {!(parcours.find(p => p.id === selectedParcoursId)?.type === ParcoursType.LMD && 
                       parcours.find(p => p.id === selectedParcoursId)?.level === LMDLevel.MASTER && 
                       parcours.find(p => p.id === selectedParcoursId)?.year === 2) && (
                      <GlassCard 
                        className="cursor-pointer hover:bg-white/5 transition-all border border-transparent hover:border-blue-500/30"
                        onClick={() => setSelectedSemester(2)}
                      >
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
                          <Clock size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">Semester 2</h4>
                        <p className="text-sm text-slate-400 mb-4">View modules for the second semester.</p>
                        <div className="flex items-center text-emerald-400 text-xs font-bold uppercase tracking-wider">
                          Select <ChevronRight size={14} className="ml-1" />
                        </div>
                      </GlassCard>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setSelectedSemester(null)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 transition-all"
                      >
                        <ChevronRight size={20} className="transform rotate-180" />
                      </button>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {parcours.find(p => p.id === selectedParcoursId)?.name} - Semester {selectedSemester}
                        </h3>
                        <p className="text-xs text-slate-500">Modules & Assignments</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsModuleModalOpen(true)}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all"
                    >
                      <Plus size={18} /> Add Module
                    </button>
                  </div>

                  <AnimatePresence>
                    {assignmentError && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl flex items-center gap-3 mb-6"
                      >
                        <AlertCircle size={18} />
                        <span className="text-sm font-medium">{assignmentError}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {modules.filter(m => m.parcoursId === selectedParcoursId && m.semester === selectedSemester).map((module) => (
                      <GlassCard key={module.id} className="flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded uppercase tracking-wider">
                              {module.code}
                            </span>
                            <span className="text-xs text-slate-500">Semester {module.semester}</span>
                          </div>
                          <h4 className="text-lg font-bold text-white mb-2">{module.name}</h4>
                          <div className="flex gap-2 mt-3">
                            {module.cmHours > 0 && (
                              <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">CM: {module.cmHours}h</span>
                            )}
                            {module.tdHours > 0 && (
                              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">TD: {module.tdHours}h</span>
                            )}
                            {module.tpHours > 0 && (
                              <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">TP: {module.tpHours}h</span>
                            )}
                          </div>
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                          <div className="flex -space-x-2">
                            {assignments.filter(a => a.moduleId === module.id).map((a, i) => (
                              <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0A192F] bg-slate-700 flex items-center justify-center text-[10px] text-white font-bold">
                                {teachers.find(t => t.id === a.teacherId)?.name.charAt(0)}
                              </div>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => {
                                setSelectedModuleForAssignment(module);
                                setIsManageAssignmentsModalOpen(true);
                              }}
                              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 transition-all flex items-center gap-2 text-xs"
                              title="Manage Assignments"
                            >
                              <Briefcase size={16} />
                            </button>
                            <button 
                              onClick={() => handleOpenAssignmentModal(module)}
                              className={`p-2 rounded-lg transition-all flex items-center gap-2 text-xs ${
                                isModuleFullyAssigned(module)
                                  ? 'bg-emerald-500/10 text-emerald-400 cursor-not-allowed border border-emerald-500/20'
                                  : 'bg-white/5 hover:bg-white/10 text-slate-400'
                              }`}
                            >
                              {isModuleFullyAssigned(module) ? (
                                <>
                                  <Check size={16} /> Completed
                                </>
                              ) : (
                                <>
                                  <Plus size={16} /> Assign
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* New Message Modal */}
      <AnimatePresence>
        {isNewMessageModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsNewMessageModalOpen(false);
                setReplyToMessage(null);
              }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-dark rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {replyToMessage ? 'Reply to Message' : 'Message Administration'}
                </h3>
                <button 
                  onClick={() => {
                    setIsNewMessageModalOpen(false);
                    setReplyToMessage(null);
                  }}
                  className="p-2 rounded-xl hover:bg-white/5 text-slate-400 transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              {replyToMessage && (
                <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Replying to:</p>
                  <p className="text-sm text-slate-300 italic">"{replyToMessage.content}"</p>
                </div>
              )}
              <form onSubmit={(e) => {
                e.preventDefault();
                const content = (e.target as any).content.value;
                handleSendMessage({
                  senderId: session?.role === UserRole.ADMIN ? 'admin' : session?.teacherId!,
                  receiverId: replyToMessage ? replyToMessage.senderId : 'admin',
                  content: replyToMessage ? `Re: ${content}` : content
                });
                setIsNewMessageModalOpen(false);
                setReplyToMessage(null);
              }} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Message Content</label>
                  <textarea 
                    name="content"
                    required
                    placeholder={replyToMessage ? "Type your reply..." : "Type your message to the administration..."}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => {
                      setIsNewMessageModalOpen(false);
                      setReplyToMessage(null);
                    }}
                    className="flex-1 py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 transition-all"
                  >
                    {replyToMessage ? 'Send Reply' : 'Send Message'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteConfirmModalOpen && teacherToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsDeleteConfirmModalOpen(false);
                setTeacherToDelete(null);
              }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md glass-dark rounded-3xl p-8 border border-white/10 shadow-2xl text-center"
            >
              <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={40} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Confirm Deletion</h3>
              <p className="text-slate-400 mb-8">
                Are you sure you want to delete <span className="text-white font-bold">{teacherToDelete.name}</span>? 
                This action is permanent and will remove all associated assignments.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    setIsDeleteConfirmModalOpen(false);
                    setTeacherToDelete(null);
                  }}
                  className="flex-1 py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    handleDeleteTeacher(teacherToDelete.id);
                    setIsDeleteConfirmModalOpen(false);
                    setTeacherToDelete(null);
                  }}
                  className="flex-1 py-4 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold shadow-lg shadow-red-600/20 transition-all"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Parcours Modal */}
      <AnimatePresence>
        {isParcoursModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsParcoursModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-dark rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white">Add New Parcours</h3>
                <button 
                  onClick={() => setIsParcoursModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-white/5 text-slate-400 transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              <ParcoursForm onSubmit={handleAddParcours} onCancel={() => setIsParcoursModalOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Teacher Modal */}
      <AnimatePresence>
        {isTeacherModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTeacherModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-dark rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white">Add New Teacher</h3>
                <button 
                  onClick={() => setIsTeacherModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-white/5 text-slate-400 transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              <TeacherForm onSubmit={handleAddTeacher} onCancel={() => setIsTeacherModalOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Teacher Credentials Modal */}
      <AnimatePresence>
        {newlyCreatedTeacher && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNewlyCreatedTeacher(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-slate-900 border border-emerald-500/30 rounded-3xl p-8 shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Teacher Added!</h3>
              <p className="text-slate-400 mb-8">Please provide these credentials to the teacher so they can access their account.</p>
              
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 text-left space-y-4 mb-8">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Login Email</p>
                  <p className="text-white font-mono">{newlyCreatedTeacher.email}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Password</p>
                  <p className="text-white font-mono">{newlyCreatedTeacher.password}</p>
                </div>
              </div>

              <button 
                onClick={() => setNewlyCreatedTeacher(null)}
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-lg shadow-emerald-600/20"
              >
                Got it
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Module Modal */}
      <AnimatePresence>
        {isModuleModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModuleModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-dark rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white">Add New Module</h3>
                <button 
                  onClick={() => setIsModuleModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-white/5 text-slate-400 transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              <ModuleForm 
                onSubmit={handleAddModule} 
                onCancel={() => setIsModuleModalOpen(false)} 
                parcours={parcours} 
                defaultParcoursId={selectedParcoursId}
                defaultSemester={selectedSemester}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Assignment Modal */}
      <AnimatePresence>
        {isAssignmentModalOpen && selectedModuleForAssignment && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsAssignmentModalOpen(false);
                setSelectedModuleForAssignment(null);
              }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-dark rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">Assign Module</h3>
                  <p className="text-sm text-slate-400">{selectedModuleForAssignment.name} ({selectedModuleForAssignment.code})</p>
                </div>
                <button 
                  onClick={() => {
                    setIsAssignmentModalOpen(false);
                    setSelectedModuleForAssignment(null);
                  }}
                  className="p-2 rounded-xl hover:bg-white/5 text-slate-400 transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              <AssignmentForm 
                module={selectedModuleForAssignment} 
                teachers={teachers} 
                onSubmit={handleCreateAssignment} 
                initialData={editingAssignment}
                getTeacherCurrentHours={getTeacherCurrentHours}
                onSendMessage={handleSendMessage}
                onCancel={() => {
                  setIsAssignmentModalOpen(false);
                  setSelectedModuleForAssignment(null);
                  setEditingAssignment(null);
                }} 
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manage Assignments Modal */}
      <AnimatePresence>
        {isManageAssignmentsModalOpen && selectedModuleForAssignment && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsManageAssignmentsModalOpen(false);
                setSelectedModuleForAssignment(null);
              }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-dark rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">Manage Assignments</h3>
                  <p className="text-sm text-slate-400">{selectedModuleForAssignment.name} ({selectedModuleForAssignment.code})</p>
                </div>
                <button 
                  onClick={() => {
                    setIsManageAssignmentsModalOpen(false);
                    setSelectedModuleForAssignment(null);
                  }}
                  className="p-2 rounded-xl hover:bg-white/5 text-slate-400 transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              <ManageAssignmentsModal 
                module={selectedModuleForAssignment}
                teachers={teachers}
                assignments={assignments}
                onEdit={(assignment) => {
                  setEditingAssignment(assignment);
                  setIsManageAssignmentsModalOpen(false);
                  setIsAssignmentModalOpen(true);
                }}
                onDelete={handleDeleteAssignment}
                onCancel={() => {
                  setIsManageAssignmentsModalOpen(false);
                  setSelectedModuleForAssignment(null);
                }}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Nav - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-dark border-t border-white/10 px-6 py-3 flex justify-between items-center z-50">
        <MobileNavLink icon={LayoutDashboard} active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
        {session.role === UserRole.ADMIN ? (
          <>
            <MobileNavLink icon={Users} active={activeTab === 'teachers'} onClick={() => setActiveTab('teachers')} />
            <MobileNavLink 
              icon={BookOpen} 
              active={activeTab === 'modules'} 
              onClick={() => {
                setActiveTab('modules');
                setSelectedParcoursId(null);
                setSelectedSemester(null);
                setSelectedParcoursType(null);
                setSelectedLMDLevel(null);
              }} 
              badge={modulesWithNoAssignmentsCount > 0 ? 'error' : null}
            />
            <MobileNavLink icon={User} active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
            <MobileNavLink 
              icon={MessageSquare} 
              active={activeTab === 'messages'} 
              onClick={() => setActiveTab('messages')} 
              badge={unreadMessagesCount > 0 ? unreadMessagesCount : null}
            />
          </>
        ) : (
          <>
            <MobileNavLink 
              icon={User} 
              active={activeTab === 'profile'} 
              onClick={() => setActiveTab('profile')} 
              badge={teacherNewAssignmentsCount > 0 ? '!' : null}
            />
            <MobileNavLink 
              icon={MessageSquare} 
              active={activeTab === 'messages'} 
              onClick={() => setActiveTab('messages')} 
              badge={unreadMessagesCount > 0 ? unreadMessagesCount : null}
            />
          </>
        )}
        <MobileNavLink icon={LogOut} active={false} onClick={handleLogout} />
      </nav>
    </motion.div>
  )}
</AnimatePresence>
);
}

// --- Sub-components ---

function SidebarLink({ icon: Icon, label, active, onClick, collapsed, badge }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all group relative ${
        active 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
          : 'text-slate-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      <div className="relative">
        <Icon size={20} className={active ? 'text-white' : 'group-hover:text-blue-400 transition-colors'} />
        {collapsed && badge && (
          <div className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-slate-900 ${badge === 'error' ? 'bg-red-500' : 'bg-red-600'}`} />
        )}
      </div>
      {!collapsed && <span className="font-medium flex-1 text-left">{label}</span>}
      {!collapsed && badge && (
        <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
          badge === 'error' ? 'bg-red-500/20 text-red-500' : 'bg-red-600 text-white'
        }`}>
          {badge === 'error' ? <AlertCircle size={10} /> : badge}
        </div>
      )}
    </button>
  );
}

function MobileNavLink({ icon: Icon, active, onClick, badge }: any) {
  return (
    <button 
      onClick={onClick}
      className={`p-2 rounded-xl transition-all relative ${active ? 'text-blue-400 bg-blue-400/10' : 'text-slate-500'}`}
    >
      <Icon size={24} />
      {badge && (
        <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold border border-slate-900 ${
          badge === 'error' ? 'bg-red-500' : 'bg-red-600 text-white'
        }`}>
          {badge === 'error' ? '!' : badge}
        </div>
      )}
    </button>
  );
}

function AssignmentForm({ module, teachers, onSubmit, onCancel, initialData, getTeacherCurrentHours, onSendMessage }: { module: Module, teachers: Teacher[], onSubmit: (a: Assignment) => void, onCancel: () => void, initialData?: Assignment | null, getTeacherCurrentHours: (id: string) => number, onSendMessage: (msg: any) => void }) {
  const [formData, setFormData] = useState({
    teacherId: initialData?.teacherId || teachers[0]?.id || '',
    type: initialData?.type || ModuleType.CM,
    hours: initialData?.hours || module.cmHours
  });

  const selectedTeacher = teachers.find(t => t.id === formData.teacherId);
  const currentHours = selectedTeacher ? getTeacherCurrentHours(selectedTeacher.id) : 0;
  const isFull = selectedTeacher?.status === TeacherStatus.PERMANENT && currentHours >= selectedTeacher.requiredHours;
  const isApproved = selectedTeacher?.approvedOvertimeModuleIds.includes(module.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAssignment: Assignment = {
      id: initialData?.id || `a-${Date.now()}`,
      moduleId: module.id,
      ...formData
    };
    onSubmit(newAssignment);
  };

  const handleRequestOvertime = () => {
    if (!selectedTeacher) return;
    onSendMessage({
      senderId: 'admin',
      receiverId: selectedTeacher.id,
      content: `Hello ${selectedTeacher.name}, we would like to assign you the module "${module.name}" (${formData.type}) for ${formData.hours}h. We noticed you have reached your required hours. Would you be willing to take this as overtime?`,
      moduleId: module.id,
      moduleType: formData.type,
      hours: formData.hours
    });
    alert(`Overtime request sent to ${selectedTeacher.name}.`);
  };

  const handleTypeChange = (type: ModuleType) => {
    let hours = 0;
    if (type === ModuleType.CM) hours = module.cmHours;
    if (type === ModuleType.TD) hours = module.tdHours;
    if (type === ModuleType.TP) hours = module.tpHours;
    setFormData(prev => ({ ...prev, type, hours }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Select Teacher</label>
        <select 
          required
          value={formData.teacherId}
          onChange={e => setFormData(prev => ({ ...prev, teacherId: e.target.value }))}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
        >
          {teachers.map(t => (
            <option key={t.id} value={t.id} className="bg-slate-900">{t.name} ({t.grade})</option>
          ))}
        </select>
        {selectedTeacher && (
          <div className="flex justify-between items-center px-1">
            <p className="text-[10px] font-medium text-slate-400">
              Current Load: <span className={isFull ? 'text-red-400' : 'text-blue-400'}>{currentHours}h</span> 
              {selectedTeacher.status === TeacherStatus.PERMANENT && ` / ${selectedTeacher.requiredHours}h`}
            </p>
            {isFull && !isApproved && (
              <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider flex items-center gap-1">
                <AlertCircle size={10} /> Full Capacity
              </span>
            )}
            {isApproved && (
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                <Check size={10} /> Overtime Approved
              </span>
            )}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Assignment Type</label>
        <div className="grid grid-cols-3 gap-3">
          {[ModuleType.CM, ModuleType.TD, ModuleType.TP].map((type) => {
            const isAvailable = (type === ModuleType.CM && module.cmHours > 0) || 
                               (type === ModuleType.TD && module.tdHours > 0) || 
                               (type === ModuleType.TP && module.tpHours > 0);
            return (
              <button
                key={type}
                type="button"
                disabled={!isAvailable}
                onClick={() => handleTypeChange(type)}
                className={`py-3 rounded-xl border font-bold text-sm transition-all ${
                  formData.type === type 
                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20' 
                    : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                } ${!isAvailable && 'opacity-30 cursor-not-allowed'}`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Hours to Assign</label>
        <input 
          required
          type="number" 
          value={formData.hours}
          onChange={e => setFormData(prev => ({ ...prev, hours: parseInt(e.target.value) || 0 }))}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 transition-all"
        >
          Cancel
        </button>
        {isFull && !isApproved ? (
          <button 
            type="button"
            onClick={handleRequestOvertime}
            className="flex-1 py-4 px-6 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2"
          >
            <Plus size={18} /> Request Overtime
          </button>
        ) : (
          <button 
            type="submit"
            className="flex-1 py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 transition-all"
          >
            Confirm Assignment
          </button>
        )}
      </div>
    </form>
  );
}

function ManageAssignmentsModal({ module, teachers, assignments, onEdit, onDelete, onCancel }: { module: Module, teachers: Teacher[], assignments: Assignment[], onEdit: (a: Assignment) => void, onDelete: (id: string) => void, onCancel: () => void }) {
  const moduleAssignments = assignments.filter(a => a.moduleId === module.id);

  return (
    <div className="space-y-6">
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {moduleAssignments.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            No assignments yet for this module.
          </div>
        ) : (
          moduleAssignments.map((assignment) => {
            const teacher = teachers.find(t => t.id === assignment.teacherId);
            return (
              <div key={assignment.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between group hover:bg-white/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold">
                    {teacher?.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{teacher?.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${
                        assignment.type === ModuleType.CM ? 'bg-blue-500/20 text-blue-400' :
                        assignment.type === ModuleType.TD ? 'bg-emerald-500/20 text-emerald-400' :
                        'bg-amber-500/20 text-amber-400'
                      }`}>
                        {assignment.type}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">{assignment.hours} Hours</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                  <button 
                    onClick={() => onEdit(assignment)}
                    className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-all"
                    title="Edit Assignment"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => onDelete(assignment.id)}
                    className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
                    title="Delete Assignment"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
      <button 
        onClick={onCancel}
        className="w-full py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 transition-all"
      >
        Close
      </button>
    </div>
  );
}

function TeacherForm({ onSubmit, onCancel }: { onSubmit: (t: Teacher) => void, onCancel: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: 'teacher', // Default password
    grade: '',
    specialty: '',
    status: TeacherStatus.PERMANENT,
    requiredHours: 192
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTeacher: Teacher = {
      id: `t-${Date.now()}`,
      approvedOvertimeModuleIds: [],
      ...formData
    };
    onSubmit(newTeacher);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name</label>
          <input 
            required
            type="text" 
            value={formData.name}
            onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Dr. John Doe"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email Address</label>
          <input 
            required
            type="email" 
            value={formData.email}
            onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
            placeholder="john.doe@univ.edu"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Login Password</label>
          <input 
            required
            type="text" 
            value={formData.password}
            onChange={e => setFormData(prev => ({ ...prev, password: e.target.value }))}
            placeholder="Set a password"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Grade</label>
          <input 
            required
            type="text" 
            value={formData.grade}
            onChange={e => setFormData(prev => ({ ...prev, grade: e.target.value }))}
            placeholder="e.g. Professor"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Specialty</label>
          <input 
            required
            type="text" 
            value={formData.specialty}
            onChange={e => setFormData(prev => ({ ...prev, specialty: e.target.value }))}
            placeholder="e.g. AI & Data Science"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Status</label>
          <select 
            value={formData.status}
            onChange={e => setFormData(prev => ({ ...prev, status: e.target.value as TeacherStatus, requiredHours: e.target.value === TeacherStatus.PERMANENT ? 192 : 0 }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
          >
            <option value={TeacherStatus.PERMANENT} className="bg-slate-900">Permanent</option>
            <option value={TeacherStatus.VACATAIRE} className="bg-slate-900">Vacataire</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Required Hours (Yearly)</label>
          <input 
            type="number" 
            disabled={formData.status === TeacherStatus.VACATAIRE}
            value={formData.requiredHours}
            onChange={e => setFormData(prev => ({ ...prev, requiredHours: parseInt(e.target.value) || 0 }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 transition-all"
        >
          Cancel
        </button>
        <button 
          type="submit"
          className="flex-1 py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 transition-all"
        >
          Save Teacher
        </button>
      </div>
    </form>
  );
}

function ModuleForm({ onSubmit, onCancel, parcours, defaultParcoursId, defaultSemester }: { onSubmit: (m: Module) => void, onCancel: () => void, parcours: Parcours[], defaultParcoursId?: string | null, defaultSemester?: number | null }) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    semester: defaultSemester || 1,
    cmHours: 0,
    tdHours: 0,
    tpHours: 0,
    parcoursId: defaultParcoursId || parcours[0]?.id || ''
  });

  const selectedParcours = parcours.find(p => p.id === formData.parcoursId);
  const isMaster2 = selectedParcours?.type === ParcoursType.LMD && 
                    selectedParcours?.level === LMDLevel.MASTER && 
                    selectedParcours?.year === 2;

  useEffect(() => {
    if (isMaster2 && formData.semester === 2) {
      setFormData(prev => ({ ...prev, semester: 1 }));
    }
  }, [isMaster2, formData.semester]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newModule: Module = {
      id: `m-${Date.now()}`,
      ...formData
    };
    onSubmit(newModule);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Select Parcours</label>
        <select 
          required
          value={formData.parcoursId}
          onChange={e => setFormData(prev => ({ ...prev, parcoursId: e.target.value }))}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
        >
          {parcours.map(p => (
            <option key={p.id} value={p.id} className="bg-slate-900">{p.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Module Code</label>
          <input 
            required
            type="text" 
            value={formData.code}
            onChange={e => setFormData(prev => ({ ...prev, code: e.target.value }))}
            placeholder="e.g. CS101"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Semester</label>
          <select 
            value={formData.semester}
            onChange={e => setFormData(prev => ({ ...prev, semester: parseInt(e.target.value) }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
          >
            <option value={1} className="bg-slate-900">Semester 1</option>
            {!isMaster2 && <option value={2} className="bg-slate-900">Semester 2</option>}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Module Name</label>
        <input 
          required
          type="text" 
          value={formData.name}
          onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
          placeholder="e.g. Introduction to Programming"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">CM Hours</label>
          <input 
            type="number" 
            value={formData.cmHours}
            onChange={e => setFormData(prev => ({ ...prev, cmHours: parseInt(e.target.value) || 0 }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">TD Hours</label>
          <input 
            type="number" 
            value={formData.tdHours}
            onChange={e => setFormData(prev => ({ ...prev, tdHours: parseInt(e.target.value) || 0 }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">TP Hours</label>
          <input 
            type="number" 
            value={formData.tpHours}
            onChange={e => setFormData(prev => ({ ...prev, tpHours: parseInt(e.target.value) || 0 }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 transition-all"
        >
          Cancel
        </button>
        <button 
          type="submit"
          className="flex-1 py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 transition-all"
        >
          Save Module
        </button>
      </div>
    </form>
  );
}

function ParcoursForm({ onSubmit, onCancel }: { onSubmit: (p: Parcours) => void, onCancel: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    type: ParcoursType.LMD,
    level: LMDLevel.LICENCE,
    year: 1,
    specialty: 'Informatique',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newParcours: Parcours = {
      id: `p-${Date.now()}`,
      ...formData,
      level: formData.type === ParcoursType.LMD ? formData.level : undefined
    };
    onSubmit(newParcours);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">System Type</label>
          <select 
            value={formData.type}
            onChange={e => setFormData(prev => ({ ...prev, type: e.target.value as ParcoursType }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
          >
            <option value={ParcoursType.LMD} className="bg-slate-900">LMD</option>
            <option value={ParcoursType.INGENIEUR} className="bg-slate-900">Ingénieur</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Specialty</label>
          <input 
            required
            type="text" 
            value={formData.specialty}
            onChange={e => setFormData(prev => ({ ...prev, specialty: e.target.value }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {formData.type === ParcoursType.LMD && (
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">LMD Level</label>
            <select 
              value={formData.level}
              onChange={e => setFormData(prev => ({ ...prev, level: e.target.value as LMDLevel }))}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
            >
              <option value={LMDLevel.LICENCE} className="bg-slate-900">Licence</option>
              <option value={LMDLevel.MASTER} className="bg-slate-900">Master</option>
            </select>
          </div>
        )}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Year</label>
          <select 
            value={formData.year}
            onChange={e => setFormData(prev => ({ ...prev, year: parseInt(e.target.value) }))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
          >
            {formData.type === ParcoursType.INGENIEUR ? (
              [1, 2, 3, 4, 5].map(y => <option key={y} value={y} className="bg-slate-900">Year {y}</option>)
            ) : formData.level === LMDLevel.LICENCE ? (
              [1, 2, 3].map(y => <option key={y} value={y} className="bg-slate-900">L{y}</option>)
            ) : (
              [1, 2].map(y => <option key={y} value={y} className="bg-slate-900">M{y}</option>)
            )}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Display Name</label>
        <input 
          required
          type="text" 
          value={formData.name}
          onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
          placeholder="e.g. L1 Informatique"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Description</label>
        <textarea 
          required
          value={formData.description}
          onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Short description..."
          rows={2}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
        />
      </div>
      <div className="flex gap-4 pt-4">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 py-4 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 transition-all"
        >
          Cancel
        </button>
        <button 
          type="submit"
          className="flex-1 py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 transition-all"
        >
          Save Parcours
        </button>
      </div>
    </form>
  );
}

function AdminProfile({ profile, onUpdate }: { profile: any, onUpdate: (profile: any) => void }) {
  const [formData, setFormData] = useState({
    name: profile.name,
    email: profile.email,
    password: profile.password,
    profilePhoto: profile.profilePhoto || ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePhoto: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onUpdate({
        ...profile,
        name: formData.name,
        email: formData.email,
        password: formData.password,
        profilePhoto: formData.profilePhoto
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving admin profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <GlassCard className="relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600/20 to-indigo-600/20" />
        
        <div className="relative pt-12 flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8 mb-8">
          <div className="relative group shrink-0">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-slate-800 border-4 border-slate-900 overflow-hidden shadow-2xl flex items-center justify-center">
              {formData.profilePhoto ? (
                <img src={formData.profilePhoto} alt={formData.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <User size={48} className="text-slate-600" />
              )}
            </div>
            {isEditing && (
              <label className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 p-1.5 sm:p-2 bg-blue-600 rounded-xl text-white cursor-pointer shadow-lg hover:bg-blue-500 transition-all">
                <Camera size={16} className="sm:w-[18px] sm:h-[18px]" />
                <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
              </label>
            )}
          </div>
          
          <div className="flex-1 text-center md:text-left pb-2 min-w-0">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1 truncate">{profile.name}</h3>
            <p className="text-slate-400 text-sm sm:text-base">System Administrator</p>
          </div>

          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`w-full md:w-auto px-6 py-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
              isEditing ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20'
            }`}
          >
            {isEditing ? <X size={18} /> : <Edit2 size={18} />}
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Admin Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  disabled={!isEditing}
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  disabled={!isEditing}
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Admin Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  disabled={!isEditing}
                  type="password" 
                  value={formData.password}
                  onChange={e => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {isEditing && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-end pt-4"
            >
              <button 
                type="submit"
                disabled={isSaving}
                className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition-all disabled:opacity-50"
              >
                {isSaving ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                {isSaving ? 'Saving Changes...' : 'Save Changes'}
              </button>
            </motion.div>
          )}
        </form>
      </GlassCard>
    </div>
  );
}

function TeacherProfile({ teacherId, teachers, onUpdate }: { teacherId: string, teachers: Teacher[], onUpdate: (teacher: Teacher) => void }) {
  const teacher = teachers.find(t => t.id === teacherId)!;
  const [formData, setFormData] = useState({
    name: teacher.name,
    email: teacher.email,
    password: teacher.password || '',
    profilePhoto: teacher.profilePhoto || ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePhoto: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onUpdate({
        ...teacher,
        name: formData.name,
        email: formData.email,
        password: formData.password,
        profilePhoto: formData.profilePhoto
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving teacher profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <GlassCard className="relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600/20 to-indigo-600/20" />
        
        <div className="relative pt-12 flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8 mb-8">
          <div className="relative group shrink-0">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-slate-800 border-4 border-slate-900 overflow-hidden shadow-2xl flex items-center justify-center">
              {formData.profilePhoto ? (
                <img src={formData.profilePhoto} alt={formData.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <User size={48} className="text-slate-600" />
              )}
            </div>
            {isEditing && (
              <label className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 p-1.5 sm:p-2 bg-blue-600 rounded-xl text-white cursor-pointer shadow-lg hover:bg-blue-500 transition-all">
                <Camera size={16} className="sm:w-[18px] sm:h-[18px]" />
                <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
              </label>
            )}
          </div>
          
          <div className="flex-1 text-center md:text-left pb-2 min-w-0">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1 truncate">{teacher.name}</h3>
            <p className="text-slate-400 text-sm sm:text-base">{teacher.grade} • {teacher.specialty}</p>
          </div>

          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`w-full md:w-auto px-6 py-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
              isEditing ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20'
            }`}
          >
            {isEditing ? <X size={18} /> : <Edit2 size={18} />}
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  disabled={!isEditing}
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  disabled={!isEditing}
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  disabled={!isEditing}
                  type="password" 
                  value={formData.password}
                  onChange={e => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Academic Status</label>
              <div className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-400 opacity-50 cursor-not-allowed">
                {teacher.status} (Read-only)
              </div>
            </div>
          </div>

          {isEditing && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-end pt-4"
            >
              <button 
                type="submit"
                disabled={isSaving}
                className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition-all disabled:opacity-50"
              >
                {isSaving ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                {isSaving ? 'Saving Changes...' : 'Save Changes'}
              </button>
            </motion.div>
          )}
        </form>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="text-center">
          <p className="text-xs font-bold text-slate-500 uppercase mb-1">Grade</p>
          <p className="text-xl font-bold text-white">{teacher.grade}</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-bold text-slate-500 uppercase mb-1">Specialty</p>
          <p className="text-xl font-bold text-white">{teacher.specialty}</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-bold text-slate-500 uppercase mb-1">Yearly Quota</p>
          <p className="text-xl font-bold text-white">{teacher.requiredHours}h</p>
        </GlassCard>
      </div>
    </div>
  );
}

function TeacherView({ teacherId, teachers, assignments, modules, parcours }: { teacherId: string, teachers: Teacher[], assignments: Assignment[], modules: Module[], parcours: Parcours[] }) {
  const teacher = teachers.find(t => t.id === teacherId)!;
  const teacherAssignments = assignments.filter(a => a.teacherId === teacherId);
  
  const stats = useMemo(() => {
    const cm = teacherAssignments.filter(a => a.type === ModuleType.CM).reduce((acc, curr) => acc + curr.hours, 0);
    const td = teacherAssignments.filter(a => a.type === ModuleType.TD).reduce((acc, curr) => acc + curr.hours, 0);
    const tp = teacherAssignments.filter(a => a.type === ModuleType.TP).reduce((acc, curr) => acc + curr.hours, 0);
    const total = cm + td + tp;
    return { cm, td, tp, total };
  }, [teacherAssignments]);

  const progress = teacher.status === TeacherStatus.PERMANENT 
    ? Math.min((stats.total / teacher.requiredHours) * 100, 100)
    : 0;

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        <GlassCard className="lg:col-span-2 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start p-6 sm:p-8">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold shadow-xl shadow-blue-600/20 shrink-0 overflow-hidden">
            {teacher.profilePhoto ? (
              <img src={teacher.profilePhoto} alt={teacher.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              teacher.name.charAt(0)
            )}
          </div>
          <div className="flex-1 text-center md:text-left min-w-0">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 truncate">{teacher.name}</h3>
            <p className="text-slate-400 text-sm sm:text-base mb-4">{teacher.grade} • {teacher.specialty}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3">
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] sm:text-xs font-medium text-slate-300">
                {teacher.status}
              </span>
              <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-[10px] sm:text-xs font-medium text-blue-400 truncate max-w-[200px]">
                {teacher.email}
              </span>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col items-center justify-center text-center p-6 sm:p-8">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="56"
                cy="56"
                r="50"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-white/5"
                style={{ cx: '50%', cy: '50%', r: '40%' }}
              />
              <motion.circle
                cx="56"
                cy="56"
                r="50"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: 251.2 - (251.2 * progress) / 100 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-blue-500"
                style={{ cx: '50%', cy: '50%', r: '40%' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl sm:text-2xl font-bold text-white">{stats.total}h</span>
              <span className="text-[8px] sm:text-[10px] text-slate-500 uppercase font-bold">Total Load</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            {teacher.status === TeacherStatus.PERMANENT 
              ? `${Math.round(progress)}% of ${teacher.requiredHours}h quota`
              : 'Hourly based workload'}
          </p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <StatCard label="CM Hours" value={`${stats.cm}h`} icon={Briefcase} colorClass="text-blue-400" />
        <StatCard label="TD Hours" value={`${stats.td}h`} icon={Users} colorClass="text-emerald-400" />
        <StatCard label="TP Hours" value={`${stats.tp}h`} icon={BarChart3} colorClass="text-amber-400" />
      </div>

      <GlassCard>
        <h3 className="text-lg font-bold text-white mb-6">My Assigned Modules</h3>
        {teacherAssignments.length > 0 ? (
          <div className="space-y-4">
            {teacherAssignments.map((a) => {
              const module = modules.find(m => m.id === a.moduleId);
              const p = parcours.find(p => p.id === module?.parcoursId);
              return (
                <div key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                      <BookOpen size={20} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-white font-bold truncate">{module?.name}</h4>
                      <p className="text-xs text-slate-500 truncate">
                        {module?.code} • {p?.name} • Semester {module?.semester}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                      a.type === ModuleType.CM ? 'bg-blue-500/20 text-blue-400' :
                      a.type === ModuleType.TD ? 'bg-emerald-500/20 text-emerald-400' :
                      'bg-amber-500/20 text-amber-400'
                    }`}>
                      {a.type}
                    </span>
                    <span className="text-white font-bold">{a.hours}h</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-600">
              <BookOpen size={32} />
            </div>
            <p className="text-slate-500">No modules assigned yet for this semester.</p>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
