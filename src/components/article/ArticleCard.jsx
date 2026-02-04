import { Link } from 'react-router-dom';

const ArticleCard = ({ article }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article className="card">
      {article.featuredImage && (
        <Link to={`/article/${article.slug}`}>
          <img
            src={article.featuredImage}
            alt={article.title}
            className="card-image"
          />
        </Link>
      )}
      <div className="card-content">
        {article.category && (
          <Link
            to={`/category/${article.category.slug}`}
            style={{
              display: 'inline-block',
              padding: '0.25rem 0.5rem',
              background: '#e0f2fe',
              color: '#0369a1',
              borderRadius: '4px',
              fontSize: '0.8rem',
              marginBottom: '0.75rem'
            }}
          >
            {article.category.name}
          </Link>
        )}
        
        <Link to={`/article/${article.slug}`}>
          <h3 className="card-title">{article.title}</h3>
        </Link>
        
        {article.excerpt && (
          <p className="card-excerpt">
            {article.excerpt.length > 100
              ? `${article.excerpt.substring(0, 100)}...`
              : article.excerpt}
          </p>
        )}
        
        <div className="card-meta">
          <span>
            {article.author?.name || 'Anonymous'}
          </span>
          <span>{formatDate(article.createdAt)}</span>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
