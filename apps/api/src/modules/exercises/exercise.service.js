import { createCrudService } from '#core/db/createCrudService.js';
import { Exercise } from './exercise.model.js';

export const exerciseService = createCrudService(Exercise, {
  resourceName: 'Exercise',
  searchFields: ['name', 'description'],
  sortable: ['name', 'equipment', 'tracking'],
  defaultSort: 'name',
});
