import { exerciseCreateSchema, exerciseUpdateSchema } from '@ufit/shared/schemas';
import { AppDialog } from '@/components/dialogs';
import { DynamicForm } from '@/components/form';
import { exerciseFormFields, toExerciseFormValues } from '../config/exerciseForm';

/**
 * Add or edit an exercise. Pass `exercise` to edit; null to add.
 * @param {{ open: boolean, exercise: object | null, onClose: () => void, onSubmit: (values: object) => Promise<unknown>, isSubmitting: boolean }} props
 */
export function ExerciseFormDialog({ open, exercise, onClose, onSubmit, isSubmitting }) {
  const isEdit = Boolean(exercise);

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit exercise' : 'Add exercise'}
      maxWidth="md"
    >
      <DynamicForm
        // a different exercise must start a fresh form, even if the dialog never unmounted
        key={exercise?.id ?? 'new'}
        fields={exerciseFormFields}
        schema={isEdit ? exerciseUpdateSchema : exerciseCreateSchema}
        defaultValues={toExerciseFormValues(exercise)}
        onSubmit={onSubmit}
        onCancel={onClose}
        isSubmitting={isSubmitting}
        submitLabel={isEdit ? 'Save changes' : 'Add exercise'}
        columns={2}
      />
    </AppDialog>
  );
}
