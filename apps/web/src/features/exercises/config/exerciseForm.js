import { CAMERA_VIEWS, EQUIPMENT, MUSCLE_GROUPS, TRACKING_MODES } from '@ufit/shared/constants';
import { toOptions } from '@/lib/format';

export const TRACKING_OPTIONS = [
  { value: TRACKING_MODES.MANUAL, label: 'Manual log' },
  { value: TRACKING_MODES.CAMERA, label: 'Camera (AI)' },
];

export const MUSCLE_GROUP_OPTIONS = toOptions(MUSCLE_GROUPS);

const CAMERA_VIEW_OPTIONS = [
  { value: CAMERA_VIEWS.SIDE, label: 'Side view' },
  { value: CAMERA_VIEWS.FRONT, label: 'Front view' },
];

/** @type {import('@/components/form/DynamicForm').FieldConfig[]} */
export const exerciseFormFields = [
  {
    name: 'name',
    label: 'Name',
    type: 'text',
    placeholder: 'e.g. Goblet squat',
    required: true,
    colSpan: 2,
  },
  {
    name: 'description',
    label: 'Instructions',
    type: 'textarea',
    placeholder: 'How to do it with good form',
    colSpan: 2,
  },
  {
    name: 'muscleGroups',
    label: 'Muscle groups',
    type: 'checkbox-group',
    options: MUSCLE_GROUP_OPTIONS,
    required: true,
    colSpan: 2,
  },
  { name: 'equipment', label: 'Equipment', type: 'select', options: toOptions(EQUIPMENT) },
  { name: 'tracking', label: 'Tracking', type: 'select', options: TRACKING_OPTIONS },
  {
    name: 'cameraView',
    label: 'Phone position',
    type: 'select',
    options: CAMERA_VIEW_OPTIONS,
    hint: 'Where the client props the phone during the set',
    required: true,
    colSpan: 2,
    visibleWhen: (values) => values.tracking === TRACKING_MODES.CAMERA,
  },
  {
    name: 'demoVideoUrl',
    label: 'Demo video link',
    type: 'url',
    placeholder: 'https://',
    colSpan: 2,
  },
];

/** API exercise (or nothing, for a new one) → form values. */
export const toExerciseFormValues = (exercise) => ({
  name: exercise?.name ?? '',
  description: exercise?.description ?? '',
  muscleGroups: exercise?.muscleGroups ?? [],
  equipment: exercise?.equipment ?? 'none',
  tracking: exercise?.tracking ?? TRACKING_MODES.MANUAL,
  cameraView: exercise?.cameraView ?? '',
  demoVideoUrl: exercise?.demoVideoUrl ?? '',
});
