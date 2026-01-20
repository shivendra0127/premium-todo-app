import type { Task } from '../types';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string, is_completed: boolean) => void;
    onDelete: (id: string) => void;
}

const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
    return (
        <div className={`task-item ${task.is_completed ? 'task-completed' : ''}`}>
            <div className="checkmark" onClick={() => onToggle(task.id, !task.is_completed)}>
                {task.is_completed && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                )}
            </div>
            <span className="task-text">{task.title}</span>
            <button className="btn delete-btn" onClick={() => onDelete(task.id)}>
                &times;
            </button>
        </div>
    )
}
export default TaskItem;
