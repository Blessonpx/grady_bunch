const primary = '#64b4c1';
const primaryDark = '#509a7c';

const containedButton = {
    bgcolor: primary,
    color: 'white',
    textTransform: 'none',
    fontSize: '14px',
    fontWeight: 500,
    '&:hover': { bgcolor: primaryDark },
};

const styles = {
    // Page shell (same as ManageConnection)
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

    refreshButton: {
        ...containedButton,
        borderRadius: '8px',
        padding: '8px 20px',
    },

    search: {
        mb: 3,
        '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '14px' },
    },

    searchIcon: { color: '#666' },

    // Table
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

    row: { '&:last-child td': { border: 0 } },

    cell: { fontSize: '14px', color: '#333' },

    templateName: { fontWeight: 500, fontFamily: 'monospace', color: '#333' },

    messageCell: {
        fontSize: '14px',
        color: '#555',
        maxWidth: 420,
    },

    statusChip: {
        fontSize: '12px',
        fontWeight: 500,
        height: '24px',
        bgcolor: `${primaryDark}15`,
        color: primaryDark,
        border: `1px solid ${primaryDark}30`,
    },

    testButton: {
        textTransform: 'none',
        fontSize: '12px',
        padding: '4px 12px',
        borderColor: primary,
        color: primary,
        '&:hover': { borderColor: primaryDark, bgcolor: `${primary}15` },
    },

    emptyCell: { textAlign: 'center', color: '#888', fontSize: '14px', py: 4 },

    pagination: {
        '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
            fontSize: '14px',
        },
    },

    // Test dialog
    dialogTitle: { fontSize: '16px', fontWeight: 600, color: '#333' },

    dialogText: { fontSize: '14px', color: '#666', mb: 2 },

    recipientsField: {
        mt: 1,
        '& .MuiInputBase-root': { fontSize: '14px' },
        '& .MuiInputLabel-root': { fontSize: '14px' },
        '& .MuiFormHelperText-root': { fontSize: '12px' },
        '& .MuiInputLabel-root.Mui-focused': { color: primary },
        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: primary,
        },
    },

    dialogActions: { px: 3, pb: 3 },

    cancelButton: {
        textTransform: 'none',
        fontSize: '14px',
        fontWeight: 500,
        color: primary,
    },

    sendButton: containedButton,
};

export default styles;
