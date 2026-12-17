import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { FieldControl } from './FieldControl';
import { applyServerErrors } from './serverErrors';

/**
 * @typedef {object} FieldConfig
 * @property {string} name
 * @property {string} label
 * @property {'text'|'email'|'password'|'url'|'tel'|'search'|'number'|'textarea'|'select'|'checkbox-group'} type
 * @property {string} [placeholder]
 * @property {string} [hint]
 * @property {boolean} [required]          shows the * marker; the schema enforces it
 * @property {Array<{value: string, label: string}>} [options]   for select and checkbox-group
 * @property {string} [autoComplete]
 * @property {number} [rows]               textarea minimum rows
 * @property {1|2} [colSpan]              in a 2-column form, 2 = full width
 * @property {(values: object) => boolean} [visibleWhen]  hidden fields are left out of the submit
 */

/**
 * A whole form from a field list and a Zod schema (usually the same schema
 * the API validates with, from @ufit/shared). `onSubmit` may return a promise:
 * if it rejects with an API error, the messages land on the right fields.
 *
 * @param {object} props
 * @param {FieldConfig[]} props.fields
 * @param {import('zod').ZodType} props.schema
 * @param {object} props.defaultValues
 * @param {(values: object) => unknown} props.onSubmit
 * @param {string} [props.submitLabel='Save']
 * @param {boolean} [props.isSubmitting]
 * @param {() => void} [props.onCancel]   shows a Cancel button
 * @param {1|2} [props.columns=1]
 * @param {boolean} [props.fullWidthSubmit]
 * @param {import('@mui/material').SxProps} [props.sx]
 */
export function DynamicForm({
  fields,
  schema,
  defaultValues,
  onSubmit,
  submitLabel = 'Save',
  isSubmitting = false,
  onCancel,
  columns = 1,
  fullWidthSubmit = false,
  sx,
}) {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onTouched',
    shouldUnregister: true,
  });
  const values = useWatch({ control: form.control }) ?? defaultValues;
  const { errors } = form.formState;
  const busy = isSubmitting || form.formState.isSubmitting;

  const submit = form.handleSubmit(async (data) => {
    try {
      await onSubmit(data);
    } catch (error) {
      applyServerErrors(form, error);
    }
  });

  const visibleFields = fields.filter((field) => !field.visibleWhen || field.visibleWhen(values));
  const twoColumns = columns === 2;

  return (
    <Box component="form" onSubmit={submit} noValidate sx={sx}>
      {errors.root?.server && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errors.root.server.message}
        </Alert>
      )}

      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: twoColumns ? { xs: '1fr', sm: '1fr 1fr' } : '1fr',
        }}
      >
        {visibleFields.map((field) => (
          <Box
            key={field.name}
            sx={twoColumns && field.colSpan === 2 ? { gridColumn: { sm: '1 / -1' } } : undefined}
          >
            <Controller
              name={field.name}
              control={form.control}
              render={({ field: controller, fieldState }) => (
                <FieldControl
                  config={field}
                  controller={controller}
                  error={fieldState.error?.message}
                />
              )}
            />
          </Box>
        ))}
      </Box>

      <Stack direction="row" spacing={1} sx={{ mt: 3, justifyContent: 'flex-end' }}>
        {onCancel && (
          <Button color="inherit" onClick={onCancel} disabled={busy}>
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="contained"
          loading={busy}
          fullWidth={fullWidthSubmit}
          size={fullWidthSubmit ? 'large' : 'medium'}
        >
          {submitLabel}
        </Button>
      </Stack>
    </Box>
  );
}
