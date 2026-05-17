import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { motion } from 'framer-motion';
import {
  Plus, Edit2, Trash2, X, Save, Calendar, Clock,
  Users, Target, FileText, CheckCircle, Circle,
  AlertCircle, Star, BookOpen, Briefcase, Coffee
} from 'lucide-react';
import ProgressSyncService from '../../services/progressSync';

const TasksForMentees = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [tasks, setTasks] = useState([]);
  const [mentees, setMentees] = useState([]);
  const [selectedMentee, setSelectedMentee] = useState('all');
  const [isAdding, setIsAdding] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    type: 'learning',
    assignedToId: '',
    assignedTo: '',
    dueDate: '',
    points: 50,
    attachments: []
  });

  useEffect(() => {
    loadTasks();
    loadMentees();
  }, []);

  const loadTasks = () => {
    const saved = localStorage.getItem('mentorTasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      const defaultTasks = [
        { id: 1, title: 'Изучить архитектуру проекта', description: 'Просмотреть документацию по архитектуре', type: 'learning', assignedToId: 1, assignedTo: 'Александр П.', dueDate: '2026-05-25', points: 100, status: 'pending', createdAt: '2026-05-16' },
        { id: 2, title: 'Написать тест-кейсы', description: 'Создать тесты для модуля авторизации', type: 'work', assignedToId: 2, assignedTo: 'Елена С.', dueDate: '2026-05-28', points: 150, status: 'pending', createdAt: '2026-05-16' }
      ];
      setTasks(defaultTasks);
      localStorage.setItem('mentorTasks', JSON.stringify(defaultTasks));
    }
  };

  const loadMentees = () => {
    const menteesData = ProgressSyncService.getAllEmployeesWithProgress();
    setMentees(menteesData);
  };

  const addTask = () => {
    if (!newTask.title || !newTask.description || !newTask.assignedToId) {
      addNotification('error', 'Заполните обязательные поля');
      return;
    }
    const task = {
      id: Date.now(),
      ...newTask,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    const updated = [...tasks, task];
    setTasks(updated);
    localStorage.setItem('mentorTasks', JSON.stringify(updated));
    setIsAdding(false);
    setNewTask({
      title: '',
      description: '',
      type: 'learning',
      assignedToId: '',
      assignedTo: '',
      dueDate: '',
      points: 50,
      attachments: []
    });
    addNotification('success', 'Задание создано!');
  };

  const deleteTask = (id) => {
    if (window.confirm('Удалить задание?')) {
      const updated = tasks.filter(t => t.id !== id);
      setTasks(updated);
      localStorage.setItem('mentorTasks', JSON.stringify(updated));
      addNotification('success', 'Задание удалено');
    }
  };

  const markAsCompleted = (id) => {
    const task = tasks.find(t => t.id === id);
    const updated = tasks.map(t =>
      t.id === id ? { ...t, status: 'completed', completedAt: new Date().toISOString() } : t
    );
    setTasks(updated);
    localStorage.setItem('mentorTasks', JSON.stringify(updated));

    // Синхронизация прогресса подопечного
    if (task && task.assignedToId) {
      const newProgress = ProgressSyncService.syncMentorTasksProgress(task.assignedToId);
      addNotification('success', `✅ Задание выполнено! Прогресс ${task.assignedTo} обновлён до ${newProgress}%`);
    } else {
      addNotification('success', '✅ Задание отмечено как выполненное!');
    }
  };

  const filteredTasks = selectedMentee === 'all'
    ? tasks
    : tasks.filter(t => t.assignedToId === parseInt(selectedMentee));

  const taskTypes = {
    learning: { label: '📚 Обучающее', color: '#818CF8' },
    work: { label: '💼 Рабочее', color: '#22C55E' },
    free: { label: '🎯 Свободное', color: '#F59E0B' }
  };

  const styles = {
    container: { maxWidth: '1000px', margin: '0 auto' },
    header: { marginBottom: '24px' },
    title: { fontSize: '28px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' },
    subtitle: { fontSize: '14px', color: 'var(--text-muted)' },
    controls: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' },
    filterSelect: { padding: '10px 16px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '12px', color: 'var(--text-primary)' },
    addBtn: { display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: '#FF6611', border: 'none', borderRadius: '12px', color: 'white', cursor: 'pointer' },
    taskCard: { backgroundColor: 'var(--bg-secondary)', borderRadius: '20px', padding: '20px', marginBottom: '16px', border: '1px solid var(--border-light)', transition: 'all 0.2s' },
    taskHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' },
    taskTitle: { fontSize: '18px', fontWeight: '600', color: 'var(--text-primary)' },
    taskType: { padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' },
    taskDescription: { fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' },
    taskMeta: { display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--text-muted)', flexWrap: 'wrap', marginBottom: '16px' },
    taskActions: { display: 'flex', gap: '12px', justifyContent: 'flex-end', borderTop: '1px solid var(--border-light)', paddingTop: '16px', marginTop: '8px' },
    completeBtn: { padding: '8px 16px', backgroundColor: '#22C55E', border: 'none', borderRadius: '10px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' },
    deleteBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', padding: '8px' },
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    modalContent: { backgroundColor: 'var(--bg-secondary)', borderRadius: '24px', padding: '24px', maxWidth: '550px', width: '90%', maxHeight: '85vh', overflow: 'auto' },
    modalTitle: { fontSize: '20px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '20px' },
    input: { width: '100%', padding: '12px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)', borderRadius: '12px', color: 'var(--text-primary)', marginBottom: '12px', outline: 'none' },
    textarea: { width: '100%', padding: '12px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)', borderRadius: '12px', color: 'var(--text-primary)', marginBottom: '12px', resize: 'vertical', outline: 'none' },
    select: { width: '100%', padding: '12px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)', borderRadius: '12px', color: 'var(--text-primary)', marginBottom: '12px' },
    modalButtons: { display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' },
    saveBtn: { padding: '12px 24px', backgroundColor: '#22C55E', border: 'none', borderRadius: '12px', color: 'white', cursor: 'pointer' },
    cancelBtn: { padding: '12px 24px', backgroundColor: 'transparent', border: '1px solid var(--border-light)', borderRadius: '12px', color: 'var(--text-muted)', cursor: 'pointer' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}><Target size={28} color="#FF6611" /> Задания для новичков</h1>
        <p style={styles.subtitle}>Создавайте обучающие и рабочие задания для своих подопечных</p>
      </div>

      <div style={styles.controls}>
        <select
          value={selectedMentee}
          onChange={(e) => setSelectedMentee(e.target.value)}
          style={styles.filterSelect}
        >
          <option value="all">Все подопечные</option>
          {mentees.map(m => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
        <button onClick={() => setIsAdding(true)} style={styles.addBtn}>
          <Plus size={16} /> Создать задание
        </button>
      </div>

      {filteredTasks.map(task => (
        <motion.div key={task.id} style={styles.taskCard} whileHover={{ y: -2 }}>
          <div style={styles.taskHeader}>
            <span style={styles.taskTitle}>{task.title}</span>
            <span style={{ ...styles.taskType, backgroundColor: `${taskTypes[task.type].color}20`, color: taskTypes[task.type].color }}>
              {taskTypes[task.type].label}
            </span>
          </div>
          <div style={styles.taskDescription}>{task.description}</div>
          <div style={styles.taskMeta}>
            <span>👤 {task.assignedTo}</span>
            <span>📅 Срок: {task.dueDate}</span>
            <span>⭐ {task.points} баллов</span>
            <span>{task.status === 'completed' ? '✅ Выполнено' : '⏳ Ожидает'}</span>
          </div>
          <div style={styles.taskActions}>
            {task.status !== 'completed' && (
              <button onClick={() => markAsCompleted(task.id)} style={styles.completeBtn}>
                <CheckCircle size={14} /> Отметить выполненным
              </button>
            )}
            <button onClick={() => deleteTask(task.id)} style={styles.deleteBtn}>
              <Trash2 size={16} />
            </button>
          </div>
        </motion.div>
      ))}

      {filteredTasks.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
          Нет заданий. Создайте первое задание для подопечных!
        </div>
      )}

      {isAdding && (
        <div style={styles.modalOverlay} onClick={() => setIsAdding(false)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h2 style={styles.modalTitle}>Создать задание</h2>
            <input
              placeholder="Название задания"
              value={newTask.title}
              onChange={e => setNewTask({...newTask, title: e.target.value})}
              style={styles.input}
            />
            <textarea
              rows={3}
              placeholder="Описание задания"
              value={newTask.description}
              onChange={e => setNewTask({...newTask, description: e.target.value})}
              style={styles.textarea}
            />
            <select
              value={newTask.type}
              onChange={e => setNewTask({...newTask, type: e.target.value})}
              style={styles.select}
            >
              <option value="learning">📚 Обучающее</option>
              <option value="work">💼 Рабочее</option>
              <option value="free">🎯 Свободное</option>
            </select>
            <select
              value={newTask.assignedToId || ''}
              onChange={e => {
                const mentee = mentees.find(m => m.id === parseInt(e.target.value));
                setNewTask({...newTask, assignedToId: parseInt(e.target.value), assignedTo: mentee?.name || ''});
              }}
              style={styles.select}
            >
              <option value="">Кому назначить</option>
              {mentees.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
            <input
              type="date"
              placeholder="Срок выполнения"
              value={newTask.dueDate}
              onChange={e => setNewTask({...newTask, dueDate: e.target.value})}
              style={styles.input}
            />
            <input
              type="number"
              placeholder="Количество баллов"
              value={newTask.points}
              onChange={e => setNewTask({...newTask, points: parseInt(e.target.value)})}
              style={styles.input}
            />
            <div style={styles.modalButtons}>
              <button onClick={addTask} style={styles.saveBtn}>Создать</button>
              <button onClick={() => setIsAdding(false)} style={styles.cancelBtn}>Отмена</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksForMentees;