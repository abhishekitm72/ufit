import Box from '@mui/material/Box';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import { MUSCLE_GROUP_OPTIONS, TRACKING_OPTIONS } from '../config/exerciseForm';

/** A select whose empty value reads "All …" instead of a blank box. */
function FilterSelect({ label, allLabel, options, ...props }) {
  return (
    <TextField
      select
      label={label}
      slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}
      {...props}
    >
      <MenuItem value="">{allLabel}</MenuItem>
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  );
}

/**
 * @param {{ values: { search: string, tracking: string, muscleGroup: string }, onChange: (name: string, value: string) => void }} props
 */
export function ExerciseFilters({ values, onChange }) {
  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (event) => onChange(name, event.target.value),
  });

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 1.5,
        mb: 2,
        gridTemplateColumns: { xs: '1fr', sm: '1fr 200px 200px' },
      }}
    >
      <TextField
        type="search"
        placeholder="Search exercises"
        {...bind('search')}
        slotProps={{
          htmlInput: { 'aria-label': 'Search exercises' },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
      <FilterSelect
        label="Tracking"
        allLabel="All tracking"
        options={TRACKING_OPTIONS}
        {...bind('tracking')}
      />
      <FilterSelect
        label="Muscle group"
        allLabel="All muscle groups"
        options={MUSCLE_GROUP_OPTIONS}
        {...bind('muscleGroup')}
      />
    </Box>
  );
}
