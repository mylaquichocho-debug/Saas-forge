import { Response } from 'express';
import db from '../db/index.js';
import { AuthRequest } from '../middleware/auth.js';

export const createTeam = async (req: AuthRequest, res: Response) => {
  const { name } = req.body;
  const user = req.user;

  if (!name) {
    return res.status(400).json({ message: 'Team name is required' });
  }

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const teams = db.getTeams();
    const newTeam = {
      id: Date.now(),
      name,
      ownerId: user.id,
      members: [user.id],
      createdAt: new Date().toISOString()
    };

    teams.push(newTeam);
    db.saveTeams(teams);

    res.status(201).json({ team: newTeam });
  } catch (error) {
    console.error('Create team error:', error);
    res.status(500).json({ message: 'Server error during team creation' });
  }
};

export const getTeams = async (req: AuthRequest, res: Response) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const teams = db.getTeams();
    const userTeams = teams.filter((t: any) => t.members.includes(user.id));
    res.json({ teams: userTeams });
  } catch (error) {
    console.error('Get teams error:', error);
    res.status(500).json({ message: 'Server error during fetching teams' });
  }
};

export const getTeamById = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === Number(id));

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    if (!team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json({ team });
  } catch (error) {
    console.error('Get team error:', error);
    res.status(500).json({ message: 'Server error during fetching team' });
  }
};

export const updateTeam = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const teams = db.getTeams();
    const teamIndex = teams.findIndex((t: any) => t.id === Number(id));

    if (teamIndex === -1) {
      return res.status(404).json({ message: 'Team not found' });
    }

    const team = teams[teamIndex];
    if (team.ownerId !== user.id) {
      return res.status(403).json({ message: 'Only the owner can update the team' });
    }

    teams[teamIndex] = { ...team, name, updatedAt: new Date().toISOString() };
    db.saveTeams(teams);

    res.json({ team: teams[teamIndex] });
  } catch (error) {
    console.error('Update team error:', error);
    res.status(500).json({ message: 'Server error during team update' });
  }
};

export const deleteTeam = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === Number(id));

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    if (team.ownerId !== user.id) {
      return res.status(403).json({ message: 'Only the owner can delete the team' });
    }

    const newTeams = teams.filter((t: any) => t.id !== Number(id));
    db.saveTeams(newTeams);

    // Also delete projects associated with this team
    const projects = db.getProjects();
    const remainingProjects = projects.filter((p: any) => p.teamId !== Number(id));
    db.saveProjects(remainingProjects);

    res.json({ message: 'Team deleted successfully' });
  } catch (error) {
    console.error('Delete team error:', error);
    res.status(500).json({ message: 'Server error during team deletion' });
  }
};

export const addMember = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { userId } = req.body;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (!userId) {
    return res.status(400).json({ message: 'userId is required' });
  }

  try {
    const teams = db.getTeams();
    const teamIndex = teams.findIndex((t: any) => t.id === Number(id));

    if (teamIndex === -1) {
      return res.status(404).json({ message: 'Team not found' });
    }

    const team = teams[teamIndex];
    if (team.ownerId !== user.id) {
      return res.status(403).json({ message: 'Only the owner can add members' });
    }

    if (team.members.includes(userId)) {
      return res.status(400).json({ message: 'User is already a member' });
    }

    team.members.push(userId);
    db.saveTeams(teams);

    res.json({ team });
  } catch (error) {
    console.error('Add member error:', error);
    res.status(500).json({ message: 'Server error during adding member' });
  }
};

export const removeMember = async (req: AuthRequest, res: Response) => {
  const { id, userId } = req.params;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const teams = db.getTeams();
    const teamIndex = teams.findIndex((t: any) => t.id === Number(id));

    if (teamIndex === -1) {
      return res.status(404).json({ message: 'Team not found' });
    }

    const team = teams[teamIndex];
    if (team.ownerId !== user.id && user.id !== Number(userId)) {
      return res.status(403).json({ message: 'Only the owner can remove members, or users can remove themselves' });
    }

    if (team.ownerId === Number(userId)) {
      return res.status(400).json({ message: 'Owner cannot be removed from the team' });
    }

    team.members = team.members.filter((m: any) => m !== Number(userId));
    db.saveTeams(teams);

    res.json({ team });
  } catch (error) {
    console.error('Remove member error:', error);
    res.status(500).json({ message: 'Server error during removing member' });
  }
};
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
