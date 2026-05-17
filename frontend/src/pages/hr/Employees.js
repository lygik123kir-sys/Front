import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Search, Mail, Calendar, TrendingUp, MoreVertical, Eye, Edit2, Trash2 } from 'lucide-react';

const Employees = () => {
  const { isDark } = useTheme();
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('employees')) || [
      { id: 1, name: 'Александр Петров', role: 'devops', startDate: '2026-04-01', progress: 45, status: 'active', mood: 'good', email: 'a.petrov@naumen.ru', mentor: 'Иван Петров' },
      { id: 2, name: 'Елена Смирнова', role: 'backend', startDate: '2026-04-10', progress: 25, status: 'active', mood: 'okay', email: 'e.smirnova@naumen.ru', mentor: 'Иван Петров' },
      { id: 3, name: 'Дмитрий Иванов', role: 'frontend', startDate: '2026-03-15', progress: 85, status: 'completed', mood: 'excellent', email: 'd.ivanov@naumen.ru', mentor: 'Анна Кузнецова' }
    ];
    setEmployees(data);
  }, []);

  const filtered = employees.filter(e => e.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const getStatusColor = (status) => status === 'active' ? '#22C55E' : '#6366F1';
  const getMoodIcon = (mood) => ({ good: '😊', okay: '😐', excellent: '🤩', bad: '😫' }[mood] || '😐');

  const styles = {
    container: { maxWidth: '1200px', margin: '0 auto' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' },
    title: { fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)' },
    searchBox: { display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '16px', padding: '12px 16px', width: '300px' },
    searchInput: { flex: 1, background: 'none', border: 'none', outline: 'none', color: 'var(--text-primary)' },
    table: { backgroundColor: 'var(--bg-secondary)', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border-light)' },
    tableHeader: { display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr 1fr 1fr 1fr', padding: '14px 20px', backgroundColor: 'var(--bg-tertiary)', fontWeight: '600', color: 'var(--text-primary)' },
    tableRow: { display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr 1fr 1fr 1fr', padding: '14px 20px', borderBottom: '1px solid var(--border-light)', alignItems: 'center' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>👥 Управление сотрудниками</h1>
        <div style={styles.searchBox}><Search size={18} color="var(--text-muted)" /><input type="text" placeholder="Поиск по имени..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={styles.searchInput} /></div>
      </div>
      <div style={styles.table}>
        <div style={styles.tableHeader}><span>Сотрудник</span><span>Роль</span><span>Наставник</span><span>Прогресс</span><span>Статус</span><span>Настроение</span></div>
        {filtered.map(emp => (
          <div key={emp.id} style={styles.tableRow}>
            <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{emp.name}</span>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{emp.role}</span>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{emp.mentor}</span>
            <span><div style={{ width: '60px', height: '4px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '2px', display: 'inline-block', marginRight: '8px' }}><div style={{ width: `${emp.progress}%`, height: '100%', backgroundColor: '#6366F1', borderRadius: '2px' }} /></div>{emp.progress}%</span>
            <span><span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '11px', backgroundColor: `${getStatusColor(emp.status)}20`, color: getStatusColor(emp.status) }}>{emp.status === 'active' ? 'Активен' : 'Завершил'}</span></span>
            <span style={{ fontSize: '20px' }}>{getMoodIcon(emp.mood)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Employees;