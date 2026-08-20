function TagDesconto({ porcentagem }) {
    return (
        <div
            style={{
                backgroundColor: 'red',
                color: 'white',
                padding: '10px',
                borderRadius: '5px',
                fontWeight: 'bold',
                display: 'flex',
                width: 'fit-content',
                margin: '10px',
                boxShadow: '0px 4px 6px rgba(133, 125, 125, 0.1)',
            }}>
            <p>🔥 {porcentagem}% OFF</p>
        </div>
    );
}
export default TagDesconto;
