import { Router } from 'express';
import { createTeam, getTeams, getTeamById, updateTeam, deleteTeam, addMember, removeMember } from '../controllers/teams.js';
import { createProject, getProjects } from '../controllers/projects.js';
import { authenticate } from '../middleware/auth.js';

const router: Router = Router();

router.use(authenticate);

router.post('/', createTeam);
router.get('/', getTeams);
router.get('/:id', getTeamById);
router.put('/:id', updateTeam);
router.delete('/:id', deleteTeam);
router.post('/:teamId/members', addMember);
router.delete('/:teamId/members/:userId', removeMember);
router.post('/:teamId/projects', createProject);
router.get('/:teamId/projects', getProjects);

export default router;
