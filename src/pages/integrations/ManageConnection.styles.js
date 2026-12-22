const primary = '#64b4c1';
const primaryDark = '#509a7c';
const danger = '#f44336';

const outlinedAction = (color, hover) => ({
    textTransform: 'none',
    fontSize: '12px',
    padding: '4px 12px',
    borderColor: color,
    color,
    '&:hover': { borderColor: hover, bgcolor: `${color}15` },
});

const styles = {
    root: {
        display: 'flex',
        backgroundColor: 'var(--solus-screen-bg, #f5f5f5)',
        minHeight: '100vh',
        padding: 3,
        textAlign: 'left',
        fontFamily: "'Inter', sans-serif",
    },

    mainContent: {
        flexGrow: 1,
        backgroundColor: 'white',
        borderRadius: '10px',
        padding: 3,
        marginLeft: 5,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
    },

    header: {
        mb: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    headerLeft: { display: 'flex', alignItems: 'center' },

    backButton: {
        mr: 2,
        color: primary,
        '&:hover': { bgcolor: '#e5f3f6' },
    },

    title: { fontWeight: 700, color: '#000', fontSize: '20px', mb: 0.5 },

    subtitle: { color: '#808080', fontSize: '14px' },

    newConfigButton: {
        bgcolor: primary,
        color: 'white',
        textTransform: 'none',
        borderRadius: '8px',
        padding: '8px 20px',
        fontSize: '14px',
        fontWeight: 500,
        '&:hover': { bgcolor: primaryDark },
    },

    search: {
        mb: 3,
        '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '14px' },
    },

    searchIcon: { color: '#666' },

    tablePaper: {
        width: '100%',
        overflow: 'hidden',
        borderRadius: '12px',
        border: '1px solid #dddddd',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    },

    headCell: {
        bgcolor: primary,
        color: 'white',
        fontSize: '14px',
        fontWeight: 600,
    },

    row: {
        '&:last-child td': { border: 0 },
    },

    cell: { fontSize: '14px', color: '#333' },

    nameCell: { display: 'flex', alignItems: 'center', gap: 2 },

    providerIcon: { color: primary, fontSize: 20 },

    configName: { fontWeight: 500, color: '#333' },

    providerName: { color: '#888' },

    accountId: { fontWeight: 500, fontFamily: 'monospace' },

    statusChip: (status) => {
        const color = status === 'connected' ? primaryDark : '#ff9800';
        return {
            fontSize: '12px',
            fontWeight: 500,
            height: '24px',
            bgcolor: `${color}15`,
            color,
            border: `1px solid ${color}30`,
        };
    },

    actions: { display: 'flex', gap: 1 },

    viewButton: outlinedAction(primary, primaryDark),

    deleteButton: outlinedAction(danger, '#d32f2f'),

    pagination: {
        '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
            fontSize: '14px',
        },
    },
};

export default styles;
