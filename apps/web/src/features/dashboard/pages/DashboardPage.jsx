import { Link as RouterLink } from 'react-router';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import { ROLES } from '@ufit/shared/constants';
import { EmptyState } from '@/components/feedback';
import { PageHeader } from '@/components/layout';
import { ROUTES } from '@/config/routes';
import { firstName } from '@/lib/format';
import { useAuthStore } from '@/features/auth';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const isCoach = user.role === ROLES.COACH;

  return (
    <>
      <PageHeader
        title={`Welcome, ${firstName(user.name)}`}
        description={
          isCoach
            ? 'Build your exercise library, then plan workouts for your clients.'
            : 'Workouts your coach assigns will show up here.'
        }
      />

      <Card>
        {isCoach ? (
          <EmptyState
            icon={FitnessCenterIcon}
            title="Start with your exercise library"
            description="Browse the shared UFit exercises or add your own, then build workouts from them."
            action={
              <Button component={RouterLink} to={ROUTES.EXERCISES} variant="contained">
                Open exercise library
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={EventAvailableIcon}
            title="No workouts yet"
            description="When your coach assigns a workout, you'll see it here with everything you need to do it."
          />
        )}
      </Card>
    </>
  );
}
