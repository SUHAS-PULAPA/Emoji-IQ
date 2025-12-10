import './index.css'

const EmojiCard = props => {
  const {id, imgurl, altval, onclickemoji} = props

  const onEmojiClick = () => {
    onclickemoji(id)
  }

  return (
    <li>
      <button type="button" className="cont22" onClick={onEmojiClick}>
        <img src={imgurl} alt={altval} />
      </button>
    </li>
  )
}

export default EmojiCard
