import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbDir = path.join(__dirname, '../../data');
const usersPath = path.join(dbDir, 'users.json');
const teamsPath = path.join(dbDir, 'teams.json');
const projectsPath = path.join(dbDir, 'projects.json');

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const ensureFile = (filePath: string, defaultData: any) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData));
  }
};

ensureFile(usersPath, []);
ensureFile(teamsPath, []);
ensureFile(projectsPath, []);

export const getUsers = () => JSON.parse(fs.readFileSync(usersPath, 'utf8'));
export const saveUsers = (users: any[]) => fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

export const getTeams = () => JSON.parse(fs.readFileSync(teamsPath, 'utf8'));
export const saveTeams = (teams: any[]) => fs.writeFileSync(teamsPath, JSON.stringify(teams, null, 2));

export const getProjects = () => JSON.parse(fs.readFileSync(projectsPath, 'utf8'));
export const saveProjects = (projects: any[]) => fs.writeFileSync(projectsPath, JSON.stringify(projects, null, 2));

export default { 
  getUsers, saveUsers,
  getTeams, saveTeams,
  getProjects, saveProjects
};
