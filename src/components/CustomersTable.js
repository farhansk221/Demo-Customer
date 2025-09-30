import React from 'react'
import './CustomersTable.css'

function generateDemoCustomers(count) {
  const customers = []
  const baseTimestamp = new Date('2024-07-12T12:45:00Z').getTime()
  for (let i = 1; i <= count; i++) {
    const padded = String(1000 + i).slice(-3)
    customers.push({
      id: i,
      name: `Customer Name ${padded}`,
      phone: `+91 ${String(9700000000 + i)}`,
      age: 15 + (i % 10),
      email: `john.doe${i}@gmail.com`,
      lastMessageAt: new Date(baseTimestamp + i * 60_000),
      addedBy: 'Kartikey Mishra'
    })
  }
  return customers
}

export const demoCustomers = generateDemoCustomers(1000000)

function formatDate(date) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  const dateStr = date.toLocaleDateString(undefined, options)
  const timeStr = date.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit'
  })
  return `${dateStr}, ${timeStr}`
}

const PAGE_SIZE = 200

function CustomersTable({ searchTerm = '', sortOrder = 'asc', filterKey = 'all' }) {
  const term = searchTerm.trim().toLowerCase()
  const [limit, setLimit] = React.useState(PAGE_SIZE)
  const base = demoCustomers.filter(c => {
    const matchesTerm = !term || c.name.toLowerCase().includes(term)
    const matchesFilter = filterKey === 'age_gte_20' ? c.age >= 20 : (filterKey === 'age_lt_20' ? c.age < 20 : true)
    return matchesTerm && matchesFilter
  })
  const filtered = base.slice().sort((a,b) => {
    const diff = a.lastMessageAt - b.lastMessageAt
    return sortOrder === 'asc' ? diff : -diff
  })

  React.useEffect(() => {
    setLimit(PAGE_SIZE)
  }, [term, sortOrder, filterKey])
  return (
    <div className="customers-wrap">
      <div className="table-scroll">
        <table className="customers-table">
          <colgroup>
            <col className="col-check"/>
            <col className="col-customer"/>
            <col className="col-age"/>
            <col className="col-email"/>
            <col className="col-date"/>
            <col className="col-added"/>
          </colgroup>
          <thead>
            <tr>
              <th className="col-check"><input type="checkbox"/></th>
              <th className="col-customer">Customer</th>
              <th className="col-age">Age</th>
              <th className="col-email">Email</th>
              <th className="col-date">Last message sent at</th>
              <th className="col-added">Added by</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, limit).map((c) => (
              <tr key={c.id}>
                <td className="col-check"><input type="checkbox"/></td>
                <td className="col-customer">
                  <div className="customer-cell">
                    <span className="avatar" aria-hidden="true">{c.name.charAt(0)}</span>
                    <div className="customer-meta">
                      <div className="name">{c.name}</div>
                      <div className="sub">{c.phone}</div>
                    </div>
                  </div>
                </td>
                <td className="col-age">{c.age}</td>
                <td className="col-email">{c.email}</td>
                <td className="col-date muted">{formatDate(c.lastMessageAt)}</td>
                <td className="col-added muted">{c.addedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {limit < filtered.length && (
        <div className="load-more-wrap">
          <button className="load-more" onClick={() => setLimit(Math.min(filtered.length, limit + PAGE_SIZE))}>
            Load more
          </button>
          <span className="load-more-hint">Showing {Math.min(limit, filtered.length)} of {filtered.length}</span>
        </div>
      )}
    </div>
  )
}

export default CustomersTable


