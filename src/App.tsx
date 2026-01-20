import { useEffect, useState } from 'react';
import Header from './components/Header';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import { supabase } from './lib/supabase';
import type { Task } from './types';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTasks(data || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (title: string) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{ title, is_completed: false }])
        .select();

      if (error) throw error;
      if (data) {
        setTasks([data[0], ...tasks]);
      }
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const toggleTask = async (id: string, is_completed: boolean) => {
    try {
      // Optimistic update
      setTasks(tasks.map(t => t.id === id ? { ...t, is_completed } : t));

      const { error } = await supabase
        .from('tasks')
        .update({ is_completed })
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Error updating task:', error);
      fetchTasks(); // Revert on error
    }
  };

  const deleteTask = async (id: string) => {
    try {
      // Optimistic update
      setTasks(tasks.filter(t => t.id !== id));

      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting task:', error);
      fetchTasks();
    }
  };

  return (
    <>
      <Header />
      <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
        <AddTask onAdd={addTask} />
        <TaskList
          tasks={tasks}
          loading={loading}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      </div>
      <p style={{
        textAlign: 'center',
        color: 'var(--color-text-muted)',
        marginTop: '2rem',
        fontSize: '0.8rem'
      }}>
        Powered by React & Supabase
      </p>
    </>
  );
}

export default App;
