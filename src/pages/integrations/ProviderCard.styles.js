const styles = {

    card: (cardColor) => ({
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '12px',
        border: `1px solid ${cardColor}20`,
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        transition: 'all 0.3s ease',
        overflow: 'hidden',
        position: 'relative',

        '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: `0 12px 24px ${cardColor}20`,

            '& .provider-icon': {
                transform: 'scale(1.1)',
            },
        },
    }),

    accentLine: (cardColor) => ({
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: `linear-gradient(90deg, ${cardColor}, ${cardColor}80)`,
    }),

    cardContent: {
        flexGrow: 1,
        p: 3,
        pt: 4,
    },

    providerHeader: {
        display: 'flex',
        alignItems: 'center',
        mb: 2,
    },

    providerIcon: (cardColor) => ({
        width: 48,
        height: 48,
        minWidth: 48,
        borderRadius: '12px',
        background: `${cardColor}15`,
        color: cardColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mr: 2,
        transition: 'transform 0.3s ease',
        border: `1px solid ${cardColor}30`,
    }),

    logoImage: {
        width: 24,
        height: 24,
        objectFit: 'contain',
    },

    providerName: {
        fontSize: '16px',
        fontWeight: 600,
        color: '#333',
        mb: 0.5,
    },

    connectedChip: (cardColor) => ({
        fontSize: '11px',
        fontWeight: 500,
        bgcolor: `${cardColor}15`,
        color: cardColor,
        height: '20px',
        borderRadius: '10px',
    }),

    description: {
        fontSize: '14px',
        color: '#666',
        lineHeight: 1.6,
        mb: 2,
    },

    featureRow: {
        display: 'flex',
        alignItems: 'center',
        mb: 1,
    },

    checkIcon: (cardColor) => ({
        fontSize: 16,
        color: cardColor,
        mr: 1,
    }),

    featureText: {
        color: '#888',
        fontSize: '12px',
    },

    cardActions: {
        p: 3,
        pt: 0,
    },

    manageButton: (cardColor) => ({
        bgcolor: 'transparent',
        color: cardColor,
        textTransform: 'none',
        borderRadius: '8px',
        padding: '10px 20px',
        fontSize: '14px',
        fontWeight: 500,
        borderColor: cardColor,
        transition: 'all 0.2s ease',

        '&:hover': {
            bgcolor: `${cardColor}10`,
            borderColor: cardColor,
            transform: 'scale(1.02)',
        },
    }),

};

export default styles;
