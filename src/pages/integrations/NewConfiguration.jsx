import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    Box, Typography, Button, IconButton, TextField, MenuItem, Paper, Alert,
    FormControlLabel, Checkbox,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '../solusIcons';
import styles from './NewConfiguration.styles';
import configForms from './configForms.json';

// Replace {provider} / {channel} placeholders in JSON strings.
const fill = (text, vars) =>
    text?.replace(/\{(provider|channel)\}/g, (_, key) => vars[key]);

const initialValue = (field) =>
    field.defaultValue ?? (field.type === 'checkbox' ? false : '');

export default function NewConfiguration() {
    const navigate = useNavigate();
    const { provider = '', channel = '' } = useLocation().state || {};
    const vars = { provider, channel };

    // Form definition for this provider + channel, or the default one.
    const form = configForms[provider]?.[channel] || configForms.default;

    const [formData, setFormData] = useState(() => ({
        provider,
        channel,
        ...Object.fromEntries(form.fields.map(f => [f.name, initialValue(f)])),
    }));

    const setValue = (name, value) => setFormData(prev => ({ ...prev, [name]: value }));

    const isValid = form.fields.every(f =>
        !f.required || f.type === 'checkbox' || String(formData[f.name]).trim() !== ''
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        // Intentionally does nothing yet. formData holds provider, channel and all field values.
    };

    const renderField = (field) => {
        const common = {
            fullWidth: true,
            name: field.name,
            label: field.label,
            required: field.required,
            placeholder: fill(field.placeholder, vars),
            helperText: fill(field.helperText, vars),
            value: formData[field.name],
            onChange: e => setValue(field.name, e.target.value),
            sx: styles.field,
        };

        switch (field.type) {
            case 'select':
                return (
                    <TextField key={field.name} {...common} select>
                        {field.options.map(opt => (
                            <MenuItem key={opt.value} value={opt.value} sx={styles.menuItem}>
                                {opt.label}
                            </MenuItem>
                        ))}
                    </TextField>
                );
            case 'textarea':
                return <TextField key={field.name} {...common} multiline rows={field.rows || 3} />;
            case 'checkbox':
                return (
                    <FormControlLabel
                        key={field.name}
                        sx={styles.checkboxField}
                        label={field.label}
                        control={
                            <Checkbox
                                checked={!!formData[field.name]}
                                onChange={e => setValue(field.name, e.target.checked)}
                                sx={styles.checkbox}
                            />
                        }
                    />
                );
            default: // text, password, email, number, ...
                return <TextField key={field.name} {...common} type={field.type || 'text'} />;
        }
    };

    return (
        <Box sx={styles.root}>
            <Box sx={styles.mainContent}>
                {/* Header */}
                <Box sx={styles.header}>
                    <IconButton sx={styles.backButton} onClick={() => navigate(-1)}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Box>
                        <Typography variant="h5" sx={styles.pageTitle}>
                            New Configuration
                        </Typography>
                        <Typography variant="body2" sx={styles.pageSubtitle}>
                            {provider} - {channel}
                        </Typography>
                    </Box>
                </Box>

                {/* Form */}
                <Paper component="form" onSubmit={handleSubmit} noValidate sx={styles.formCard}>
                    <Typography sx={styles.formTitle}>
                        Connect to {provider} for {channel}
                    </Typography>

                    <Box sx={styles.formContent}>
                        {form.description && (
                            <Typography variant="body2" sx={styles.description}>
                                {fill(form.description, vars)}
                            </Typography>
                        )}

                        <Box sx={styles.fields}>
                            {form.fields.map(renderField)}

                            {form.info && (
                                <Alert severity="info" sx={styles.infoAlert}>
                                    {fill(form.info, vars)}
                                </Alert>
                            )}
                        </Box>
                    </Box>

                    <Box sx={styles.actions}>
                        <Button onClick={() => navigate(-1)} sx={styles.cancelButton}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="contained" disabled={!isValid} sx={styles.submitButton}>
                            Submit
                        </Button>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
}
