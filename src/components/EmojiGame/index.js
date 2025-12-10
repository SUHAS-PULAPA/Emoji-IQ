import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojis: [],
    score: 0,
    topScore: 0,
    isGameOver: false,
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return [...emojisList].sort(() => Math.random() - 0.5)
  }

  onEmojiClick = id => {
    const {clickedEmojis, score, topScore} = this.state
    const {emojisList} = this.props
    const isEmojiClicked = clickedEmojis.includes(id)

    if (isEmojiClicked) {
      this.setState({isGameOver: true, topScore: Math.max(score, topScore)})
    } else {
      const newScore = score + 1
      if (newScore === emojisList.length) {
        this.setState({
          score: newScore,
          topScore: Math.max(newScore, topScore),
          isGameOver: true,
        })
      } else {
        this.setState(prevState => ({
          clickedEmojis: [...prevState.clickedEmojis, id],
          score: newScore,
        }))
      }
    }
  }

  onPlayAgain = () => {
    this.setState({
      clickedEmojis: [],
      score: 0,
      isGameOver: false,
    })
  }

  renderGame = shuffledList => (
    <div className="newcont">
      <ul className="cont1">
        {shuffledList.map(each => (
          <EmojiCard
            key={each.id}
            id={each.id}
            imgurl={each.emojiUrl}
            altval={each.emojiName}
            onclickemoji={this.onEmojiClick}
          />
        ))}
      </ul>
    </div>
  )

  render() {
    const {score, topScore, isGameOver} = this.state
    const shuffledList = this.shuffledEmojisList()
    const {emojisList} = this.props
    return (
      <div className="cont">
        <NavBar scr={score} tsrc={topScore} isGameOver={isGameOver} />
        {isGameOver ? (
          <WinOrLoseCard
            score={score}
            total={emojisList.length}
            onPlayAgain={this.onPlayAgain}
          />
        ) : (
          this.renderGame(shuffledList)
        )}
      </div>
    )
  }
}

export default EmojiGame
