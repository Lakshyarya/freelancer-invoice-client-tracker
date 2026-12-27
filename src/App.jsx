import './App.css'

function App() {
  const invoices = [
    { id: 'INV-001', client: 'John Smith', date: 'Dec 20, 2026', amount: '$1,200', status: 'Paid' },
    { id: 'INV-002', client: 'Sarah Johnson', date: 'Dec 22, 2026', amount: '$850', status: 'Pending' },
    { id: 'INV-003', client: 'Michael Brown', date: 'Dec 23, 2026', amount: '$2,400', status: 'Overdue' },
    { id: 'INV-004', client: 'Emily Davis', date: 'Dec 25, 2026', amount: '$650', status: 'Paid' },
  ]

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">Freelance<span>Flow.</span></h2>

        <p className="menu-title">MENU</p>
        <nav>
          <a className="active" href="#dashboard">▦ Dashboard</a>
          <a href="#clients">♙ Clients</a>
          <a href="#projects">▣ Projects</a>
          <a href="#invoices">▤ Invoices</a>
          <a href="#payments">⇄ Payments</a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#settings">⚙ Settings</a>
          <div className="profile">
            <div className="avatar">FA</div>
            <div>
              <strong>Freelancer Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your business overview.</p>
          </div>
          <button className="primary-btn">+ Create Invoice</button>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Revenue</span>
            <h2>$12,450</h2>
            <small className="green">↑ 12.5% this month</small>
          </div>

          <div className="stat-card">
            <span>Total Clients</span>
            <h2>28</h2>
            <small className="green">↑ 4 new clients</small>
          </div>

          <div className="stat-card">
            <span>Active Projects</span>
            <h2>12</h2>
            <small className="blue">Currently in progress</small>
          </div>

          <div className="stat-card">
            <span>Pending Payments</span>
            <h2>$3,250</h2>
            <small className="orange">5 invoices pending</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Recent Invoices</h3>
                <p>Track your latest billing activity.</p>
              </div>
              <a href="#invoices">View All</a>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Invoice ID</th>
                    <th>Client</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id}>
                      <td>{invoice.id}</td>
                      <td>{invoice.client}</td>
                      <td>{invoice.date}</td>
                      <td>{invoice.amount}</td>
                      <td>
                        <span className={`badge ${invoice.status.toLowerCase()}`}>
                          {invoice.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="panel quick-panel">
            <h3>Quick Actions</h3>
            <p>Manage your business easily.</p>
            <button>＋ Add New Client</button>
            <button>▤ Create Invoice</button>
            <button>＋ Add New Project</button>
            <div className="reminder">
              <strong>Payment Reminder</strong>
              <p>You have 5 invoices waiting for payment.</p>
            </div>
          </div>
        </section>

        <footer>
          © 2026 FreelanceFlow. All rights reserved.
        </footer>
      </main>
    </div>
  )
}

export default App