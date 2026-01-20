import { useState } from 'react';

interface AddTaskProps {
    onAdd: (title: string) => Promise<void>;
}

const AddTask = ({ onAdd }: AddTaskProps) => {
    const [title, setTitle] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        setLoading(true);
        await onAdd(title);
        setTitle('');
        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div style={{ position: 'relative' }}>
                <input
                    type="text"
                    className="input-premium"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={loading}
                />
                <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ position: 'absolute', right: '5px', top: '5px', bottom: '5px' }}
                    disabled={loading}
                >
                    {loading ? '...' : 'Add'}
                </button>
            </div>
        </form>
    )
}
export default AddTask;
