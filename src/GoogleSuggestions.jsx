import React, { useState } from 'react'
import './styles/google.css'
import SuggestionItem from './SuggestionItem'

const GoogleSuggestions = (props) => {
    const {suggestionsList} = props
    const [searchInput, setSearchInput] = useState('')

    const filterResult = suggestionsList.filter((each) => (
        each.suggestion.toLowerCase().includes(searchInput.toLowerCase())
    ))

    const updateResult = (s) => {
        setSearchInput(s)
    }
  return (
    
    <div className="app-container">
        <img
          className="google-logo"
          src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
          alt="google logo"
        />
        <div className="input-container">
          <div className="search-input-container">
            <img
              className="search-icon"
              alt="search icon"
              src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png "
            />
            <input
              type="search"
              className="input"
              value = {searchInput}
              placeholder="Search Google"
              onChange={(event) => setSearchInput(event.target.value) }
            />
          </div>
          <ul className="Suggestion-list">
            {filterResult.map((each) => (
                <SuggestionItem key = {each.id} searchItem = {each} updated = {updateResult}/>
            ))}
          </ul>
        </div>
      </div>
  )
}

export default GoogleSuggestions