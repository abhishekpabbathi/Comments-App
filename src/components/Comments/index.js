import React, {Component} from 'react'
import './index.css'
import {v4 as uuidv4} from 'uuid'
import CommentItem from '../CommentItem'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]
// Write your code here

class Comments extends Component {
  state = {commentsList: [], name: '', comment: '', count: 0}

  onClickName = event => {
    this.setState({name: event.target.value})
  }

  onClickText = event => {
    this.setState({comment: event.target.value})
  }

  onToggleLike = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(each =>
        each.id === id ? {...each, isLiked: !each.isLiked} : each,
      ),
    }))
  }

  onClickButton = event => {
    event.preventDefault()
    const {name, comment} = this.state

    if (name !== '' && comment !== '') {
      const randomColor =
        initialContainerBackgroundClassNames[
          Math.floor(
            Math.random() * initialContainerBackgroundClassNames.length,
          )
        ]
      const newComment = {
        id: uuidv4(),
        date: new Date(),
        name,
        comment,
        backgroundClass: randomColor,
        isLiked: false,
      }
      this.setState(prevState => ({
        commentsList: [...prevState.commentsList, newComment],
        name: '',
        comment: '',
        count: prevState.count + 1,
      }))
    }
  }

  onDeleteComment = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(each => each.id !== id),
      count: Math.max(prevState.count - 1, 0),
    }))
  }

  render() {
    const {name, comment, count} = this.state
    return (
      <div className="bg-container">
        <h1 className="main-heading">Comments</h1>
        <div className="image-input-text-button-container ">
          <form className="input-text-container">
            <p className="paragraph">Say Something about 4.0 Technologies</p>
            <input
              onChange={this.onClickName}
              className="Your-name-input"
              placeholder="Your Name"
              value={name}
            />
            <textarea
              onChange={this.onClickText}
              className="textarea"
              placeholder="Your Comment"
              value={comment}
            />
            <button onClick={this.onClickButton} className="button">
              Add Comment
            </button>
          </form>
          <div>
            <img
              alt="comments"
              className="comments-image"
              placeholder="comments"
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            />
          </div>
        </div>
        <p className="bottom-line"></p>
        <div className="comments-count-container">
          <p className="comments-count">{count}</p>
          <p className="comments-heading">Comments</p>
        </div>

        <ul>
          {this.state.commentsList.map(eachComment => (
            <CommentItem
              key={eachComment.id}
              id={eachComment.id}
              eachCommentColor={eachComment.backgroundClass}
              name={eachComment.name}
              comment={eachComment.comment}
              date={eachComment.date}
              isLiked={eachComment.isLiked}
              onToggleLike={this.onToggleLike}
              onDeleteComment={this.onDeleteComment}
            />
          ))}
        </ul>
      </div>
    )
  }
}
export default Comments
