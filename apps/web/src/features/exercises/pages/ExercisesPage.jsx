import { useState } from 'react';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import AddIcon from '@mui/icons-material/Add';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import { PAGINATION } from '@ufit/shared/constants';
import { DataTable } from '@/components/data-display';
import { ConfirmDialog } from '@/components/dialogs';
import { EmptyState, QueryState } from '@/components/feedback';
import { PageHeader } from '@/components/layout';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useDialogState } from '@/hooks/useDialogState';
import { toast } from '@/lib/toast';
import { useAuthStore } from '@/features/auth';
import {
  useCreateExercise,
  useExerciseList,
  useRemoveExercise,
  useUpdateExercise,
} from '../api/exercisesApi';
import { ExerciseFilters } from '../components/ExerciseFilters';
import { ExerciseFormDialog } from '../components/ExerciseFormDialog';
import { getExerciseColumns } from '../config/exerciseColumns';

const INITIAL_FILTERS = { search: '', tracking: '', muscleGroup: '' };

export default function ExercisesPage() {
  const currentUserId = useAuthStore((state) => state.user.id);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const editor = useDialogState(); // item: the exercise being edited, null when adding
  const deletion = useDialogState(); // item: the exercise to delete

  const search = useDebouncedValue(filters.search.trim(), 300);
  const query = useExerciseList({
    page,
    limit: PAGINATION.DEFAULT_LIMIT,
    search: search || undefined,
    tracking: filters.tracking || undefined,
    muscleGroup: filters.muscleGroup || undefined,
  });

  const createExercise = useCreateExercise({
    onSuccess: () => {
      toast.success('Exercise added');
      editor.close();
    },
  });
  const updateExercise = useUpdateExercise({
    onSuccess: () => {
      toast.success('Changes saved');
      editor.close();
    },
  });
  const removeExercise = useRemoveExercise({
    onSuccess: () => {
      toast.success('Exercise deleted');
      deletion.close();
    },
    onError: (error) => toast.error(error.message),
  });

  const changeFilter = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);
  };

  const saveExercise = (values) =>
    editor.item
      ? updateExercise.mutateAsync({ id: editor.item.id, data: values })
      : createExercise.mutateAsync(values);

  const columns = getExerciseColumns({
    currentUserId,
    onEdit: editor.openWith,
    onDelete: deletion.openWith,
  });
  const rows = query.data?.items ?? [];

  return (
    <>
      <PageHeader
        title="Exercise library"
        description="The shared UFit library plus the exercises you create. Camera-tracked ones count reps automatically."
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => editor.openWith(null)}>
            Add exercise
          </Button>
        }
      />

      <ExerciseFilters values={filters} onChange={changeFilter} />

      <QueryState
        query={query}
        isEmpty={rows.length === 0}
        empty={
          <Card>
            <EmptyState
              icon={FitnessCenterIcon}
              title="No exercises found"
              description="Try another search, clear the filters, or add your own exercise."
            />
          </Card>
        }
      >
        <DataTable
          label="Exercises"
          columns={columns}
          rows={rows}
          page={page}
          totalPages={query.data?.meta.totalPages}
          onPageChange={setPage}
        />
      </QueryState>

      <ExerciseFormDialog
        open={editor.open}
        exercise={editor.item}
        onClose={editor.close}
        onSubmit={saveExercise}
        isSubmitting={createExercise.isPending || updateExercise.isPending}
      />

      <ConfirmDialog
        open={deletion.open}
        title="Delete exercise?"
        message={`"${deletion.item?.name}" will be removed from your library. Workouts that already use it keep their copy.`}
        confirmLabel="Delete"
        onConfirm={() => removeExercise.mutate(deletion.item.id)}
        onClose={deletion.close}
        isLoading={removeExercise.isPending}
      />
    </>
  );
}
