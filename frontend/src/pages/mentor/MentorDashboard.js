import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, CheckCircle, Clock, AlertCircle, MessageCircle, Calendar, TrendingUp, Star, ChevronRight } from 'lucide-react';

const MentorDashboard = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mentees, setMentees] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, atRisk: 0, avgProgress: 0 });
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadMentees();
    loadTasks();
  }, []);

  const loadMentees = () => {
    const menteesData = [
      { id: 1, name: 'Александр Петров', role: 'DevOps', startDate: '2026-04-01', progress: 45, status: 'active', mood: 'good', lastFeedback: '2026-04-20', nextMeeting: '2026-04-25', email: 'a.petrov@naumen.ru', phone: '+7 (495) 123-45-67', tasks: ['Настроить CI/CD', 'Документация'] },
      { id: 2, name: 'Елена Смирнова', role: 'Backend', startDate: '2026-04-10', progress: 25, status: 'active', mood: 'okay', lastFeedback: '2026-04-19', nextMeeting: '2026-04-24', email: 'e.smirnova@naumen.ru', phone: '+7 (495) 123-45-68', tasks: ['Изучить API', 'Написать тесты'] }
    ];
    setMentees(menteesData);

    setStats({
      total: menteesData.length,
      completed: menteesData.filter(m => m.status === 'completed').length,
      atRisk: menteesData.filter(m => m.progress < 30).length,
      avgProgress: Math.round(menteesData.reduce((acc, m) => acc + m.progress, 0) / menteesData.length)
    });
  };

  const loadTasks = () => {
    const saved = localStorage.getItem('mentorTasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      setTasks([]);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#22C55E';
      case 'completed': return '#6366F1';
      case 'risk': return '#EF4444';
      default: return '#F59E0B';
    }
  };

  const getMoodIcon = (mood) => {
    switch(mood) {
      case 'excellent': return '🤩';
      case 'good': return '😊';
      case 'okay': return '😐';
      case 'bad': return '😫';
      default: return '😐';
    }
  };

  const handleViewDetails = (mentee) => {
    // Открываем модальное окно с деталями или переходим на страницу
    // Для демо показываем alert с информацией
    alert(`Подробнее о ${mentee.name}:\n\nПрогресс: ${mentee.progress}%\nДолжность: ${mentee.role}\nEmail: ${mentee.email}\nТелефон: ${mentee.phone}\nЗадачи: ${mentee.tasks.join(', ')}\nСледующая встреча: ${mentee.nextMeeting}`);
  };

  const handleSendMessage = (mentee) => {
    alert(`Чат с ${mentee.name} откроется здесь. В реальном приложении будет переход в мессенджер.`);
  };

  const styles = {
    container: { maxWidth: '1200px', margin: '0 auto' },
    header: { marginBottom: '24px' },
    title: { fontSize: '28px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' },
    subtitle: { fontSize: '14px', color: 'var(--text-muted)' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' },
    statCard: { backgroundColor: 'var(--bg-secondary)', borderRadius: '20px', padding: '20px', border: `1px solid var(--border-light)` },
    statValue: { fontSize: '32px', fontWeight: '700', color: '#FF6611', marginBottom: '4px' },
    statLabel: { fontSize: '13px', color: 'var(--text-muted)' },
    menteeCard: { backgroundColor: 'var(--bg-secondary)', borderRadius: '20px', padding: '20px', marginBottom: '16px', border: `1px solid var(--border-light)`, transition: 'all 0.2s' },
    menteeHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' },
    menteeName: { fontSize: '18px', fontWeight: '600', color: 'var(--text-primary)' },
    menteeRole: { fontSize: '13px', color: '#FF6611' },
    progressSection: { marginBottom: '16px' },
    progressLabel: { display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' },
    progressBar: { height: '6px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden' },
    progressFill: { height: '100%', width: '45%', background: 'linear-gradient(90deg, #FF6611, #E55A0E)', borderRadius: '3px', transition: 'width 0.5s' },
    menteeFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: `1px solid var(--border-light)`, flexWrap: 'wrap', gap: '12px' },
    actionBtn: { display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', backgroundColor: '#FF6611', border: 'none', borderRadius: '12px', color: 'white', fontSize: '13px', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s' },
    messageBtn: { display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', backgroundColor: 'transparent', border: `1px solid var(--border-light)`, borderRadius: '12px', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s' },
    detailsBtn: { display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', backgroundColor: 'transparent', border: `1px solid var(--border-light)`, borderRadius: '12px', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>
          <Star size={28} color="#FF6611" />
          Панель наставника
        </h1>
        <p style={styles.subtitle}>Управление подопечными и отслеживание прогресса</p>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{stats.total}</div>
          <div style={styles.statLabel}>Подопечных</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{stats.completed}</div>
          <div style={styles.statLabel}>Завершили ИС</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{stats.atRisk}</div>
          <div style={styles.statLabel}>Требуют внимания</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{stats.avgProgress}%</div>
          <div style={styles.statLabel}>Средний прогресс</div>
        </div>
      </div>

      <div>
        {mentees.map(mentee => (
          <motion.div key={mentee.id} style={styles.menteeCard} whileHover={{ y: -2 }}>
            <div style={styles.menteeHeader}>
              <div>
                <div style={styles.menteeName}>{mentee.name}</div>
                <div style={styles.menteeRole}>{mentee.role} • Начало: {mentee.startDate}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>{getMoodIcon(mentee.mood)}</span>
                <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', backgroundColor: `${getStatusColor(mentee.status)}20`, color: getStatusColor(mentee.status) }}>
                  {mentee.status === 'active' ? 'Активен' : 'Завершил'}
                </span>
              </div>
            </div>

            <div style={styles.progressSection}>
              <div style={styles.progressLabel}>
                <span>Прогресс адаптации</span>
                <span>{mentee.progress}%</span>
              </div>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${mentee.progress}%` }} />
              </div>
            </div>

            <div style={styles.menteeFooter}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> Последний фидбек: {mentee.lastFeedback}</span>
                {mentee.nextMeeting && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> Следующая встреча: {mentee.nextMeeting}</span>}
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button onClick={() => handleSendMessage(mentee)} style={styles.messageBtn}><MessageCircle size={14} /> Написать</button>
                <button onClick={() => handleViewDetails(mentee)} style={styles.detailsBtn}>Подробнее <ChevronRight size={14} /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MentorDashboard;