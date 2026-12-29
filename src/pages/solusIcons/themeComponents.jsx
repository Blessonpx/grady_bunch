/* eslint-disable react/prop-types -- These slots use the corresponding MUI component prop contracts. */
/* eslint-disable react-refresh/only-export-components -- This module exports a theme configuration containing slot components. */
import React from 'react';
import SolusIcon, { createSolusIcon } from './SolusIcon';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';

const Down = createSolusIcon('scroll-right', 90);
const Left = createSolusIcon('scroll-left');
const Right = createSolusIcon('scroll-right');
const Close = createSolusIcon('close');
const Calendar = createSolusIcon('calendar');
const Clock = createSolusIcon('clock-scheduler');
const pickerSlots = { openPickerIcon: Calendar, leftArrowIcon: Left, rightArrowIcon: Right, switchViewIcon: Down, clearIcon: Close };

function PaginationActions({ count, page, rowsPerPage, onPageChange, showFirstButton, showLastButton,
  backIconButtonProps, nextIconButtonProps, getItemAriaLabel = type => `Go to ${type} page`, disabled, ...props }) {
  const theme = useTheme();
  const last = Math.max(0, Math.ceil(count / rowsPerPage) - 1);
  const actions = [
    ...(showFirstButton ? [{ type: 'first', target: 0, blocked: page === 0 }] : []),
    { type: 'previous', target: page - 1, blocked: page === 0, buttonProps: backIconButtonProps },
    { type: 'next', target: page + 1, blocked: count !== -1 && page >= last, buttonProps: nextIconButtonProps },
    ...(showLastButton ? [{ type: 'last', target: last, blocked: page >= last }] : []),
  ];
  return <Box {...props} sx={{ flexShrink: 0, ml: 2.5 }}>{actions.map(({ type, target, blocked, buttonProps }) => {
    const backwards = type === 'first' || type === 'previous';
    const Icon = backwards !== (theme.direction === 'rtl') ? Left : Right;
    return <IconButton key={type} onClick={event => onPageChange(event, target)} disabled={disabled || blocked}
      aria-label={getItemAriaLabel(type)} title={getItemAriaLabel(type)} {...buttonProps}><Icon /></IconButton>;
  })}</Box>;
}

function StepStatus({ active, completed, error, icon, className }) {
  if (error || completed) return <SolusIcon name={error ? 'failures' : 'approve'} className={className} />;
  return <Box component="span" className={className} sx={{ width: 24, height: 24, borderRadius: '50%',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', bgcolor: active ? 'primary.main' : 'grey.400',
    color: '#fff', fontSize: 12 }}>{icon}</Box>;
}

// Cover icons rendered internally by MUI, in addition to explicit page icons.
export default {
  MuiSelect: { defaultProps: { IconComponent: Down } },
  MuiNativeSelect: { defaultProps: { IconComponent: Down } },
  MuiAutocomplete: { defaultProps: { clearIcon: <Close fontSize="small" />, popupIcon: <Down /> } },
  MuiChip: { defaultProps: { deleteIcon: <Close /> } },
  MuiCheckbox: { defaultProps: {
    icon: <SolusIcon name="approve" sx={{ opacity: 0.25 }} />,
    checkedIcon: <SolusIcon name="approve" />,
    indeterminateIcon: <SolusIcon name="collapse" />,
  } },
  MuiRadio: { defaultProps: { icon: <SolusIcon name="approve" sx={{ opacity: 0.25 }} />, checkedIcon: <SolusIcon name="approve" /> } },
  MuiRating: { defaultProps: { icon: <SolusIcon name="preference-based" fontSize="inherit" />, emptyIcon: <SolusIcon name="preference-based" fontSize="inherit" sx={{ opacity: 0.25 }} /> } },
  MuiAlert: { defaultProps: { iconMapping: {
    success: <SolusIcon name="approve" />, info: <SolusIcon name="info" />,
    warning: <SolusIcon name="failures" />, error: <SolusIcon name="failures" />,
  }, slots: { closeIcon: Close } } },
  MuiPaginationItem: { defaultProps: { slots: { previous: Left, next: Right, first: Left, last: Right } } },
  MuiTablePagination: { defaultProps: { ActionsComponent: PaginationActions } },
  MuiStepLabel: { defaultProps: { StepIconComponent: StepStatus } },
  MuiTableSortLabel: { defaultProps: { IconComponent: createSolusIcon('sort') } },
  MuiSpeedDialIcon: { defaultProps: { icon: <SolusIcon name="add" />, openIcon: <Close /> } },
  MuiDatePicker: { defaultProps: { slots: pickerSlots } },
  MuiDesktopDatePicker: { defaultProps: { slots: pickerSlots } },
  MuiMobileDatePicker: { defaultProps: { slots: pickerSlots } },
  MuiDateRangePicker: { defaultProps: { slots: pickerSlots } },
  MuiDesktopDateRangePicker: { defaultProps: { slots: pickerSlots } },
  MuiMobileDateRangePicker: { defaultProps: { slots: pickerSlots } },
  MuiDateTimePicker: { defaultProps: { slots: pickerSlots } },
  MuiDesktopDateTimePicker: { defaultProps: { slots: pickerSlots } },
  MuiMobileDateTimePicker: { defaultProps: { slots: pickerSlots } },
  MuiTimePicker: { defaultProps: { slots: { ...pickerSlots, openPickerIcon: Clock } } },
  MuiDesktopTimePicker: { defaultProps: { slots: { ...pickerSlots, openPickerIcon: Clock } } },
  MuiMobileTimePicker: { defaultProps: { slots: { ...pickerSlots, openPickerIcon: Clock } } },
  MuiDateTimePickerTabs: { defaultProps: { dateIcon: <Calendar />, timeIcon: <Clock /> } },
  MuiPickersArrowSwitcher: { defaultProps: { slots: { leftArrowIcon: Left, rightArrowIcon: Right } } },
  MuiPickersCalendarHeader: { defaultProps: { slots: { switchViewIcon: Down } } },
  MuiPickersActionBar: { defaultProps: { slots: { nextIcon: Right } } },
};
