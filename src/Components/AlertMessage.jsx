function AlertMessage({ type = 'info', message, onClose }) {
    if (!message) return null;

    const styles = {
        success: {
            backgroundColor: '#e8f5e9',
            color: '#1b5e20',
            border: '1px solid #a5d6a7',
        },
        warning: {
            backgroundColor: '#fff8e1',
            color: '#8d6e63',
            border: '1px solid #ffe082',
        },
        error: {
            backgroundColor: '#ffebee',
            color: '#b71c1c',
            border: '1px solid #ef9a9a',
        },
        info: {
            backgroundColor: '#e3f2fd',
            color: '#0d47a1',
            border: '1px solid #90caf9',
        },
    };

    const currentStyle = styles[type] || styles.info;

    return (
        <div
            role="alert"
            style={{
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                ...currentStyle,
            }}
        >
            <span>{message}</span>
            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar mensaje"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'inherit',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                    }}
                >
                    ✕
                </button>
            )}
        </div>
    );
}

export default AlertMessage;