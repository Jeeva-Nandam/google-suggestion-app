import React from 'react'
import './styles/suggest.css'
const SuggestionItem = (props) => {
    const {searchItem, updated} = props
    const {suggestion, id} = searchItem

    const searchUpdate = () => {
        updated(suggestion)
        console.log(suggestion)
    }
  return (
     <li className="suggestion-item">
      <p className="suggestion">{suggestion}</p>
      <button className="arrow" type="button" onClick={searchUpdate}>
        <img
          className="arrow-icon"
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png "
          alt="arrow"
        />
      </button>
    </li>
  )
}

export default SuggestionItem