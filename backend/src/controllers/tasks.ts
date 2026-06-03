import { Response } from 'express';
import db from '../db/index.js';
import { AuthRequest } from '../middleware/auth.js';

export const createTask = async (req: AuthRequest, res: Response) => {
  const { title, description, status } = req.body;
  const projectId = req.params.projectId || req.body.projectId;
  const user = req.user;

  if (!title || !projectId) {
    return res.status(400).json({ message: 'Task title and projectId are required' });
  }

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const projects = db.getProjects();
    const project = projects.find((p: any) => p.id === Number(projectId));

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === project.teamId);

    if (!team || !team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const tasks = db.getTasks();
    const newTask = {
      id: Date.now(),
      title,
      description: description || '',
      projectId: Number(projectId),
      status: status || 'todo',
      creatorId: user.id,
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    db.saveTasks(tasks);

    res.status(201).json({ task: newTask });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Server error during task creation' });
  }
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  const projectId = req.params.projectId || req.query.projectId;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const tasks = db.getTasks();
    const projects = db.getProjects();
    const teams = db.getTeams();

    let userTasks;
    if (projectId) {
      const project = projects.find((p: any) => p.id === Number(projectId));
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      const team = teams.find((t: any) => t.id === project.teamId);
      if (!team || !team.members.includes(user.id)) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      userTasks = tasks.filter((t: any) => t.projectId === Number(projectId));
    } else {
      // Return all tasks from all projects the user has access to
      const userTeamIds = teams.filter((t: any) => t.members.includes(user.id)).map((t: any) => t.id);
      const userProjectIds = projects.filter((p: any) => userTeamIds.includes(p.teamId)).map((p: any) => p.id);
      userTasks = tasks.filter((t: any) => userProjectIds.includes(t.projectId));
    }

    res.json({ tasks: userTasks });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Server error during fetching tasks' });
  }
};

export const getTaskById = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const tasks = db.getTasks();
    const task = tasks.find((t: any) => t.id === Number(id));

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const projects = db.getProjects();
    const project = projects.find((p: any) => p.id === task.projectId);
    
    if (!project) {
        return res.status(404).json({ message: 'Project associated with task not found' });
    }

    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === project.teamId);

    if (!team || !team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json({ task });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ message: 'Server error during fetching task' });
  }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { title, description, status } = req.body;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const tasks = db.getTasks();
    const taskIndex = tasks.findIndex((t: any) => t.id === Number(id));

    if (taskIndex === -1) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const task = tasks[taskIndex];
    const projects = db.getProjects();
    const project = projects.find((p: any) => p.id === task.projectId);
    
    if (!project) {
        return res.status(404).json({ message: 'Project associated with task not found' });
    }

    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === project.teamId);

    if (!team || !team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    tasks[taskIndex] = { 
      ...task, 
      title: title !== undefined ? title : task.title,
      description: description !== undefined ? description : task.description,
      status: status !== undefined ? status : task.status,
      updatedAt: new Date().toISOString() 
    };
    db.saveTasks(tasks);

    res.json({ task: tasks[taskIndex] });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Server error during task update' });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const tasks = db.getTasks();
    const task = tasks.find((t: any) => t.id === Number(id));

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const projects = db.getProjects();
    const project = projects.find((p: any) => p.id === task.projectId);
    
    if (!project) {
        return res.status(404).json({ message: 'Project associated with task not found' });
    }

    const teams = db.getTeams();
    const team = teams.find((t: any) => t.id === project.teamId);

    if (!team || !team.members.includes(user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const newTasks = tasks.filter((t: any) => t.id !== Number(id));
    db.saveTasks(newTasks);

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Server error during task deletion' });
  }
};
