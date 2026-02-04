import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articleAPI, commentAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const Article = () => {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const articleRes = await articleAPI.getOne(slug);
        setArticle(articleRes.data.article);
        
        const commentsRes = await commentAPI.getAll(articleRes.data.article.id);
        setComments(commentsRes.data.comments);
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const res = await commentAPI.create(article.id, { content: newComment });
      setComments([res.data.comment, ...comments]);
      setNewComment('');
    } catch (err) {
      alert('Failed to post comment');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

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
    <div className="container" style={{ padding: '2rem 0', maxWidth: '800px' }}>
      {/* Article Header */}
      <header className="article-header">
        {article.category && (
          <Link
            to={`/category/${article.category.slug}`}
            style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              background: '#e0f2fe',
              color: '#0369a1',
              borderRadius: '4px',
              fontSize: '0.9rem',
              marginBottom: '1rem'
            }}
          >
            {article.category.name}
          </Link>
        )}

        <h1 className="article-title">{article.title}</h1>

        <div className="article-meta">
          <span>By {article.author?.name}</span>
          <span>•</span>
          <span>{formatDate(article.createdAt)}</span>
          <span>•</span>
          <span>{article.viewsCount} views</span>
        </div>
      </header>

      {/* Featured Image */}
      {article.featuredImage && (
        <img
          src={article.featuredImage}
          alt={article.title}
          style={{
            width: '100%',
            maxHeight: '400px',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '2rem'
          }}
        />
      )}

      {/* Article Content */}
      <div
        className="article-content"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      {/* Author Bio */}
      {article.author && (
        <div style={{
          marginTop: '3rem',
          padding: '1.5rem',
          background: '#f8fafc',
          borderRadius: '8px',
          display: 'flex',
          gap: '1rem',
          alignItems: 'center'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: '#ddd',
            overflow: 'hidden'
          }}>
            {article.author.avatar && (
              <img
                src={article.author.avatar}
                alt={article.author.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </div>
          <div>
            <h4 style={{ marginBottom: '0.25rem' }}>{article.author.name}</h4>
            {article.author.bio && (
              <p style={{ color: '#666', fontSize: '0.9rem' }}>
                {article.author.bio}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Comments Section */}
      <section className="comments-section">
        <h3 style={{ marginBottom: '1.5rem' }}>
          Comments ({comments.length})
        </h3>

        {/* Comment Form */}
        {isAuthenticated ? (
          <form onSubmit={handleCommentSubmit} style={{ marginBottom: '2rem' }}>
            <div className="form-group">
              <textarea
                className="form-input"
                rows="4"
                placeholder="Write your comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Post Comment
            </button>
          </form>
        ) : (
          <div style={{
            padding: '1rem',
            background: '#fef3c7',
            borderRadius: '4px',
            marginBottom: '2rem'
          }}>
            <p>
              Please <Link to="/login" style={{ color: '#d97706', fontWeight: '600' }}>
                login
              </Link> to leave a comment.
            </p>
          </div>
        )}

        {/* Comments List */}
        {comments.length > 0 ? (
          <div>
            {comments.map((comment) => (
              <div key={comment.id} className="comment">
                <div className="comment-avatar">
                  {comment.user?.avatar && (
                    <img
                      src={comment.user.avatar}
                      alt={comment.user.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  )}
                </div>
                <div className="comment-body">
                  <div className="comment-header">
                    <span className="comment-author">
                      {comment.user?.name || 'Anonymous'}
                    </span>
                    <span className="comment-date">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="comment-content">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#666' }}>No comments yet. Be the first to comment!</p>
        )}
      </section>
    </div>
  );
};

export default Article;
