import Typography from '@mui/material/Typography';
import { registerSchema } from '@ufit/shared/schemas';
import { DynamicForm } from '@/components/form';
import { ROUTES } from '@/config/routes';
import { AuthFooterLink } from '../components/AuthFooterLink';
import { registerDefaults, registerFields } from '../config/authForms';
import { useRegister } from '../hooks/useAuthMutations';

export default function RegisterPage() {
  const register = useRegister();

  return (
    <>
      <Typography variant="h5" component="h1">
        Create your account
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        Plan workouts as a coach, or follow one as a client.
      </Typography>

      <DynamicForm
        sx={{ mt: 3 }}
        fields={registerFields}
        schema={registerSchema}
        defaultValues={registerDefaults}
        onSubmit={register.mutateAsync}
        isSubmitting={register.isPending}
        submitLabel="Create account"
        fullWidthSubmit
      />

      <AuthFooterLink prompt="Already have an account?" to={ROUTES.LOGIN} label="Sign in" />
    </>
  );
}
