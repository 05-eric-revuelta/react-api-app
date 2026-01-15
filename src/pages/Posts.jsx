import { useEffect, useState } from 'react'
import { getPosts } from '../services/api'
import PostCard from '../components/PostCard'

function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <h2>Posts</h2>
      {posts.slice(0, 5).map(post => (
  <PostCard
    key={post.id}
    title={post.title}
    body={post.body}
  />
))}
    </div>
  )
}

export default Posts
