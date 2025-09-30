import React from 'react'
import test_Filter from './test_Filter.svg'
import '../components/ThirdNavbar.css'
import Test_Search from './test_Search-3.svg'
function ThirdNavbar({ searchTerm, onSearchChange, sortOrder = 'asc', onToggleSort, filterKey = 'all', onFilterChange }){
  const [open, setOpen] = React.useState(false)
  return (
    <div className="search-bar-container">
      {/* Search Customers Input/Button */}
      <div className="search-customers">
        <span className="icon"><img src={Test_Search} alt="search"/></span>
        <input
          style={{border:'none'}}
          type='search'
          placeholder='Search Customer'
          value={searchTerm}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>

     
      <div className="add-filters" onClick={() => setOpen(!open)}>
        <span className="icon"><img src={test_Filter} alt="filters"/></span> {/* Using a gear for a filter icon */}
        <span className="text">Add Filters</span>
        {open && (
          <div className="filters-menu" onClick={(e) => e.stopPropagation()}>
            <button className={filterKey==='all'?'active':''} onClick={() => { onFilterChange && onFilterChange('all'); setOpen(false) }}>All</button>
            <button className={filterKey==='age_gte_20'?'active':''} onClick={() => { onFilterChange && onFilterChange('age_gte_20'); setOpen(false) }}>Age ≥ 20</button>
            <button className={filterKey==='age_lt_20'?'active':''} onClick={() => { onFilterChange && onFilterChange('age_lt_20'); setOpen(false) }}>Age &lt; 20</button>
          </div>
        )}
      </div>

      <button
        className="sort-toggle"
        onClick={() => onToggleSort && onToggleSort(sortOrder === 'asc' ? 'desc' : 'asc')}
      >
        {sortOrder === 'asc' ? 'Oldest → Newest' : 'Newest → Oldest'}
      </button>
    </div>

  )
}

export default ThirdNavbar