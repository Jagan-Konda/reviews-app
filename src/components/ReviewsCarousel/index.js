import './index.css'
import {Component} from 'react'

class ReviewsCarousel extends Component {
  state = {
    index: 0,
  }

  onLeftArrow = () => {
    const {index} = this.state
    if (index > 0) {
      this.setState(prevState => ({index: prevState.index - 1}))
    }
  }

  onRightArrow = () => {
    const {index} = this.state
    if (index < 3) {
      this.setState(prevState => ({index: prevState.index + 1}))
    }
  }

  render() {
    const {reviewsList} = this.props
    const {index} = this.state
    const review = reviewsList[index]
    const {imgUrl, username, companyName, description} = review
    return (
      <div className="bg-container">
        <div className="card">
          <h1 className="heading">Reviews</h1>
          <div className="carousel">
            <button
              data-testid="leftArrow"
              className="button"
              type="button"
              onClick={this.onLeftArrow}
            >
              <img
                src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
                alt="left arrow"
              />
            </button>

            <div className="details-container">
              <img src={imgUrl} alt={username} />
              <p className="name">{username}</p>
              <p className="description">{companyName}</p>
              <p className="description">{description}</p>
            </div>
            <button
              data-testid="rightArrow"
              className="button"
              type="button"
              onClick={this.onRightArrow}
            >
              <img
                src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
                alt="right arrow"
              />
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default ReviewsCarousel
