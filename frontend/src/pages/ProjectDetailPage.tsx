import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProject, type Project } from '../api/projects';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getProject(id)
      .then(setProject)
      .catch((err) => setError(err.message || 'Failed to load project'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="page-loading">
        <div className="spinner" />
        <p>Loading project...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="page-loading">
        <p>{error || 'Project not found.'}</p>
        <Link to="/teams">← Back to teams</Link>
      </div>
    );
  }

  return (
    <div className="project-detail-page">
      <Link to={`/teams/${project.teamId}`} className="back-link">← Back to team</Link>

      <div className="page-header">
        <h1>{project.name}</h1>
      </div>

      <div className="project-info card">
        <div className="info-row">
          <span className="info-label">Description</span>
          <span className="info-value">{project.settings?.description || 'No description'}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Created</span>
          <span className="info-value">{new Date(project.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Team ID</span>
          <span className="info-value">{project.teamId}</span>
        </div>
      </div>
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
