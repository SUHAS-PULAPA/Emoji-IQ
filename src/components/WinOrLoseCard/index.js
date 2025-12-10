import './index.css'

const WinOrLoseCard = props => {
  const {score, total, onPlayAgain} = props
  const isWin = score === total

  const imgUrl = isWin
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
  const title = isWin ? 'You Won' : 'You Lose'
  const scoreLabel = isWin ? 'Best Score' : 'Score'

  return (
    <div className="cont33">
      <div className="cont331">
        <h1>{title}</h1>
        <p>{scoreLabel}</p>
        <p className="scre">
          {score}/{total}
        </p>
        <button className="butn" type="button" onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
      <div className="cont332">
        <img src={imgUrl} alt="win or lose" className="imgg" />
      </div>
    </div>
  )
}

export default WinOrLoseCard
