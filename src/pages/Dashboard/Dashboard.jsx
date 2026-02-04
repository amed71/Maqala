import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { articleAPI, categoryAPI } from '../../services/api';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [articlesRes, categoriesRes] = await Promise.all([
          articleAPI.getMyArticles(),
          categoryAPI.getAll()
        ]);
        setArticles(articlesRes.data.articles);
        setCategories(categoriesRes.data.categories);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      const res = await categoryAPI.create(newCategory);
      setCategories([...categories, res.data.category]);
      setNewCategory({ name: '', description: '' });
      setShowCategoryModal(false);
    } catch (err) {
      alert('Failed to create category');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  };

  const statCardStyle = {
    background: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
  };

  const cardStyle = {
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={headerStyle}>
        <div>
          <h1 style={{ color: '#2c3e50' }}>Dashboard</h1>
          <p style={{ color: '#666' }}>Welcome back, {user?.name}!</p>
        </div>
        <Link to="/dashboard/create" className="btn btn-primary">
          + New Article
        </Link>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={statCardStyle}>
          <h3 style={{ fontSize: '2rem', color: '#3498db' }}>{articles.length}</h3>
          <p style={{ color: '#666' }}>Total Articles</p>
        </div>
        <div style={statCardStyle}>
          <h3 style={{ fontSize: '2rem', color: '#27ae60' }}>
            {articles.filter(a => a.status === 'published').length}
          </h3>
          <p style={{ color: '#666' }}>Published</p>
        </div>
        <div style={statCardStyle}>
          <h3 style={{ fontSize: '2rem', color: '#f39c12' }}>
            {articles.filter(a => a.status === 'pending').length}
          </h3>
          <p style={{ color: '#666' }}>Pending Review</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Articles List */}
        <div style={cardStyle}>
          <div style={{
            padding: '1.5rem',
            borderBottom: '1px solid #eee',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h2 style={{ color: '#2c3e50' }}>My Articles</h2>
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : articles.length > 0 ? (
            <div style={{ padding: '1rem', maxHeight: '400px', overflowY: 'auto' }}>
              {articles.map((article) => (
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
                    <Link
                      to={`/article/${article.slug}`}
                      style={{
                        fontWeight: '600',
                        color: '#2c3e50',
                        fontSize: '1rem'
                      }}
                    >
                      {article.title}
                    </Link>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                      <span style={{
                        padding: '0.2rem 0.5rem',
                        background: article.status === 'published' ? '#dcfce7' : '#fef3c7',
                        color: article.status === 'published' ? '#16a34a' : '#d97706',
                        borderRadius: '4px',
                        fontSize: '0.75rem'
                      }}>
                        {article.status}
                      </span>
                      <span style={{ color: '#888', fontSize: '0.8rem' }}>
                        {formatDate(article.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                You haven't written any articles yet.
              </p>
              <Link to="/dashboard/create" className="btn btn-primary">
                Write Your First Article
              </Link>
            </div>
          )}
        </div>

        {/* Categories */}
        <div style={cardStyle}>
          <div style={{
            padding: '1.5rem',
            borderBottom: '1px solid #eee',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h2 style={{ color: '#2c3e50' }}>Categories</h2>
            <button
              onClick={() => setShowCategoryModal(true)}
              className="btn btn-secondary"
              style={{ fontSize: '0.85rem' }}
            >
              + Add
            </button>
          </div>

          {categories.length > 0 ? (
            <div style={{ padding: '1rem' }}>
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.75rem',
                    borderBottom: '1px solid #eee'
                  }}
                >
                  <div>
                    <Link
                      to={`/category/${cat.slug}`}
                      style={{ fontWeight: '500', color: '#2c3e50' }}
                    >
                      {cat.name}
                    </Link>
                    {cat.description && (
                      <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                        {cat.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <p style={{ color: '#666' }}>No categories yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Category Modal */}
      {showCategoryModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#fff',
            padding: '2rem',
            borderRadius: '8px',
            width: '400px'
          }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Add Category</h2>
            <form onSubmit={handleCreateCategory}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={newCategory.description}
                  onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary">Create</button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCategoryModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
