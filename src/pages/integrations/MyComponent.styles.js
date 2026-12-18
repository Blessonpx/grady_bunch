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
    },

    headerTitle: {
        fontWeight: 700,
        color: '#000000',
        fontSize: '20px',
        mb: 0.5,
    },

    headerDescription: {
        color: '#808080',
        fontSize: '14px',
    },

    headerActions: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1,
        mt: 2,
    },

    analyticsButton: {
        textTransform: 'none',
        borderColor: '#64b4c1',
        color: '#64b4c1',
        fontSize: '13px',

        '&:hover': {
            borderColor: '#509a7c',
            backgroundColor: 'rgba(100, 180, 193, 0.08)',
        },
    },

    actionIcon: {
        fontSize: 18,
    },

    channelTabsContainer: {
        borderBottom: 1,
        borderColor: 'divider',
        mb: 3,
        width: '100%',
    },

    channelTabs: {
        '& .MuiTab-root': {
            minWidth: 100,
            fontWeight: 400,
            textTransform: 'none',
            fontSize: '14px',
            color: '#666',

            '&.Mui-selected': {
                color: '#64b4c1',
            },
        },

        '& .MuiTabs-indicator': {
            backgroundColor: '#64b4c1',
        },
    },

};

export default styles;
