function SearchBar({ city, setCity, onSearch, loading }) {
  return (
    <form className="search-form" onSubmit={onSearch}>
      <label htmlFor="city">Enter city name</label>
      <div className="search-controls">
        <input
          type="text"
          id="city"
          name="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="e.g. Chandigarh, Berlin, London"
          autoComplete="off"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
    </form>
  )
}

export default SearchBar
