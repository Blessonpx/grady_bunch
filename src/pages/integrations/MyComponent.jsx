import React, { useState, useRef, useEffect } from 'react';

import { useNavigate, useLocation } from 'react-router-dom';

import { ApiUrl, fetchData } from '../../apiConfig';

import {
    Box,
    Typography,
    Card,
    CardContent,
    Button,
    TextField,
    Stack,
    Tabs, 
    Tab,
    Grid
} from '@mui/material';
import styles from './MyComponent.styles';
import ProviderCard from './ProviderCard';
import channelConfig from './channelConfig.json';


import { Search as SearchIcon } from '../solusIcons';
import { Add as AddIcon } from '../solusIcons';
import { Check as CheckIcon } from '../solusIcons';
import { Cloud as CloudIcon } from '../solusIcons';
import { Security as SecurityIcon } from '../solusIcons';
import { Api as ApiIcon } from '../solusIcons';
import { Sync as SyncIcon } from '../solusIcons';
import { AdsClick as AdsClickIcon } from '../solusIcons';
import { Google as GoogleIcon } from '../solusIcons';
import { Facebook as FacebookIcon } from '../solusIcons';
import { SmartDisplay as SmartDisplayIcon } from '../solusIcons';
import { Storage as StorageIcon } from '../solusIcons';
import { StorageOutlined as StorageOutlinedIcon } from '../solusIcons';
import { CloudQueue as CloudQueueIcon } from '../solusIcons';
import { ShowChart as ShowChartIcon } from '../solusIcons';
import { MouseOutlined as MouseOutlinedIcon } from '../solusIcons';

export default function MyComponent() {

    const [name, setName] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
    	fetchData(`${ApiUrl}/api/test`)
        	.then(data => console.log(data))
        	.catch(error => console.error(error));
    }, []);


    const channelData = channelConfig.channelData;
    const [activeTab, setActiveTab] = useState(0);
    const channels = Object.keys(channelData || {});
    const activeChannel = channels[activeTab];
    const activeChannelData = channelData[activeChannel];
    const providers = activeChannelData?.providers || [];

    console.log("Channels:", channels);
    console.log("Active Channel:", activeChannel);
    console.log("Providers:", providers);

return (
    <Box sx={styles.root}>
        <Box sx={styles.mainContent}>
            {/* Header */}
            <Box sx={styles.header}>
                <Typography
                    variant="h5"
                    sx={styles.headerTitle}
                >
                    Integrations Hub
                </Typography>
                <Typography
                    variant="body2"
                    sx={styles.headerDescription}
                >
                    Manage your integrations across communication
                    channels, advertising platforms, and data
                    connectors. Select a tab below to get started.
                </Typography>
                {/* Header Actions */}
                <Box sx={styles.headerActions}>
                    <Button
                        variant="outlined"
                        size="small"
                        sx={styles.analyticsButton}
                        startIcon={
                            <ShowChartIcon sx={styles.actionIcon} />
                        }
                        onClick={() => navigate('/intgRealTime')}
                    >
                        Delivery analytics (real time)
                    </Button>
                    <Button
                        variant="outlined"
                        size="small"
                        sx={styles.analyticsButton}
                        startIcon={
                            <MouseOutlinedIcon sx={styles.actionIcon} />
                        }
                        onClick={() => navigate('/intgOnlineActivity')}
                    >
                        Online activity (real time)
                    </Button>
                </Box>
            </Box>
            {/* Channel Tabs */}
            <Box sx={styles.channelTabsContainer}>
                <Tabs
                    sx={styles.channelTabs}
                    value={channels.length > 0 ? activeTab : false}
                    onChange={(event, newValue) => setActiveTab(newValue)}
                    variant="scrollable"
                    scrollButtons="auto"
                >
                    {channels.map(channel => (
                        <Tab key={channel} label={channel} />
                    ))}
                </Tabs>
            </Box>
                {/* Provider Cards */}
                <Grid container spacing={3}>
                    {providers.map((provider) => (
                        <Grid
                            key={provider.id}
                            size={{ xs: 12, md: 6, lg: 4 }}
                        >
                            <ProviderCard provider={provider} channel={activeChannel} />
                        </Grid>
                    ))}
                </Grid>
        </Box>
    </Box>
);

}
