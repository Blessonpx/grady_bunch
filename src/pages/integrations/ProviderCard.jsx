import React from 'react';

import {
    Box,
    Typography,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip
} from '@mui/material';

import {
    Check as CheckIcon,
    Cloud as CloudIcon
} from '../solusIcons';

import { useNavigate } from 'react-router-dom';
import styles from './ProviderCard.styles';
import providerColors from './providerColors.json';

export default function ProviderCard({ provider, channel }) {

    const navigate = useNavigate();

    const cardColor =
        providerColors[provider.name] || providerColors.default;

    const isConnected =
        provider.manageconnection === "true" ||
        provider.manageconnection === true;

    return (
        <Card sx={styles.card(cardColor)}>

            {/* Top Accent Line */}
            <Box sx={styles.accentLine(cardColor)} />

            <CardContent sx={styles.cardContent}>

                {/* Provider Header */}
                <Box sx={styles.providerHeader}>

                    {/* Provider Logo */}
                    <Box
                        className="provider-icon"
                        sx={styles.providerIcon(cardColor)}
                    >
                        <CloudIcon />
                    </Box>

                    {/* Provider Name and Status */}
                    <Box>

                        <Typography
                            variant="h6"
                            sx={styles.providerName}
                        >
                            {provider.name}
                        </Typography>

                        {isConnected && (
                            <Chip
                                label="Connected"
                                size="small"
                                sx={styles.connectedChip(cardColor)}
                            />
                        )}

                    </Box>

                </Box>

                {/* Provider Description */}
                <Typography
                    variant="body2"
                    sx={styles.description}
                >
                    {provider.description}
                </Typography>

                {/* Feature 1 */}
                <Box sx={styles.featureRow}>

                    <CheckIcon sx={styles.checkIcon(cardColor)} />

                    <Typography
                        variant="caption"
                        sx={styles.featureText}
                    >
                        Secure API Integration
                    </Typography>

                </Box>

                {/* Feature 2 */}
                <Box sx={styles.featureRow}>

                    <CheckIcon sx={styles.checkIcon(cardColor)} />

                    <Typography
                        variant="caption"
                        sx={styles.featureText}
                    >
                        99.9% Uptime SLA
                    </Typography>

                </Box>

            </CardContent>

            {/* Card Footer */}
            <CardActions sx={styles.cardActions}>

                <Button
                    variant="outlined"
                    fullWidth
                    sx={styles.manageButton(cardColor)}
                    onClick={() => navigate('/manage-connection', {
                        state: { provider: provider.name, channel }
                    })}
                >
                    Manage Connection
                </Button>

            </CardActions>

        </Card>
    );
}
