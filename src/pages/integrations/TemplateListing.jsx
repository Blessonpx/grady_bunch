import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    Box, Typography, Button, IconButton, TextField, InputAdornment, Chip, Paper,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination,
    Dialog, DialogTitle, DialogContent, DialogActions,
} from '@mui/material';
import {
    ArrowBack as ArrowBackIcon,
    Refresh as RefreshIcon,
    Search as SearchIcon,
    Send as SendIcon,
} from '../solusIcons';
import styles from './TemplateListing.styles';
import allTemplates from './templates.json';

const columns = ['Template Name', 'Status', 'Message', 'Actions'];

export default function TemplateListing() {
    const navigate = useNavigate();
    const { connection = {}, provider = '', channel = '' } = useLocation().state || {};

    const [search, setSearch] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // Test dialog
    const [testTemplate, setTestTemplate] = useState(null);
    const [recipients, setRecipients] = useState('');

    const query = search.toLowerCase();
    const templates = allTemplates.filter(t =>
        t.connectionId === connection.id &&
        (t.name.toLowerCase().includes(query) || t.message.toLowerCase().includes(query))
    );

    const handleRefresh = () => {
        // Does nothing for now.
    };

    const openTestDialog = (template) => {
        setTestTemplate(template);
        setRecipients('');
    };

    const closeTestDialog = () => setTestTemplate(null);

    const handleSend = () => {
        // Does nothing yet. Recipients as a list:
        // recipients.split(',').map(r => r.trim()).filter(Boolean)
        closeTestDialog();
    };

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
                                {connection.configName} Templates
                            </Typography>
                            <Typography variant="body2" sx={styles.subtitle}>
                                Approved {channel} templates for {provider} account {connection.accountId}
                            </Typography>
                        </Box>
                    </Box>
                    <Button
                        variant="contained"
                        startIcon={<RefreshIcon />}
                        sx={styles.refreshButton}
                        onClick={handleRefresh}
                    >
                        Refresh Templates
                    </Button>
                </Box>

                {/* Search */}
                <TextField
                    fullWidth
                    placeholder="Search templates..."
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

                {/* Templates Table */}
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
                                {templates.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={columns.length} sx={styles.emptyCell}>
                                            No templates found
                                        </TableCell>
                                    </TableRow>
                                )}
                                {templates
                                    .slice(page * rowsPerPage, (page + 1) * rowsPerPage)
                                    .map(tpl => (
                                        <TableRow key={tpl.id} hover sx={styles.row}>
                                            <TableCell sx={styles.cell}>
                                                <Typography variant="body2" sx={styles.templateName}>
                                                    {tpl.name}
                                                </Typography>
                                            </TableCell>
                                            <TableCell sx={styles.cell}>
                                                <Chip label={tpl.status} size="small" sx={styles.statusChip} />
                                            </TableCell>
                                            <TableCell sx={styles.messageCell}>{tpl.message}</TableCell>
                                            <TableCell>
                                                <Button
                                                    variant="outlined"
                                                    size="small"
                                                    startIcon={<SendIcon />}
                                                    sx={styles.testButton}
                                                    onClick={() => openTestDialog(tpl)}
                                                >
                                                    Test
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <TablePagination
                        component="div"
                        rowsPerPageOptions={[5, 10, 25]}
                        count={templates.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={(e, p) => setPage(p)}
                        onRowsPerPageChange={e => { setRowsPerPage(+e.target.value); setPage(0); }}
                        sx={styles.pagination}
                    />
                </Paper>
            </Box>

            {/* Test Template Dialog */}
            <Dialog open={!!testTemplate} onClose={closeTestDialog} maxWidth="sm" fullWidth>
                <DialogTitle sx={styles.dialogTitle}>
                    Test Template: {testTemplate?.name}
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={styles.dialogText}>
                        {testTemplate?.message}
                    </Typography>
                    <TextField
                        autoFocus
                        fullWidth
                        multiline
                        rows={3}
                        label="Emails/Numbers to test"
                        placeholder="e.g., +14155550123, user@example.com"
                        helperText="Enter values in comma separated format."
                        value={recipients}
                        onChange={e => setRecipients(e.target.value)}
                        sx={styles.recipientsField}
                    />
                </DialogContent>
                <DialogActions sx={styles.dialogActions}>
                    <Button onClick={closeTestDialog} sx={styles.cancelButton}>
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<SendIcon />}
                        disabled={!recipients.trim()}
                        onClick={handleSend}
                        sx={styles.sendButton}
                    >
                        Send
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
