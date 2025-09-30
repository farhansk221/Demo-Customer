import React from 'react';
import './App.css';
import NavbarWithLogo from './components/NavbarWithLogo';
import SecondNavbar from './components/SecondNavbar';
import { demoCustomers } from './components/CustomersTable';
import ThirdNavbar from './components/ThirdNavbar';
import CustomersTable from './components/CustomersTable';

function App() {
  const [searchTerm, setSearchTerm] = React.useState('')
  const [sortOrder, setSortOrder] = React.useState('asc')
  const [filterKey, setFilterKey] = React.useState('all')
  const visibleCount = React.useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    const matchesTerm = (c) => !term || c.name.toLowerCase().includes(term)
    const matchesFilter = (c) => {
      if (filterKey === 'age_gte_20') return c.age >= 20
      if (filterKey === 'age_lt_20') return c.age < 20
      return true
    }
    return demoCustomers.filter(c => matchesTerm(c) && matchesFilter(c)).length
  }, [searchTerm, filterKey])
  return (
    <div className="App">
     <NavbarWithLogo/>
      <SecondNavbar count={visibleCount}/>
     <ThirdNavbar
       searchTerm={searchTerm}
       onSearchChange={setSearchTerm}
       sortOrder={sortOrder}
       onToggleSort={setSortOrder}
        filterKey={filterKey}
        onFilterChange={setFilterKey}
     />
      <CustomersTable searchTerm={searchTerm} sortOrder={sortOrder} filterKey={filterKey}/>
    </div>
  );
}

export default App;
