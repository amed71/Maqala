import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { articleAPI } from '../../services/api';
import ArticleCard from '../../components/article/ArticleCard';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    const searchQuery = searchParams.get('q');
    if (searchQuery) {
      setQuery(searchQuery);
      performSearch(searchQuery);
    }
  }, [searchParams]);

  const performSearch = async (searchQuery) => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    try {
      const res = await articleAPI.getAll({ search: searchQuery });
      setArticles(res.data.articles);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ q: query });
    performSearch(query);
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ marginBottom: '2rem', color: '#2c3e50' }}>Search Articles</h1>

      <form onSubmit={handleSearch} style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </div>
      </form>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : query && articles.length > 0 ? (
        <>
          <p style={{ marginBottom: '1.5rem', color: '#666' }}>
            Found {articles.length} results for "{query}"
          </p>
          <div className="grid grid-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </>
      ) : query ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: '#fff',
          borderRadius: '8px'
        }}>
          <p style={{ color: '#666', marginBottom: '1rem' }}>
            No articles found for "{query}"
          </p>
          <p style={{ color: '#888', fontSize: '0.9rem' }}>
            Try different keywords or browse our categories
          </p>
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: '#fff',
          borderRadius: '8px'
        }}>
          <p style={{ color: '#666' }}>
            Enter keywords to search for articles
          </p>
        </div>
      )}
    </div>
  );
};

export default Search;
