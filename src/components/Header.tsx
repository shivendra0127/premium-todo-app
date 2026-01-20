const Header = () => {
    const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    return (
        <header style={{ marginBottom: '2rem' }}>
            <h1 className="title">Task Master</h1>
            <p className="subtitle">{date}</p>
        </header>
    )
}
export default Header
