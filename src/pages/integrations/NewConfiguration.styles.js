const primary = '#64b4c1';
const primaryDark = '#509a7c';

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
    },

    header: { mb: 3, display: 'flex', alignItems: 'center' },

    backButton: {
        mr: 2,
        color: primary,
        '&:hover': { bgcolor: '#e5f3f6' },
    },

    pageTitle: { fontWeight: 700, color: '#000', fontSize: '20px', mb: 0.5 },

    pageSubtitle: { color: '#808080', fontSize: '14px' },

    // Form card (mirrors the IntegrationHub "Connect Provider" dialog)
    formCard: {
        width: '100%',
        maxWidth: 600,
        borderRadius: '12px',
        border: '1px solid #dddddd',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    },

    formTitle: {
        fontSize: '16px',
        fontWeight: 600,
        color: '#333',
        px: 3,
        pt: 2.5,
        pb: 1,
    },

    formContent: { px: 3, pb: 1 },

    description: { fontSize: '14px', color: '#666', mb: 2 },

    fields: { mt: 2 },

    field: {
        mb: 2,
        '& .MuiInputBase-root': { fontSize: '14px' },
        '& .MuiInputLabel-root': { fontSize: '14px' },
        '& .MuiFormHelperText-root': { fontSize: '12px' },
        '& .MuiInputLabel-root.Mui-focused': { color: primary },
        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: primary,
        },
    },

    menuItem: { fontSize: '14px' },

    checkboxField: {
        mb: 2,
        '& .MuiFormControlLabel-label': { fontSize: '14px' },
    },

    checkbox: {
        color: primary,
        '&.Mui-checked': { color: primary },
    },

    infoAlert: { mt: 2, fontSize: '14px' },

    actions: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 1,
        px: 3,
        pb: 3,
        pt: 2,
    },

    cancelButton: {
        textTransform: 'none',
        fontSize: '14px',
        fontWeight: 500,
        color: primary,
    },

    submitButton: {
        bgcolor: primary,
        color: 'white',
        textTransform: 'none',
        fontSize: '14px',
        fontWeight: 500,
        '&:hover': { bgcolor: primaryDark },
    },
};

export default styles;
