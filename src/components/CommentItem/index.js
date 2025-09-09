// Write your code here
import './index.css'
import {formatDistanceToNow} from 'date-fns'

const CommentItem = props => {
  const {
    onDeleteComment,
    name,
    comment,
    id,
    date,
    eachCommentColor,
    isLiked,
    onToggleLike,
  } = props

  const likedImageUrls = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
  const likedText = isLiked ? 'like' : 'unlike'
  return (
    <li className="main-container">
      <div className="name-time-container">
        <p className={`profile-letter ${eachCommentColor}`}>{name[0]}</p>
        <p className="name">{name}</p>
        <p>{formatDistanceToNow(date)} ago</p>
      </div>
      <div className="container-2">
        <p className="comment">{comment}</p>
      </div>
      <div className="like-delete-container">
        <div className="like-container">
          <img
            onClick={() => onToggleLike(id)}
            className="like-image"
            src={likedImageUrls}
            alt="like"
          />
          <button
            type="button"
            onClick={() => onToggleLike(id)}
            className={`${likedText}`}
          >
            Like
          </button>
        </div>
        <img
          onClick={() => {
            if (window.confirm('Delete this comment ?')) onDeleteComment(id)
          }}
          className="delete-image"
          alt="delete"
          src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
        />
      </div>
    </li>
  )
}
export default CommentItem
