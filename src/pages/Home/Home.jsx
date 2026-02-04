import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { articleAPI, categoryAPI } from '../../services/api';
import ArticleCard from '../../components/article/ArticleCard';

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [articlesRes, categoriesRes] = await Promise.all([
          articleAPI.getAll({ limit: 6 }),
          categoryAPI.getAll()
        ]);
        setArticles(articlesRes.data.articles);
        setCategories(categoriesRes.data.categories);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '2rem' }}>
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '3rem 0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '12px',
        color: '#fff',
        marginBottom: '3rem'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
          Welcome to Article Portal
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
          Discover and share interesting articles from our community
        </p>
        <Link to="/search" className="btn" style={{
          background: '#fff',
          color: '#667eea',
          fontWeight: '600'
        }}>
          Browse Articles
        </Link>
      </section>

      {/* Categories */}
      <section style={{ marginBottom: '3rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{ color: '#2c3e50' }}>Categories</h2>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              style={{
                padding: '0.5rem 1rem',
                background: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                color: '#374151',
                transition: 'all 0.2s'
              }}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{ color: '#2c3e50' }}>Latest Articles</h2>
          <Link to="/search" style={{ color: '#3498db' }}>
            View All →
          </Link>
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            background: '#fff',
            borderRadius: '8px'
          }}>
            <p style={{ color: '#666', marginBottom: '1rem' }}>
              No articles yet. Be the first to write one!
            </p>
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
