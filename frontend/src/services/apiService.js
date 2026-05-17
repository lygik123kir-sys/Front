const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

class ApiService {
  constructor() {
    this.accessToken = localStorage.getItem('accessToken');
    this.refreshToken = localStorage.getItem('refreshToken');
    this.initMockData();
  }

  // Инициализация мок-данных
  initMockData() {
    if (!localStorage.getItem('employees')) {
      localStorage.setItem('employees', JSON.stringify([
        { id: 1, name: 'Александр Петров', role: 'devops', startDate: '2026-04-01', progress: 45, status: 'active', mood: 'good', email: 'a.petrov@naumen.ru' },
        { id: 2, name: 'Елена Смирнова', role: 'backend', startDate: '2026-04-10', progress: 25, status: 'active', mood: 'okay', email: 'e.smirnova@naumen.ru' },
        { id: 3, name: 'Дмитрий Иванов', role: 'frontend', startDate: '2026-03-15', progress: 85, status: 'completed', mood: 'excellent', email: 'd.ivanov@naumen.ru' }
      ]));
    }

    if (!localStorage.getItem('notifications')) {
      localStorage.setItem('notifications', JSON.stringify([
        { id: 1, type: 'task', message: 'Новая задача: Создать первый PR', read: false, createdAt: new Date().toISOString() },
        { id: 2, type: 'achievement', message: 'Получено достижение "Первый шаг"', read: false, createdAt: new Date().toISOString() }
      ]));
    }

    if (!localStorage.getItem('hrTemplates')) {
      localStorage.setItem('hrTemplates', JSON.stringify([
        { id: 1, name: 'DevOps Engineer', role: 'devops', stages: [{ name: 'Погружение', duration: 7, tasks: ['Оформить документы', 'Получить доступы'] }], isActive: true, createdAt: '2026-01-01' },
        { id: 2, name: 'Backend Developer', role: 'backend', stages: [{ name: 'Погружение', duration: 7, tasks: ['Настройка IDE', 'Обзор кода'] }], isActive: true, createdAt: '2026-01-01' }
      ]));
    }

    if (!localStorage.getItem('feedbackHistory')) {
      localStorage.setItem('feedbackHistory', JSON.stringify([]));
    }

    if (!localStorage.getItem('riskAlerts')) {
      localStorage.setItem('riskAlerts', JSON.stringify([]));
    }
  }

  // ========== АУТЕНТИФИКАЦИЯ ==========

  async login(email, password) {
    await delay(500);

    const users = {
      'demo@naumen.ru': { role: 'NEWBIE', firstName: 'Александр', lastName: 'Петров', position: 'DevOps Engineer', department: 'IT-департамент' },
      'hr@naumen.ru': { role: 'HR_MANAGER', firstName: 'Мария', lastName: 'Соколова', position: 'HR Manager', department: 'HR Департамент' },
      'mentor@naumen.ru': { role: 'MENTOR', firstName: 'Иван', lastName: 'Петров', position: 'Senior DevOps', department: 'IT-департамент' }
    };

    const userData = users[email];
    if (userData && password === 'demo123') {
      const user = {
        id: 'user_' + Date.now(),
        email,
        ...userData,
        avatar: null,
        createdAt: new Date().toISOString()
      };
      this.setTokens('mock_token_' + Date.now(), 'mock_refresh_' + Date.now());
      localStorage.setItem('user', JSON.stringify(user));
      return { user, tokens: { accessToken: this.accessToken, refreshToken: this.refreshToken } };
    }
    throw new Error('Неверный email или пароль');
  }

  async loginWithSSO(provider) {
    await delay(500);
    window.location.href = `/auth/${provider}`;
  }

  async acceptInvite(token, userData) {
    await delay(500);
    const user = {
      id: 'user_' + Date.now(),
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      phone: userData.phone,
      role: 'NEWBIE',
      position: userData.position || 'Сотрудник',
      createdAt: new Date().toISOString()
    };
    this.setTokens('mock_token_' + Date.now(), 'mock_refresh_' + Date.now());
    localStorage.setItem('user', JSON.stringify(user));
    return { user };
  }

  setTokens(accessToken, refreshToken) {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  logout() {
    this.accessToken = null;
    this.refreshToken = null;
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    localStorage.removeItem('onboardingCompleted');
  }

  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // ========== ОНБОРДИНГ ==========

  async completeOnboarding(formData) {
    await delay(800);
    const initialProgress = {
      overall: 0,
      weekly: 0,
      tasksCompleted: 0,
      tasksTotal: 35,
      xpEarned: 0,
      xpNextLevel: 1500,
      level: 1,
      streak: 0,
      achievements: 0
    };
    localStorage.setItem('onboardingProgress', JSON.stringify(initialProgress));
    localStorage.setItem('userOnboardingData', JSON.stringify(formData));
    localStorage.setItem('onboardingCompleted', 'true');
    return { success: true, progress: initialProgress };
  }

  async getDashboardStats() {
    await delay(300);
    const saved = localStorage.getItem('onboardingProgress');
    return saved ? JSON.parse(saved) : {
      overall: 34,
      weekly: 65,
      tasksCompleted: 12,
      tasksTotal: 35,
      xpEarned: 1240,
      xpNextLevel: 1500,
      level: 4,
      streak: 7,
      achievements: 8
    };
  }

  async updateUserProfile(profileData) {
    await delay(500);
    const user = this.getCurrentUser();
    const updatedUser = { ...user, ...profileData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return updatedUser;
  }

  // ========== ROADMAP ==========

  async getRoadmap() {
    await delay(500);
    return [
      { id: 1, name: 'Погружение', description: 'Знакомство с компанией', tasks: 5, completedTasks: 5, completed: true, icon: '👋', dueDate: '2026-04-07' },
      { id: 2, name: 'Основы', description: 'Базовые процессы и инструменты', tasks: 8, completedTasks: 8, completed: true, icon: '📚', dueDate: '2026-04-14' },
      { id: 3, name: 'Первые задачи', description: 'Работа с реальными проектами', tasks: 12, completedTasks: 9, completed: false, icon: '⚙️', dueDate: '2026-04-28' },
      { id: 4, name: 'Самостоятельность', description: 'Полная автономность', tasks: 10, completedTasks: 2, completed: false, icon: '🚀', dueDate: '2026-05-12' }
    ];
  }

  async getTasks() {
    await delay(300);
    return [
      { id: 7, title: 'Создать первый PR', description: 'Создайте pull request', dueDate: '2026-04-22', priority: 'high', xp: 150, status: 'in_progress' },
      { id: 8, title: 'Написать тесты', description: 'Добавьте unit-тесты', dueDate: '2026-04-24', priority: 'medium', xp: 125, status: 'todo' },
      { id: 9, title: 'Встреча с наставником', description: 'Провести 1:1 встречу', dueDate: '2026-04-21', priority: 'high', xp: 50, status: 'todo' }
    ];
  }

  async completeTask(taskId) {
    await delay(500);
    const progress = JSON.parse(localStorage.getItem('onboardingProgress')) || {};
    const updatedProgress = {
      ...progress,
      tasksCompleted: (progress.tasksCompleted || 0) + 1,
      xpEarned: (progress.xpEarned || 0) + 100
    };
    localStorage.setItem('onboardingProgress', JSON.stringify(updatedProgress));
    return { success: true, xpEarned: 100, progress: updatedProgress };
  }

  // ========== FEEDBACK И АНАЛИЗ НАСТРОЕНИЯ ==========

  analyzeSentiment(text) {
    if (!text) return { score: 0, label: 'neutral', confidence: 0.5 };

    const positiveWords = ['хорошо', 'отлично', 'супер', 'классно', 'нравится', 'спасибо', 'помогли', 'понятно', 'замечательно', 'прекрасно'];
    const negativeWords = ['плохо', 'ужасно', 'непонятно', 'трудно', 'сложно', 'не нравится', 'проблемы', 'стресс', 'тяжело', 'бесит'];

    const lowerText = text.toLowerCase();
    let positiveCount = positiveWords.filter(w => lowerText.includes(w)).length;
    let negativeCount = negativeWords.filter(w => lowerText.includes(w)).length;

    if (positiveCount > negativeCount) {
      return { score: positiveCount / (positiveCount + negativeCount || 1), label: 'positive', confidence: 0.7 };
    }
    if (negativeCount > positiveCount) {
      return { score: -negativeCount / (positiveCount + negativeCount || 1), label: 'negative', confidence: 0.7 };
    }
    return { score: 0, label: 'neutral', confidence: 0.5 };
  }

  async submitFeedback(feedback) {
    await delay(500);

    const sentiment = this.analyzeSentiment(feedback.comment);
    const feedbackWithSentiment = { ...feedback, sentiment, id: Date.now(), createdAt: new Date().toISOString() };

    const history = JSON.parse(localStorage.getItem('feedbackHistory')) || [];
    localStorage.setItem('feedbackHistory', JSON.stringify([feedbackWithSentiment, ...history].slice(0, 20)));

    // Анализ рисков
    const riskAlerts = [];
    if (feedback.mood === 'bad' || sentiment.label === 'negative') {
      riskAlerts.push({ type: 'stress', message: 'Выявлен риск стресса у сотрудника', severity: 'high', date: new Date().toISOString() });
    }
    if (feedback.taskClarity <= 2) {
      riskAlerts.push({ type: 'confusion', message: 'Непонятны задачи сотруднику', severity: 'medium', date: new Date().toISOString() });
    }
    if (feedback.resources <= 2) {
      riskAlerts.push({ type: 'resources', message: 'Не хватает доступов и ресурсов', severity: 'high', date: new Date().toISOString() });
    }

    const existingAlerts = JSON.parse(localStorage.getItem('riskAlerts')) || [];
    localStorage.setItem('riskAlerts', JSON.stringify([...riskAlerts, ...existingAlerts].slice(0, 20)));

    // Начисление XP
    const progress = JSON.parse(localStorage.getItem('onboardingProgress')) || {};
    const updatedProgress = {
      ...progress,
      xpEarned: (progress.xpEarned || 0) + 50,
      streak: (progress.streak || 0) + 1
    };
    localStorage.setItem('onboardingProgress', JSON.stringify(updatedProgress));

    return { success: true, xpBonus: 50, sentiment, riskAlerts, progress: updatedProgress };
  }

  async getFeedbackHistory() {
    await delay(300);
    return JSON.parse(localStorage.getItem('feedbackHistory')) || [];
  }

  async getRiskAlerts() {
    await delay(300);
    return JSON.parse(localStorage.getItem('riskAlerts')) || [];
  }

  // ========== ДОСТИЖЕНИЯ ==========

  async getAchievements() {
    await delay(300);
    return [
      { id: 1, name: 'Первый шаг', description: 'Завершена первая задача', icon: '🌱', earned: true, date: '2026-04-15', xp: 50 },
      { id: 2, name: 'Социальный бабочка', description: 'Познакомился с 10 коллегами', icon: '🦋', earned: true, date: '2026-04-18', xp: 100 },
      { id: 3, name: 'Стрелок', description: '7-дневный стрик', icon: '🔥', earned: true, date: '2026-04-20', xp: 150 },
      { id: 4, name: 'Помощник', description: 'Помог другому новичку', icon: '🤝', earned: false, progress: '2/5', xp: 200 },
      { id: 5, name: 'Эксперт', description: 'Завершён этап погружения', icon: '🎓', earned: false, progress: '4/6', xp: 300 }
    ];
  }

  // ========== СПРАВОЧНИК ==========

  async getEmployees() {
    await delay(400);
    return JSON.parse(localStorage.getItem('employees')) || [];
  }

  // ========== AI АССИСТЕНТ ==========

  async sendMessageToAssistant(message) {
    await delay(800);

    const responses = {
      'привет': 'Привет! Я AI-ассистент Naumen.Onboard. Чем могу помочь?',
      'задача': 'Ваши текущие задачи: создать PR, написать тесты, встретиться с наставником.',
      'помощь': 'Я могу помочь с вопросами по адаптации, задачами, документацией.',
      'отпуск': 'Чтобы оформить отпуск, обратитесь к HR или заполните заявку в системе. 📝',
      'пропуск': 'Заказать пропуск можно в разделе "Заявки" или у администратора на проходной. 🪪',
      'регламент': 'Документация доступна в корпоративной вики: docs.naumen.ru 📚',
      'больничный': 'При заболевании сообщите руководителю и оформите электронный больничный. 💊',
      'зарплата': 'Зарплата выплачивается 2 раза в месяц: аванс 25 числа, основная часть 10 числа. 💰',
      'наставник': 'Ваш наставник — Иван Петров. Напишите ему в чат или позвоните по внутреннему телефону 1234. ⭐',
      'доступы': 'Для получения доступов оставьте заявку в Jira (проект IT). Обычно занимает 1-2 дня. 🔑'
    };

    const lowerMessage = message.toLowerCase();
    let reply = responses['привет'];
    for (const [key, value] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        reply = value;
        break;
      }
    }

    return { id: Date.now(), role: 'assistant', content: reply, timestamp: new Date().toISOString() };
  }

  // ========== УВЕДОМЛЕНИЯ ==========

  async getNotifications() {
    await delay(300);
    return JSON.parse(localStorage.getItem('notifications')) || [];
  }

  async markNotificationRead(id) {
    await delay(200);
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    localStorage.setItem('notifications', JSON.stringify(updated));
    return { success: true };
  }

  async addNotification(type, message) {
    const newNotification = {
      id: Date.now(),
      type,
      message,
      read: false,
      createdAt: new Date().toISOString()
    };
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    localStorage.setItem('notifications', JSON.stringify([newNotification, ...notifications].slice(0, 50)));
    return newNotification;
  }

  // ========== ИНТЕГРАЦИИ (мок-данные) ==========

  async getSlackMessages() {
    await delay(400);
    return [
      { id: 1, channel: '#general', user: 'annak', text: 'Добро пожаловать в команду!', time: '10:30' },
      { id: 2, channel: '#devops', user: 'ivanp', text: 'Жду PR на ревью', time: '11:00' }
    ];
  }

  async getJiraTasks() {
    await delay(400);
    return [
      { id: 'TASK-1', key: 'ONBOARD-1', summary: 'Настроить окружение', status: 'In Progress', priority: 'High' },
      { id: 'TASK-2', key: 'ONBOARD-2', summary: 'Изучить документацию', status: 'Todo', priority: 'Medium' }
    ];
  }

  async syncWithHRSystem() {
    await delay(800);
    const employees = JSON.parse(localStorage.getItem('employees')) || [];
    return { synced: employees.length, timestamp: new Date().toISOString() };
  }

  // ========== HR ==========

  async getHRTemplates() {
    await delay(300);
    return JSON.parse(localStorage.getItem('hrTemplates')) || [];
  }

  async saveHRTemplate(template) {
    await delay(500);
    const templates = JSON.parse(localStorage.getItem('hrTemplates')) || [];
    const updated = templates.map(t => t.id === template.id ? template : t);
    localStorage.setItem('hrTemplates', JSON.stringify(updated));
    return { success: true };
  }

  async createHRTemplate(template) {
    await delay(500);
    const templates = JSON.parse(localStorage.getItem('hrTemplates')) || [];
    const newTemplate = { ...template, id: Date.now(), createdAt: new Date().toISOString().split('T')[0] };
    localStorage.setItem('hrTemplates', JSON.stringify([...templates, newTemplate]));
    return { success: true, template: newTemplate };
  }

  async deleteHRTemplate(id) {
    await delay(500);
    const templates = JSON.parse(localStorage.getItem('hrTemplates')) || [];
    const updated = templates.filter(t => t.id !== id);
    localStorage.setItem('hrTemplates', JSON.stringify(updated));
    return { success: true };
  }

  async search(query) {
    await delay(300);
    const employees = await this.getEmployees();
    const tasks = await this.getTasks();

    const results = [];
    employees.forEach(emp => {
      if (emp.name.toLowerCase().includes(query.toLowerCase())) {
        results.push({ id: emp.id, title: emp.name, type: 'employee', subtitle: emp.role });
      }
    });
    tasks.forEach(task => {
      if (task.title.toLowerCase().includes(query.toLowerCase())) {
        results.push({ id: task.id, title: task.title, type: 'task', subtitle: `+${task.xp} XP` });
      }
    });
    return results.slice(0, 5);
  }
}

const apiService = new ApiService();
export default apiService;