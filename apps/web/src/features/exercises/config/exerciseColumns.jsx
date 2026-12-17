import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { TRACKING_MODES } from '@ufit/shared/constants';
import { humanize } from '@/lib/format';

/**
 * Column config for the exercise table. Exercises from the shared library
 * (no owner) are read-only, so they get no edit or delete actions.
 *
 * @param {{ currentUserId: string, onEdit: (exercise: object) => void, onDelete: (exercise: object) => void }} handlers
 * @returns {import('@/components/data-display/DataTable').Column[]}
 */
export function getExerciseColumns({ currentUserId, onEdit, onDelete }) {
  return [
    {
      key: 'name',
      header: 'Name',
      render: (exercise) => (
        <>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {exercise.name}
          </Typography>
          {!exercise.owner && (
            <Typography variant="caption" color="text.secondary">
              UFit library
            </Typography>
          )}
        </>
      ),
    },
    {
      key: 'muscleGroups',
      header: 'Muscle groups',
      hideBelow: 'sm',
      render: (exercise) => (
        <Stack direction="row" useFlexGap spacing={0.5} sx={{ flexWrap: 'wrap' }}>
          {exercise.muscleGroups.map((group) => (
            <Chip key={group} label={humanize(group)} />
          ))}
        </Stack>
      ),
    },
    {
      key: 'equipment',
      header: 'Equipment',
      hideBelow: 'md',
      sx: { color: 'text.secondary', whiteSpace: 'nowrap' },
      render: (exercise) => humanize(exercise.equipment),
    },
    {
      key: 'tracking',
      header: 'Tracking',
      render: (exercise) =>
        exercise.tracking === TRACKING_MODES.CAMERA ? (
          <Chip
            icon={<CameraAltOutlinedIcon />}
            label={`Camera · ${humanize(exercise.cameraView)}`}
            color="primary"
            variant="outlined"
          />
        ) : (
          <Chip label="Manual" variant="outlined" />
        ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      sx: { whiteSpace: 'nowrap' },
      render: (exercise) =>
        exercise.owner === currentUserId && (
          <>
            <Tooltip title="Edit">
              <IconButton aria-label={`Edit ${exercise.name}`} onClick={() => onEdit(exercise)}>
                <EditOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton aria-label={`Delete ${exercise.name}`} onClick={() => onDelete(exercise)}>
                <DeleteOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </>
        ),
    },
  ];
}
