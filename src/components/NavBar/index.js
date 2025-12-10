import './index.css'

const NavBar = props => {
  const {scr, tsrc, isGameOver} = props
  return (
    <div className="cont11">
      <div className="cont111">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1>Emoji Game</h1>
      </div>
      {isGameOver ? (
        <div></div>
      ) : (
        <div className="cont112">
          <p>Score: {scr}</p>
          <p>Top Score: {tsrc}</p>
        </div>
      )}
    </div>
  )
}
export default NavBar
