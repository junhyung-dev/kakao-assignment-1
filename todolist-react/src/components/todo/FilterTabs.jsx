const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행 중' },
  { value: 'completed', label: '완료' },
]

function FilterTabs({ currentFilter, onChangeFilter }) {
  return (
    <div className="filter-tabs" role="tablist" aria-label="Todo 필터">
      {FILTERS.map((filter) => (
        <button
          key={filter.value}
          className={`filter-tab ${
            currentFilter === filter.value ? 'active' : ''
          }`}
          type="button"
          role="tab"
          aria-selected={currentFilter === filter.value}
          onClick={() => onChangeFilter(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default FilterTabs
