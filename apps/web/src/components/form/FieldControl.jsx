import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

/** Field types rendered as a plain TextField with that input type. */
const TEXT_TYPES = new Set(['text', 'email', 'password', 'url', 'tel', 'search', 'number']);

function renderTextField({ config, controller, error }, variant = {}) {
  const { ref, value, onChange, ...rest } = controller;
  const toValue = (raw) => (config.type === 'number' && raw !== '' ? Number(raw) : raw);

  return (
    <TextField
      {...rest}
      {...variant}
      inputRef={ref}
      id={config.name}
      label={config.label}
      type={variant.select || variant.multiline ? undefined : config.type}
      value={value ?? ''}
      onChange={(event) => onChange(toValue(event.target.value))}
      required={config.required}
      placeholder={config.placeholder}
      autoComplete={config.autoComplete}
      error={Boolean(error)}
      helperText={error ?? config.hint}
    />
  );
}

function renderCheckboxGroup({ config, controller, error }) {
  const selected = controller.value ?? [];
  const toggle = (option) =>
    controller.onChange(
      selected.includes(option) ? selected.filter((v) => v !== option) : [...selected, option],
    );
  const helper = error ?? config.hint;

  return (
    <FormControl component="fieldset" error={Boolean(error)} required={config.required} fullWidth>
      <FormLabel component="legend" sx={{ mb: 0.5 }}>
        {config.label}
      </FormLabel>
      <FormGroup
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
        }}
      >
        {config.options.map((option, index) => (
          <FormControlLabel
            key={option.value}
            label={option.label}
            control={
              <Checkbox
                size="small"
                name={controller.name}
                checked={selected.includes(option.value)}
                onChange={() => toggle(option.value)}
                onBlur={controller.onBlur}
                // lets the form focus the group when it fails validation
                slotProps={index === 0 ? { input: { ref: controller.ref } } : undefined}
              />
            }
          />
        ))}
      </FormGroup>
      {helper && <FormHelperText>{helper}</FormHelperText>}
    </FormControl>
  );
}

/**
 * One registry from field `type` to control. To support a new type, add one
 * entry here and every DynamicForm gets it.
 */
const RENDERERS = {
  textarea: (props) => renderTextField(props, { multiline: true, minRows: props.config.rows ?? 3 }),
  select: (props) =>
    renderTextField(props, {
      select: true,
      children: props.config.options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      )),
    }),
  'checkbox-group': renderCheckboxGroup,
};

/**
 * Renders one field config as a MUI control, driven by a react-hook-form
 * Controller's `field` object.
 */
export function FieldControl({ config, controller, error }) {
  const render = RENDERERS[config.type] ?? (TEXT_TYPES.has(config.type) ? renderTextField : null);
  if (!render) throw new Error(`DynamicForm: unknown field type "${config.type}"`);
  return render({ config, controller, error });
}
