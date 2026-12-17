import { describe, expect, it } from 'vitest';
import {
  exerciseCreateSchema,
  exerciseUpdateSchema,
  listQuerySchema,
  loginSchema,
  poseConfigSchema,
  registerSchema,
} from '../src/schemas/index.js';

const squatPose = {
  mode: 'reps',
  joints: ['hip', 'knee', 'ankle'],
  rest: 160,
  peak: 100,
};

describe('auth schemas', () => {
  it('normalises email before validating it', () => {
    const result = loginSchema.parse({ email: '  Coach@Example.COM ', password: 'x' });
    expect(result.email).toBe('coach@example.com');
  });

  it('defaults new accounts to the coach role', () => {
    const result = registerSchema.parse({ name: 'Sam', email: 'sam@x.io', password: 'longenough' });
    expect(result.role).toBe('coach');
  });

  it('rejects short passwords on register', () => {
    const result = registerSchema.safeParse({ name: 'Sam', email: 'sam@x.io', password: 'short' });
    expect(result.success).toBe(false);
  });
});

describe('listQuerySchema', () => {
  it('coerces query-string numbers and applies defaults', () => {
    expect(listQuerySchema.parse({ page: '3' })).toEqual({ page: 3, limit: 20 });
  });

  it('caps the page size', () => {
    expect(listQuerySchema.safeParse({ limit: '1000' }).success).toBe(false);
  });
});

describe('exercise schemas', () => {
  const base = { name: 'Squat', muscleGroups: ['quads'] };

  it('fills defaults on create and turns empty form strings into null', () => {
    const result = exerciseCreateSchema.parse({ ...base, demoVideoUrl: '', cameraView: '' });
    expect(result).toMatchObject({
      tracking: 'manual',
      equipment: 'none',
      description: '',
      cameraView: null,
      demoVideoUrl: null,
      poseConfig: null,
    });
  });

  it('requires a camera view when tracking by camera', () => {
    const result = exerciseCreateSchema.safeParse({ ...base, tracking: 'camera' });
    expect(result.success).toBe(false);
    expect(result.error.issues[0].path).toEqual(['cameraView']);
  });

  it('does not inject defaults into partial updates', () => {
    expect(exerciseUpdateSchema.parse({ name: 'Goblet squat' })).toEqual({ name: 'Goblet squat' });
  });

  it('rejects an empty update', () => {
    expect(exerciseUpdateSchema.safeParse({}).success).toBe(false);
  });
});

describe('poseConfigSchema', () => {
  it('accepts a reps config and fills engine defaults', () => {
    const result = poseConfigSchema.parse(squatPose);
    expect(result).toMatchObject({ side: 'most_visible', minVisibility: 0.5, formRules: [] });
    expect(result.minRepMs).toBeGreaterThan(0);
  });

  it('rejects rest and peak angles too close together to count reliably', () => {
    expect(poseConfigSchema.safeParse({ ...squatPose, peak: 150 }).success).toBe(false);
  });

  it('accepts a hold config with a valid range', () => {
    const plank = { mode: 'hold', joints: ['shoulder', 'hip', 'ankle'], min: 160 };
    expect(poseConfigSchema.safeParse(plank).success).toBe(true);
  });

  it('rejects a form rule with no bound', () => {
    const config = {
      ...squatPose,
      formRules: [{ id: 'chest_up', joints: ['shoulder', 'hip', 'knee'], cue: 'Chest up' }],
    };
    expect(poseConfigSchema.safeParse(config).success).toBe(false);
  });

  it('rejects unknown joints', () => {
    expect(
      poseConfigSchema.safeParse({ ...squatPose, joints: ['hip', 'knee', 'toe'] }).success,
    ).toBe(false);
  });
});
