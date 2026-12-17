import Typography from '@mui/material/Typography';
import { loginSchema } from '@ufit/shared/schemas';
import { DynamicForm } from '@/components/form';
import { ROUTES } from '@/config/routes';
import { AuthFooterLink } from '../components/AuthFooterLink';
import { loginDefaults, loginFields } from '../config/authForms';
import { useLogin } from '../hooks/useAuthMutations';

export default function LoginPage() {
  const login = useLogin();

  return (
    <>
      <Typography variant="h5" component="h1">
        Sign in
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        Welcome back. Sign in to see today&apos;s plan.
      </Typography>

      <DynamicForm
        sx={{ mt: 3 }}
        fields={loginFields}
        schema={loginSchema}
        defaultValues={loginDefaults}
        onSubmit={login.mutateAsync}
        isSubmitting={login.isPending}
        submitLabel="Sign in"
        fullWidthSubmit
      />

      <AuthFooterLink prompt="New to UFit?" to={ROUTES.REGISTER} label="Create an account" />
    </>
  );
}
