import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { articleAPI } from '../../services/api';

const AdminDashboard = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [pendingArticles, setPendingArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPendingArticles = async () => {
      try {
        const res = await articleAPI.getAll({ status: 'pending', limit: 10 });
        setPendingArticles(res.data.articles);
      } catch (err) {
        console.error('Error fetching articles:', err);
      } finally {
        setLoading(false);
      }
    };

    if (isAdmin) {
      fetchPendingArticles();
    } else {
      setLoading(false);
    }
  }, [isAdmin]);

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/" replace />;
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ marginBottom: '2rem', color: '#2c3e50' }}>Admin Dashboard</h1>

      {/* Quick Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={{
          background: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <h3 style={{ fontSize: '2rem', color: '#f39c12' }}>{pendingArticles.length}</h3>
          <p style={{ color: '#666' }}>Pending Reviews</p>
        </div>
        <div style={{
          background: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <h3 style={{ fontSize: '2rem', color: '#3498db' }}>0</h3>
          <p style={{ color: '#666' }}>Total Users</p>
        </div>
        <div style={{
          background: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <h3 style={{ fontSize: '2rem', color: '#27ae60' }}>0</h3>
          <p style={{ color: '#666' }}>Total Categories</p>
        </div>
      </div>

      {/* Pending Articles */}
      <div style={{
        background: '#fff',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid #eee',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ color: '#2c3e50' }}>Pending Articles</h2>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : pendingArticles.length > 0 ? (
          <div style={{ padding: '1rem' }}>
            {pendingArticles.map((article) => (
              <div
                key={article.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  borderBottom: '1px solid #eee'
                }}
              >
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '0.5rem' }}>{article.title}</h4>
                  <p style={{ color: '#888', fontSize: '0.9rem' }}>
                    By {article.author?.name} • {formatDate(article.createdAt)}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary" style={{ fontSize: '0.85rem' }}>
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ padding: '3rem', textAlign: 'center' }}>
            <p style={{ color: '#666' }}>No pending articles to review.</p>
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1rem',
        marginTop: '2rem'
      }}>
        <div style={{
          background: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>User Management</h3>
          <p style={{ color: '#666', marginBottom: '1rem' }}>
            Manage user accounts and roles
          </p>
          <button className="btn btn-secondary">Manage Users</button>
        </div>
        <div style={{
          background: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Category Management</h3>
          <p style={{ color: '#666', marginBottom: '1rem' }}>
            Add, edit, or remove categories
          </p>
          <button className="btn btn-secondary">Manage Categories</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
