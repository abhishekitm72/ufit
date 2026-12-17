import { createResourceApi } from '@/services/http/createResourceApi';
import { createResourceHooks } from '@/services/query/createResourceHooks';

export const {
  useList: useExerciseList,
  useCreate: useCreateExercise,
  useUpdate: useUpdateExercise,
  useRemove: useRemoveExercise,
} = createResourceHooks('exercises', createResourceApi('/exercises'));
