import { Response } from 'express';
import db from '../db/index.js';
import { AuthRequest } from '../middleware/auth.js';

export const createProject = async (req: AuthRequest, res: Response) => {
  const { name, settings } = req.body;
  const teamId = req.params.id || req.body.teamId;
  const user = req.user;

  if (!name || !teamId) {
    return res.status(400).json({ message: 'Project name and teamId are required' });
  }

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === Number(teamId));

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    if (!team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const projects = db.getProjects();
    const newProject = {
      id: Date.now(),
      name,
      teamId: Number(teamId),
      settings: settings || {},
      createdAt: new Date().toISOString()
    };

    projects.push(newProject);
    db.saveProjects(projects);

    res.status(201).json({ project: newProject });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ message: 'Server error during project creation' });
  }
};

export const getProjects = async (req: AuthRequest, res: Response) => {
  const teamId = req.params.id || req.query.teamId;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const teams = db.getTeams();
    const projects = db.getProjects();

    let userProjects;
    if (teamId) {
      const team = teams.find((t: any) => t.id === Number(teamId));
      if (!team) {
        return res.status(404).json({ message: 'Team not found' });
      }
      if (!team.members.includes(user.id)) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      userProjects = projects.filter((p: any) => p.teamId === Number(teamId));
    } else {
      const userTeamIds = teams.filter((t: any) => t.members.includes(user.id)).map((t: any) => t.id);
      userProjects = projects.filter((p: any) => userTeamIds.includes(p.teamId));
    }

    res.json({ projects: userProjects });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ message: 'Server error during fetching projects' });
  }
};

export const getProjectById = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const projects = db.getProjects();
    const project = projects.find((p: any) => p.id === Number(id));

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === project.teamId);

    if (!team || !team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json({ project });
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ message: 'Server error during fetching project' });
  }
};

export const updateProject = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { name, settings } = req.body;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const projects = db.getProjects();
    const projectIndex = projects.findIndex((p: any) => p.id === Number(id));

    if (projectIndex === -1) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const project = projects[projectIndex];
    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === project.teamId);

    if (!team || !team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    projects[projectIndex] = { 
      ...project, 
      name: name !== undefined ? name : project.name, 
      settings: settings !== undefined ? settings : project.settings,
      updatedAt: new Date().toISOString() 
    };
    db.saveProjects(projects);

    res.json({ project: projects[projectIndex] });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ message: 'Server error during project update' });
  }
};

export const deleteProject = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const projects = db.getProjects();
    const project = projects.find((p: any) => p.id === Number(id));

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === project.teamId);

    if (!team || !team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const newProjects = projects.filter((p: any) => p.id !== Number(id));
    db.saveProjects(newProjects);

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ message: 'Server error during project deletion' });
  }
};
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
