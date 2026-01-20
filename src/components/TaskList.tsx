import type { Task } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
    tasks: Task[];
    loading: boolean;
    onToggle: (id: string, is_completed: boolean) => void;
    onDelete: (id: string) => void;
}

const TaskList = ({ tasks, loading, onToggle, onDelete }: TaskListProps) => {
    if (loading && tasks.length === 0) return <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginTop: '2rem' }}>Loading tasks...</div>;
    if (tasks.length === 0) return <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginTop: '2rem' }}>No tasks yet. Add one above!</div>;

    return (
        <div className="task-list">
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
            ))}
        </div>
    )
}
export default TaskList;
