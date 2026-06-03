import { useState, useEffect, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { getTeams, createTeam, type Team } from '../api/teams';

export default function TeamsListPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    getTeams()
      .then(setTeams)
      .catch((err) => setError(err.message || 'Failed to load teams'))
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const team = await createTeam(newName.trim());
      setTeams((prev) => [...prev, team]);
      setNewName('');
      setShowCreate(false);
    } catch (err: any) {
      setError(err.message || 'Failed to create team');
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return (
      <div className="page-loading">
        <div className="spinner" />
        <p>Loading teams...</p>
      </div>
    );
  }

  return (
    <div className="teams-page">
      <div className="page-header">
        <h1>Teams</h1>
        <button className="btn-primary btn-sm" onClick={() => setShowCreate(true)}>
          + New Team
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create Team</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label htmlFor="team-name">Team Name</label>
                <input
                  id="team-name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="My team"
                  required
                  autoFocus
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

      {teams.length === 0 ? (
        <div className="empty-state">
          <p>You don't have any teams yet.</p>
          <button className="btn-primary" onClick={() => setShowCreate(true)}>
            Create your first team
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {teams.map((team) => (
            <Link to={`/teams/${team.id}`} key={team.id} className="card card-link">
              <h3>{team.name}</h3>
              <p className="card-meta">{team.members.length} member{team.members.length !== 1 ? 's' : ''}</p>
              <p className="card-meta">Created {new Date(team.createdAt).toLocaleDateString()}</p>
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
