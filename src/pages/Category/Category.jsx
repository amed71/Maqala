import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categoryAPI } from '../../services/api';
import ArticleCard from '../../components/article/ArticleCard';

const Category = () => {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await categoryAPI.getOne(slug);
        setCategory(res.data.category);
      } catch (err) {
        setError(err.response?.data?.error || 'Category not found');
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [slug]);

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
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/" style={{ color: '#888' }}>Home</Link>
        <span style={{ margin: '0 0.5rem', color: '#888' }}>/</span>
        <span>{category.name}</span>
      </div>

      <h1 style={{ marginBottom: '0.5rem', color: '#2c3e50' }}>{category.name}</h1>
      {category.description && (
        <p style={{ color: '#666', marginBottom: '2rem' }}>{category.description}</p>
      )}

      {category.articles && category.articles.length > 0 ? (
        <div className="grid grid-3">
          {category.articles.map((article) => (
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
          <p style={{ color: '#666' }}>No articles in this category yet.</p>
        </div>
      )}
    </div>
  );
};

export default Category;
