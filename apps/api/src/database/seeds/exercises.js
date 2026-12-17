/**
 * Global exercise library (owner: null), with pose configs for camera tracking.
 * Angles are starting points: tune them against recorded sessions.
 */
export const globalExercises = [
  {
    name: 'Bodyweight squat',
    description: 'Feet shoulder-width apart, sit back until thighs are parallel, stand tall.',
    muscleGroups: ['quads', 'glutes', 'lower_body'],
    equipment: 'none',
    tracking: 'camera',
    cameraView: 'side',
    poseConfig: {
      mode: 'reps',
      joints: ['hip', 'knee', 'ankle'],
      rest: 160,
      peak: 100,
      minRepMs: 800,
      formRules: [
        {
          id: 'chest_up',
          joints: ['shoulder', 'hip', 'knee'],
          min: 50,
          atPhase: 'peak',
          cue: 'Keep your chest up',
        },
      ],
    },
  },
  {
    name: 'Push-up',
    description: 'Hands under shoulders, body in one line, lower until elbows reach 90°.',
    muscleGroups: ['chest', 'triceps', 'push', 'upper_body'],
    equipment: 'none',
    tracking: 'camera',
    cameraView: 'side',
    poseConfig: {
      mode: 'reps',
      joints: ['shoulder', 'elbow', 'wrist'],
      rest: 155,
      peak: 95,
      minRepMs: 700,
      formRules: [
        {
          id: 'body_line',
          joints: ['shoulder', 'hip', 'ankle'],
          min: 160,
          atPhase: 'any',
          cue: 'Keep your hips in line',
        },
      ],
    },
  },
  {
    name: 'Forward lunge',
    description: 'Step forward and lower until both knees are near 90°, then push back.',
    muscleGroups: ['quads', 'glutes', 'legs'],
    equipment: 'none',
    tracking: 'camera',
    cameraView: 'side',
    poseConfig: {
      mode: 'reps',
      joints: ['hip', 'knee', 'ankle'],
      rest: 160,
      peak: 105,
      minRepMs: 900,
      formRules: [],
    },
  },
  {
    name: 'Jumping jack',
    description: 'Jump feet out while raising arms overhead, then return.',
    muscleGroups: ['shoulders', 'calves', 'upper_body', 'lower_body'],
    equipment: 'none',
    tracking: 'camera',
    cameraView: 'front',
    poseConfig: {
      mode: 'reps',
      joints: ['hip', 'shoulder', 'wrist'],
      rest: 40,
      peak: 140,
      minRepMs: 400,
      formRules: [],
    },
  },
  {
    name: 'Plank',
    description: 'Forearms on the floor, body straight from shoulders to heels.',
    muscleGroups: ['core', 'abs'],
    equipment: 'none',
    tracking: 'camera',
    cameraView: 'side',
    poseConfig: {
      mode: 'hold',
      joints: ['shoulder', 'hip', 'ankle'],
      min: 160,
      formRules: [],
    },
  },
  {
    name: 'Dumbbell bench press',
    description: 'Lying movements track poorly on camera; log reps by hand.',
    muscleGroups: ['chest', 'triceps', 'push'],
    equipment: 'dumbbell',
    tracking: 'manual',
  },
];
