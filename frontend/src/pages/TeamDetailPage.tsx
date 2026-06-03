import { useState, useEffect, type FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTeam, type Team } from '../api/teams';
import { getProjects, createProject, type Project } from '../api/projects';

export default function TeamDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [team, setTeam] = useState<Team | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([getTeam(id), getProjects(id)])
      .then(([teamData, projectsData]) => {
        setTeam(teamData);
        setProjects(projectsData);
      })
      .catch((err) => setError(err.message || 'Failed to load team'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !id) return;
    setCreating(true);
    try {
      const project = await createProject(id, newName.trim(), newDesc.trim() || undefined);
      setProjects((prev) => [...prev, project]);
      setNewName('');
      setNewDesc('');
      setShowCreate(false);
    } catch (err: any) {
      setError(err.message || 'Failed to create project');
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return (
      <div className="page-loading">
        <div className="spinner" />
        <p>Loading team...</p>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="page-loading">
        <p>Team not found.</p>
        <Link to="/teams">← Back to teams</Link>
      </div>
    );
  }

  return (
    <div className="team-detail-page">
      <Link to="/teams" className="back-link">← Back to teams</Link>

      <div className="page-header">
        <h1>{team.name}</h1>
        <button className="btn-primary btn-sm" onClick={() => setShowCreate(true)}>
          + New Project
        </button>
      </div>

      <p className="card-meta" style={{ marginBottom: '1.5rem' }}>
        {team.members.length} member{team.members.length !== 1 ? 's' : ''} · Created {new Date(team.createdAt).toLocaleDateString()}
      </p>

      {error && <div className="error-banner">{error}</div>}

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create Project</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label htmlFor="project-name">Project Name</label>
                <input
                  id="project-name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="My project"
                  required
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label htmlFor="project-desc">Description (optional)</label>
                <textarea
                  id="project-desc"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="What is this project about?"
                  rows={3}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowCreate(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={creating}>
                  {creating ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <h2 className="section-title">Projects</h2>

      {projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects in this team yet.</p>
          <button className="btn-primary" onClick={() => setShowCreate(true)}>
            Create the first project
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {projects.map((project) => (
            <Link to={`/projects/${project.id}`} key={project.id} className="card card-link">
              <h3>{project.name}</h3>
              {project.settings?.description && <p className="card-desc">{project.settings.description}</p>}
              <p className="card-meta">Created {new Date(project.createdAt).toLocaleDateString()}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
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
