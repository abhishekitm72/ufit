import { ROLES } from '@ufit/shared/constants';

const emailField = {
  name: 'email',
  label: 'Email',
  type: 'email',
  autoComplete: 'email',
  placeholder: 'you@example.com',
};

export const loginFields = [
  emailField,
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
];

export const loginDefaults = { email: '', password: '' };

export const registerFields = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  emailField,
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'new-password',
    hint: 'At least 8 characters',
  },
  {
    name: 'role',
    label: 'I am a',
    type: 'select',
    options: [
      { value: ROLES.COACH, label: 'Coach' },
      { value: ROLES.CLIENT, label: 'Client' },
    ],
  },
];

export const registerDefaults = { name: '', email: '', password: '', role: ROLES.COACH };
