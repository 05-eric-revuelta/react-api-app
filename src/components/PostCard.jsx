function PostCard({ title, body}){
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10'}}>
            <h4>{title}</h4>
            <p>{body}</p>
        </div>
    )
}

export default PostCard