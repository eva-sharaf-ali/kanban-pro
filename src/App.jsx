import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { supabase } from './supabase';
import {
  Plus,
  Search,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  Sparkles,
  Sun,
  Moon,
  ArrowLeft,
  ArrowRight,
  GripVertical,
  X,
  Layers,
  LogOut,
  Mail,
  Lock,
  KeyRound,
  Loader2,
  CloudCheck,
  Eye,
  EyeOff,
  Languages,
  AlertCircle,
  Link2,
  ExternalLink,
} from 'lucide-react';

const THEME_KEY = 'kanban_pro_theme_v1';
const LANG_KEY = 'kanban_pro_lang_v1';

const TRANSLATIONS = {
  ar: {
    brandSub: 'مساحة عمل سحابية آمنة لإدارة مشاريعك',
    loginTitle: 'تسجيل الدخول',
    signupTitle: 'إنشاء حساب جديد',
    forgotTitle: 'استعادة كلمة المرور',
    updatePassTitle: 'تعيين كلمة مرور جديدة',
    loginDesc: 'أدخلي بياناتكِ للوصول إلى لوحة مهامكِ السحابية',
    signupDesc: 'أنشئي حساباً مجانياً لحفظ ومزامنة مهامكِ في أي وقت',
    forgotDesc: 'سنرسل رابط إعادة تعيين كلمة المرور إلى بريدكِ الإلكتروني',
    updatePassDesc: 'اكتبي كلمة المرور الجديدة لحسابكِ',
    emailLabel: 'البريد الإلكتروني',
    passwordLabel: 'كلمة المرور',
    newPasswordLabel: 'كلمة المرور الجديدة',
    forgotLink: 'نسيت كلمة المرور؟',
    showPass: 'إظهار كلمة المرور',
    hidePass: 'إخفاء كلمة المرور',
    loginBtn: 'دخول إلى المنصة',
    signupBtn: 'إنشاء الحساب',
    forgotBtn: 'إرسال رابط الاستعادة',
    updatePassBtn: 'حفظ كلمة المرور الجديدة',
    noAccount: 'ليس لديكِ حساب بعد؟',
    createAccountLink: 'أنشئي حساباً جديداً',
    haveAccount: 'لديكِ حساب بالفعل؟',
    loginLink: 'تسجيل الدخول',
    signupSuccess: 'تم إنشاء الحساب! تحققي من بريدكِ الإلكتروني لتأكيد الحساب ثم سجّلي الدخول.',
    forgotSuccess: 'تم إرسال رابط استعادة كلمة المرور إلى بريدكِ الإلكتروني بنجاح!',
    updatePassSuccess: 'تم تحديث كلمة المرور بنجاح!',
    authErrorDefault: 'حدث خطأ أثناء العملية، تأكدي من البيانات وحاولي مجدداً.',
    syncing: 'جاري المزامنة',
    connected: 'متصل بالسحابة',
    newTask: 'مهمة جديدة',
    logout: 'خروج',
    totalTasks: 'إجمالي المهام',
    inProgressStat: 'قيد التنفيذ',
    completedStat: 'المهام المكتملة',
    completionRate: 'نسبة الإنجاز',
    searchPlaceholder: 'ابحث بالعنوان أو الوصف أو التصنيف أو الرابط...',
    filterAll: 'الكل',
    priorityHigh: 'عالية',
    priorityMedium: 'متوسطة',
    priorityLow: 'منخفضة',
    colTodo: 'قيد الانتظار',
    colInProgress: 'جاري العمل',
    colDone: 'تم الإنجاز',
    loadingTasks: 'جاري تحميل مهامكِ من السحابة...',
    emptyColumn: 'لا توجد مهام في هذا العمود',
    addTaskToCol: 'إضافة مهمة إلى',
    editTaskTitle: 'تعديل المهمة',
    createTaskTitle: 'إضافة مهمة جديدة',
    taskTitleLabel: 'عنوان المهمة *',
    taskTitlePlaceholder: 'مثال: تصميم صفحة الهبوط',
    taskDescLabel: 'الوصف',
    taskDescPlaceholder: 'تفاصيل مختصرة حول المهمة...',
    taskUrlLabel: 'رابط مرجعي (URL)',
    taskUrlPlaceholder: 'https://example.com',
    openUrlLabel: 'فتح الرابط',
    statusLabel: 'الحالة',
    priorityLabel: 'الأولوية',
    tagLabel: 'التصنيف',
    cancelBtn: 'إلغاء',
    saveTaskBtn: 'حفظ المهمة',
    allColumnsTab: 'جميع الأعمدة',
    switchLangLabel: 'EN',
    fetchErrorPrefix: 'تعذّر جلب المهام:',
    updateErrorPrefix: 'تعذّر تعديل المهمة:',
    createErrorPrefix: 'تعذّر إضافة المهمة:',
    deleteErrorPrefix: 'تعذّر حذف المهمة:',
    moveErrorPrefix: 'تعذّر نقل المهمة:',
    toggleThemeAria: 'تبديل الوضع الليلي والنهاري',
    editTaskTitleAttr: 'تعديل المهمة',
    deleteTaskTitleAttr: 'حذف المهمة',
  },
  en: {
    brandSub: 'Secure cloud workspace for your projects',
    loginTitle: 'Sign In',
    signupTitle: 'Create Account',
    forgotTitle: 'Reset Password',
    updatePassTitle: 'Set New Password',
    loginDesc: 'Enter your credentials to access your cloud board',
    signupDesc: 'Create a free account to sync your tasks anywhere',
    forgotDesc: 'We will send a password reset link to your email',
    updatePassDesc: 'Enter a new password for your account',
    emailLabel: 'Email Address',
    passwordLabel: 'Password',
    newPasswordLabel: 'New Password',
    forgotLink: 'Forgot password?',
    showPass: 'Show password',
    hidePass: 'Hide password',
    loginBtn: 'Sign In',
    signupBtn: 'Create Account',
    forgotBtn: 'Send Reset Link',
    updatePassBtn: 'Save New Password',
    noAccount: "Don't have an account?",
    createAccountLink: 'Create one now',
    haveAccount: 'Already have an account?',
    loginLink: 'Sign In',
    signupSuccess: 'Account created! Check your inbox to confirm your email, then sign in.',
    forgotSuccess: 'Password reset link has been sent to your email!',
    updatePassSuccess: 'Password updated successfully!',
    authErrorDefault: 'Something went wrong. Please check your details and try again.',
    syncing: 'Syncing...',
    connected: 'Cloud Synced',
    newTask: 'New Task',
    logout: 'Logout',
    totalTasks: 'Total Tasks',
    inProgressStat: 'In Progress',
    completedStat: 'Completed',
    completionRate: 'Completion Rate',
    searchPlaceholder: 'Search by title, description, tag, or URL...',
    filterAll: 'All',
    priorityHigh: 'High',
    priorityMedium: 'Medium',
    priorityLow: 'Low',
    colTodo: 'To Do',
    colInProgress: 'In Progress',
    colDone: 'Done',
    loadingTasks: 'Loading your tasks from the cloud...',
    emptyColumn: 'No tasks in this column',
    addTaskToCol: 'Add task to',
    editTaskTitle: 'Edit Task',
    createTaskTitle: 'Create New Task',
    taskTitleLabel: 'Task Title *',
    taskTitlePlaceholder: 'e.g., Design responsive landing page',
    taskDescLabel: 'Description',
    taskDescPlaceholder: 'Brief details about this task...',
    taskUrlLabel: 'Reference URL',
    taskUrlPlaceholder: 'https://example.com',
    openUrlLabel: 'Open link',
    statusLabel: 'Status',
    priorityLabel: 'Priority',
    tagLabel: 'Tag',
    cancelBtn: 'Cancel',
    saveTaskBtn: 'Save Task',
    allColumnsTab: 'All Columns',
    switchLangLabel: 'عربي',
    fetchErrorPrefix: 'Failed to load tasks:',
    updateErrorPrefix: 'Failed to update task:',
    createErrorPrefix: 'Failed to create task:',
    deleteErrorPrefix: 'Failed to delete task:',
    moveErrorPrefix: 'Failed to move task:',
    toggleThemeAria: 'Toggle dark and light mode',
    editTaskTitleAttr: 'Edit task',
    deleteTaskTitleAttr: 'Delete task',
  },
};

function normalizeUrl(rawUrl) {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(LANG_KEY) || 'ar';
    } catch {
      return 'ar';
    }
  });

  const isRTL = lang === 'ar';
  const t = TRANSLATIONS[lang] || TRANSLATIONS.ar;

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'forgot' | 'update-password'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authMessage, setAuthMessage] = useState({ type: '', text: '' });

  const [tasks, setTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [boardError, setBoardError] = useState('');

  const [mobileColumnTab, setMobileColumnTab] = useState('all');

  const [darkMode, setDarkMode] = useState(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      return savedTheme ? JSON.parse(savedTheme) : true;
    } catch {
      return true;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    url: '',
    status: 'todo',
    priority: 'medium',
    tag: 'React',
  });

  const columns = useMemo(
    () => [
      {
        id: 'todo',
        title: t.colTodo,
        accent: 'from-amber-500/20 to-amber-500/5 border-amber-500/30',
        badge: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
      },
      {
        id: 'in-progress',
        title: t.colInProgress,
        accent: 'from-sky-500/20 to-sky-500/5 border-sky-500/30',
        badge: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
      },
      {
        id: 'done',
        title: t.colDone,
        accent: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30',
        badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
      },
    ],
    [t]
  );

  const priorityConfig = useMemo(
    () => ({
      high: {
        label: t.priorityHigh,
        classes: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30',
      },
      medium: {
        label: t.priorityMedium,
        classes: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
      },
      low: {
        label: t.priorityLow,
        classes: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
      },
    }),
    [t]
  );

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, [lang, isRTL]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify(darkMode));
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, [darkMode]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      setSession(currentSession);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, currentSession) => {
      setSession(currentSession);
      if (event === 'PASSWORD_RECOVERY') {
        setAuthMode('update-password');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchTasks = useCallback(async () => {
    if (!session?.user) return;
    setTasksLoading(true);
    setBoardError('');

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setBoardError(`${t.fetchErrorPrefix} ${error.message}`);
    } else {
      setTasks(data || []);
    }
    setTasksLoading(false);
  }, [session, t.fetchErrorPrefix]);

  useEffect(() => {
    if (session?.user) {
      fetchTasks();
    } else {
      setTasks([]);
    }
  }, [session, fetchTasks]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthSubmitting(true);
    setAuthMessage({ type: '', text: '' });

    try {
      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
      } else if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        if (!data.session) {
          setAuthMessage({
            type: 'success',
            text: t.signupSuccess,
          });
        }
      } else if (authMode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: window.location.origin,
        });
        if (error) throw error;
        setAuthMessage({
          type: 'success',
          text: t.forgotSuccess,
        });
      } else if (authMode === 'update-password') {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setAuthMessage({
          type: 'success',
          text: t.updatePassSuccess,
        });
        setPassword('');
        setShowPassword(false);
        setAuthMode('login');
      }
    } catch (err) {
      setAuthMessage({
        type: 'error',
        text: err.message || t.authErrorDefault,
      });
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((item) => item.status === 'done').length;
    const active = tasks.filter((item) => item.status === 'in-progress').length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, active, percentage };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        task.title.toLowerCase().includes(q) ||
        (task.description || '').toLowerCase().includes(q) ||
        (task.tag || '').toLowerCase().includes(q) ||
        (task.url || '').toLowerCase().includes(q);
      const matchesPriority =
        priorityFilter === 'all' || task.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  }, [tasks, searchQuery, priorityFilter]);

  const openCreateModal = (defaultStatus = 'todo') => {
    setBoardError('');
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      url: '',
      status: defaultStatus,
      priority: 'medium',
      tag: 'React',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setBoardError('');
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      url: task.url || '',
      status: task.status,
      priority: task.priority,
      tag: task.tag || 'General',
    });
    setIsModalOpen(true);
  };

  const handleSaveTask = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !session?.user) return;
    setSyncing(true);
    setBoardError('');

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      url: normalizeUrl(formData.url),
      status: formData.status,
      priority: formData.priority,
      tag: formData.tag.trim() || 'Task',
    };

    if (editingTask) {
      const { data, error } = await supabase
        .from('tasks')
        .update(payload)
        .eq('id', editingTask.id)
        .select()
        .single();

      if (error) {
        setBoardError(`${t.updateErrorPrefix} ${error.message}`);
      } else if (data) {
        setTasks((prev) => prev.map((item) => (item.id === editingTask.id ? data : item)));
        setIsModalOpen(false);
      }
    } else {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{ ...payload, user_id: session.user.id }])
        .select()
        .single();

      if (error) {
        setBoardError(`${t.createErrorPrefix} ${error.message}`);
      } else if (data) {
        setTasks((prev) => [data, ...prev]);
        setIsModalOpen(false);
      }
    }

    setSyncing(false);
  };

  const handleDeleteTask = async (id) => {
    setSyncing(true);
    setBoardError('');
    const previous = tasks;
    setTasks((prev) => prev.filter((item) => item.id !== id));

    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) {
      setTasks(previous);
      setBoardError(`${t.deleteErrorPrefix} ${error.message}`);
    }
    setSyncing(false);
  };

  const moveTask = async (id, newStatus) => {
    const currentTask = tasks.find((item) => item.id === id);
    if (!currentTask || currentTask.status === newStatus) return;

    setSyncing(true);
    setBoardError('');
    const previous = tasks;
    setTasks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );

    const { error } = await supabase
      .from('tasks')
      .update({ status: newStatus })
      .eq('id', id);

    if (error) {
      setTasks(previous);
      setBoardError(`${t.moveErrorPrefix} ${error.message}`);
    }
    setSyncing(false);
  };

  const PrevArrowIcon = isRTL ? ArrowRight : ArrowLeft;
  const NextArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex items-center justify-center text-indigo-600">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!session || authMode === 'update-password') {
    return (
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 transition-colors"
      >
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 shrink-0 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/25">
                <Layers className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl font-black truncate">
                  Kanban<span className="text-indigo-600 dark:text-indigo-400">Pro</span>
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {t.brandSub}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <Languages className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>{t.switchLangLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label={t.toggleThemeAria}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-8 shadow-xl">
            <h2 className="text-xl font-black mb-1">
              {authMode === 'login' && t.loginTitle}
              {authMode === 'signup' && t.signupTitle}
              {authMode === 'forgot' && t.forgotTitle}
              {authMode === 'update-password' && t.updatePassTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              {authMode === 'login' && t.loginDesc}
              {authMode === 'signup' && t.signupDesc}
              {authMode === 'forgot' && t.forgotDesc}
              {authMode === 'update-password' && t.updatePassDesc}
            </p>

            {authMessage.text && (
              <div
                className={`mb-4 p-3.5 rounded-xl text-xs font-semibold leading-relaxed ${
                  authMessage.type === 'success'
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30'
                    : 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30'
                }`}
              >
                {authMessage.text}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode !== 'update-password' && (
                <div>
                  <label className="block text-xs font-bold mb-1.5">{t.emailLabel}</label>
                  <div className="relative">
                    <Mail
                      className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                        isRTL ? 'right-3.5' : 'left-3.5'
                      }`}
                    />
                    <input
                      type="email"
                      required
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className={`w-full py-3 rounded-xl text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 outline-none text-left ${
                        isRTL ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5'
                      }`}
                    />
                  </div>
                </div>
              )}

              {authMode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold">
                      {authMode === 'update-password' ? t.newPasswordLabel : t.passwordLabel}
                    </label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode('forgot');
                          setAuthMessage({ type: '', text: '' });
                        }}
                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        {t.forgotLink}
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock
                      className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                        isRTL ? 'right-3.5' : 'left-3.5'
                      }`}
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      dir="ltr"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className={`w-full py-3 rounded-xl text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 outline-none text-left ${
                        isRTL ? 'pr-10 pl-11' : 'pl-10 pr-11'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? t.hidePass : t.showPass}
                      title={showPassword ? t.hidePass : t.showPass}
                      className={`absolute top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition ${
                        isRTL ? 'left-2.5' : 'right-2.5'
                      }`}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition"
              >
                {authSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <KeyRound className="w-4 h-4" />
                )}
                <span>
                  {authMode === 'login' && t.loginBtn}
                  {authMode === 'signup' && t.signupBtn}
                  {authMode === 'forgot' && t.forgotBtn}
                  {authMode === 'update-password' && t.updatePassBtn}
                </span>
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-center text-xs">
              {authMode === 'login' ? (
                <p className="text-slate-500 dark:text-slate-400">
                  {t.noAccount}{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthMessage({ type: '', text: '' });
                    }}
                    className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {t.createAccountLink}
                  </button>
                </p>
              ) : (
                <p className="text-slate-500 dark:text-slate-400">
                  {t.haveAccount}{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setAuthMessage({ type: '', text: '' });
                    }}
                    className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {t.loginLink}
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 overflow-x-hidden"
    >
      <header className="sticky top-0 z-20 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/25">
              <Layers className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base sm:text-xl font-black tracking-tight">
                  Kanban<span className="text-indigo-600 dark:text-indigo-400">Pro</span>
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  {syncing ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin" />
                      <span>{t.syncing}</span>
                    </>
                  ) : (
                    <>
                      <CloudCheck className="w-3 h-3" />
                      <span>{t.connected}</span>
                    </>
                  )}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate max-w-[165px] sm:max-w-xs">
                {session.user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <Languages className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>{t.switchLangLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={t.toggleThemeAria}
              className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <button
              type="button"
              onClick={() => openCreateModal('todo')}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/25 transition"
            >
              <Plus className="w-4 h-4" />
              <span>{t.newTask}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title={t.logout}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl text-xs font-bold border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">{t.logout}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {boardError && (
          <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{boardError}</span>
          </div>
        )}

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs font-semibold mb-1.5 sm:mb-2">
              <span>{t.totalTasks}</span>
              <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
            </div>
            <div className="text-xl sm:text-2xl font-black">{stats.total}</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs font-semibold mb-1.5 sm:mb-2">
              <span>{t.inProgressStat}</span>
              <Clock className="w-4 h-4 text-sky-500 shrink-0" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-sky-600 dark:text-sky-400">{stats.active}</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs font-semibold mb-1.5 sm:mb-2">
              <span>{t.completedStat}</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">{stats.completed}</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs font-semibold mb-1.5 sm:mb-2">
              <span>{t.completionRate}</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{stats.percentage}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-2">
              <div
                className="h-full bg-indigo-600 transition-all duration-300 rounded-full"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="relative flex-1">
            <Search
              className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                isRTL ? 'right-3.5' : 'left-3.5'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className={`w-full py-2.5 rounded-xl text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition ${
                isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'
              }`}
            />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 md:pb-0">
            {[
              { id: 'all', label: t.filterAll },
              { id: 'high', label: t.priorityHigh },
              { id: 'medium', label: t.priorityMedium },
              { id: 'low', label: t.priorityLow },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPriorityFilter(item.id)}
                className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  priorityFilter === item.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        <section className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setMobileColumnTab('all')}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              mobileColumnTab === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {t.allColumnsTab} ({filteredTasks.length})
          </button>
          {columns.map((col) => {
            const count = filteredTasks.filter((item) => item.status === col.id).length;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => setMobileColumnTab(col.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  mobileColumnTab === col.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {col.title} ({count})
              </button>
            );
          })}
        </section>

        {tasksLoading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
            <Loader2 className="w-7 h-7 animate-spin text-indigo-600" />
            <span className="text-sm font-semibold">{t.loadingTasks}</span>
          </div>
        ) : (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-start">
            {columns.map((col, colIndex) => {
              const hiddenOnMobile = mobileColumnTab !== 'all' && mobileColumnTab !== col.id;
              const columnTasks = filteredTasks.filter((item) => item.status === col.id);
              const isDragTarget = dragOverColumn === col.id;
              const prevCol = colIndex > 0 ? columns[colIndex - 1] : null;
              const nextCol = colIndex < columns.length - 1 ? columns[colIndex + 1] : null;

              return (
                <div
                  key={col.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragOverColumn !== col.id) setDragOverColumn(col.id);
                  }}
                  onDragLeave={() => {
                    if (dragOverColumn === col.id) setDragOverColumn(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverColumn(null);
                    if (draggedTaskId) {
                      moveTask(draggedTaskId, col.id);
                      setDraggedTaskId(null);
                    }
                  }}
                  className={`${
                    hiddenOnMobile ? 'hidden lg:block' : 'block'
                  } rounded-2xl border bg-gradient-to-b ${col.accent} dark:bg-slate-900/70 p-3.5 sm:p-4 transition-all ${
                    isDragTarget ? 'ring-2 ring-indigo-500 scale-[1.01]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                    <div className="flex items-center gap-2">
                      <h2 className="font-extrabold text-sm sm:text-base">{col.title}</h2>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${col.badge}`}>
                        {columnTasks.length}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openCreateModal(col.id)}
                      title={`${t.addTaskToCol} ${col.title}`}
                      className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3 min-h-[150px] sm:min-h-[180px]">
                    {columnTasks.length === 0 ? (
                      <div className="h-32 sm:h-36 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">
                        {t.emptyColumn}
                      </div>
                    ) : (
                      columnTasks.map((task) => {
                        const priority = priorityConfig[task.priority] || priorityConfig.medium;

                        return (
                          <article
                            key={task.id}
                            draggable
                            onDragStart={() => setDraggedTaskId(task.id)}
                            onDragEnd={() => {
                              setDraggedTaskId(null);
                              setDragOverColumn(null);
                            }}
                            className={`group rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-4 shadow-sm hover:shadow-md transition cursor-grab active:cursor-grabbing ${
                              draggedTaskId === task.id ? 'opacity-50' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <GripVertical className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block" />
                                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${priority.classes}`}>
                                  {priority.label}
                                </span>
                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                  {task.tag}
                                </span>
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                {task.url && (
                                  <a
                                    href={normalizeUrl(task.url)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={`${t.openUrlLabel}: ${task.url}`}
                                    aria-label={t.openUrlLabel}
                                    className="p-1.5 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                )}
                                <button
                                  type="button"
                                  onClick={() => openEditModal(task)}
                                  title={t.editTaskTitleAttr}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteTask(task.id)}
                                  title={t.deleteTaskTitleAttr}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <h3 className="font-bold text-sm sm:text-base mb-1 leading-snug break-words">
                              {task.title}
                            </h3>
                            {task.description && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3 break-words">
                                {task.description}
                              </p>
                            )}

                            {task.url && (
                              <a
                                href={normalizeUrl(task.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                dir="ltr"
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline mb-3 max-w-full truncate"
                              >
                                <Link2 className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">{task.url}</span>
                              </a>
                            )}

                            <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs">
                              {prevCol ? (
                                <button
                                  type="button"
                                  onClick={() => moveTask(task.id, prevCol.id)}
                                  className="inline-flex items-center gap-1 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition"
                                >
                                  <PrevArrowIcon className="w-3.5 h-3.5 shrink-0" />
                                  <span>{prevCol.title}</span>
                                </button>
                              ) : (
                                <span />
                              )}

                              {nextCol ? (
                                <button
                                  type="button"
                                  onClick={() => moveTask(task.id, nextCol.id)}
                                  className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-bold transition"
                                >
                                  <span>{nextCol.title}</span>
                                  <NextArrowIcon className="w-3.5 h-3.5 shrink-0" />
                                </button>
                              ) : (
                                <span />
                              )}
                            </div>
                          </article>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </main>

      {isModalOpen && (
        <div
          dir={isRTL ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold">
                {editingTask ? t.editTaskTitle : t.createTaskTitle}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTask} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1.5">{t.taskTitleLabel}</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder={t.taskTitlePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">{t.taskDescLabel}</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder={t.taskDescPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">{t.taskUrlLabel}</label>
                <div className="relative">
                  <Link2
                    className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                      isRTL ? 'right-3.5' : 'left-3.5'
                    }`}
                  />
                  <input
                    type="text"
                    dir="ltr"
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    placeholder={t.taskUrlPlaceholder}
                    className={`w-full py-2.5 rounded-xl text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 outline-none text-left ${
                      isRTL ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1.5">{t.statusLabel}</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 outline-none"
                  >
                    <option value="todo">{t.colTodo}</option>
                    <option value="in-progress">{t.colInProgress}</option>
                    <option value="done">{t.colDone}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1.5">{t.priorityLabel}</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 outline-none"
                  >
                    <option value="high">{t.priorityHigh}</option>
                    <option value="medium">{t.priorityMedium}</option>
                    <option value="low">{t.priorityLow}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1.5">{t.tagLabel}</label>
                  <input
                    type="text"
                    value={formData.tag}
                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                    placeholder="React"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/25 transition"
                >
                  {t.saveTaskBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}