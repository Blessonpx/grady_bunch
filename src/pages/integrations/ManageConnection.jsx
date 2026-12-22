import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    Box, Typography, Button, IconButton, TextField, InputAdornment, Chip, Paper,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination,
} from '@mui/material';
import {
    ArrowBack as ArrowBackIcon,
    Add as AddIcon,
    Visibility as VisibilityIcon,
    Delete as DeleteIcon,
    CheckCircle as CheckCircleIcon,
    Search as SearchIcon,
} from '../solusIcons';
import styles from './ManageConnection.styles';
import allConnections from './connections.json';

const columns = ['Configuration Name', 'Account ID', 'Status', 'Date Added', 'Actions'];

export default function ManageConnection() {
    const navigate = useNavigate();
    const { provider = '', channel = '' } = useLocation().state || {};
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const query = search.toLowerCase();
    const connections = allConnections.filter(c =>
        (!channel || c.channel === channel) &&
        (!provider || c.provider === provider) &&
        (c.configName.toLowerCase().includes(query) || c.accountId.toLowerCase().includes(query))
    );

    return (
        <Box sx={styles.root}>
            <Box sx={styles.mainContent}>
                {/* Header */}
                <Box sx={styles.header}>
                    <Box sx={styles.headerLeft}>
                        <IconButton sx={styles.backButton} onClick={() => navigate(-1)}>
                            <ArrowBackIcon />
                        </IconButton>
                        <Box>
                            <Typography variant="h5" sx={styles.title}>
                                {provider} - {channel} Connections
                            </Typography>
                            <Typography variant="body2" sx={styles.subtitle}>
                                Manage your {provider} configurations for {channel} messaging
                            </Typography>
                        </Box>
                    </Box>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={styles.newConfigButton}
                        onClick={() => navigate('/manage-connection/new', { state: { provider, channel } })}
                    >
                        New Configuration
                    </Button>
                </Box>

                {/* Search */}
                <TextField
                    fullWidth
                    placeholder="Search configurations..."
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(0); }}
                    sx={styles.search}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={styles.searchIcon} />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                {/* Connections Table */}
                <Paper sx={styles.tablePaper}>
                    <TableContainer>
                        <Table stickyHeader>
                            <TableHead>
                                <TableRow>
                                    {columns.map(col => (
                                        <TableCell key={col} sx={styles.headCell}>{col}</TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {connections
                                    .slice(page * rowsPerPage, (page + 1) * rowsPerPage)
                                    .map(conn => (
                                        <TableRow key={conn.id} hover sx={styles.row}>
                                            <TableCell sx={styles.cell}>
                                                <Box sx={styles.nameCell}>
                                                    <CheckCircleIcon sx={styles.providerIcon} />
                                                    <Box>
                                                        <Typography variant="body2" sx={styles.configName}>
                                                            {conn.configName}
                                                        </Typography>
                                                        <Typography variant="caption" sx={styles.providerName}>
                                                            {conn.provider}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </TableCell>
                                            <TableCell sx={styles.cell}>
                                                <Typography variant="body2" sx={styles.accountId}>
                                                    {conn.accountId}
                                                </Typography>
                                            </TableCell>
                                            <TableCell sx={styles.cell}>
                                                <Chip label={conn.status} size="small" sx={styles.statusChip(conn.status)} />
                                            </TableCell>
                                            <TableCell sx={styles.cell}>{conn.date}</TableCell>
                                            <TableCell>
                                                <Box sx={styles.actions}>
                                                    <Button
                                                        variant="outlined"
                                                        size="small"
                                                        startIcon={<VisibilityIcon />}
                                                        sx={styles.viewButton}
                                                        onClick={() => navigate('/manage-connection/templates', {
                                                            state: { connection: conn, provider: conn.provider, channel: conn.channel },
                                                        })}
                                                    >
                                                        View
                                                    </Button>
                                                    <Button variant="outlined" size="small" startIcon={<DeleteIcon />} sx={styles.deleteButton}>
                                                        Delete
                                                    </Button>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <TablePagination
                        component="div"
                        rowsPerPageOptions={[5, 10, 25]}
                        count={connections.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={(e, p) => setPage(p)}
                        onRowsPerPageChange={e => { setRowsPerPage(+e.target.value); setPage(0); }}
                        sx={styles.pagination}
                    />
                </Paper>
            </Box>
        </Box>
    );
}
