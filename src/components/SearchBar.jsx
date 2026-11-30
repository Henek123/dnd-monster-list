import React from 'react'
import { Search } from 'lucide-react'
import './styles/SearchBar.css'

export default function SearchBar(props) {
  const [searchInput, setSearchInput] = React.useState("")
  const sortingId = React.useId()
  function handleChange(event){
      const value = event.target.value
      setSearchInput(value)
      props.setSearchBarInput(value.trim().toLowerCase())
  }
  function clearSearch() {
    setSearchInput('')
    props.setSearchBarInput('')
  }
  return (
    <section className='search-section'>
      <div className="search-bar-container">
        <Search className='search-icon' aria-hidden='true' />
        <input
          className="search-bar"
          type="text"
          name="search bar"
          aria-label="Search monsters"
          placeholder="Search monsters by name..."
          onChange={handleChange}
          value={searchInput}
        />
        <button type='button' className='search-clear-btn' aria-label='Clear search' onClick={clearSearch}>×</button>
      </div>
      <div className='search-controls'>
        <p>{searchInput ? 'Found' : 'Showing'} {props.monsterCount} monsters</p>
        <span>
          <label htmlFor={sortingId}>Sort by: </label>
          <select id={sortingId} className='monster-sorting' value={props.sortOption}
            onChange={event => props.setSortOption(event.target.value)}>
            <option value='name-asc'>Name (A-Z)</option>
            <option value='name-desc'>Name (Z-A)</option>
            <option value='cr-asc'>CR (Low to High)</option>
            <option value='cr-desc'>CR (High to Low)</option>
          </select>
        </span>
      </div>
      </section>
  )
}