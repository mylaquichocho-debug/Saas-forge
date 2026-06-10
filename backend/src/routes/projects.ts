import { Router } from 'express';
import { createProject, getProjects, getProjectById, updateProject, deleteProject } from '../controllers/projects.js';
import { createTask, getTasks } from '../controllers/tasks.js';
import { authenticate } from '../middleware/auth.js';

const router: Router = Router();

router.use(authenticate);

router.post('/', createProject);
router.get('/', getProjects);
router.get('/:id', getProjectById);
router.patch('/:id', updateProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

router.get('/:projectId/tasks', getTasks);
router.post('/:projectId/tasks', createTask);

export default router;
