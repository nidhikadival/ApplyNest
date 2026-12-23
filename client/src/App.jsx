
import { useEffect, useState } from 'react';
import API from './services/api';
import './App.css';

const today = new Date().toISOString().split('T')[0];

// Creates the default/blank application form data.
// dateApplied is always set to the current date.
function createInitialFormData() {
    return {
        company: '',
        role: '',
        location: '',
        salary: '',
        dateApplied: today,
        status: 'Applied',
        jobUrl: '',
        notes: ''
    };
}

function App() {
    const [applications, setApplications] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [activePage, setActivePage] = useState('Dashboard');
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [error, setError] = useState('');

    const [formData, setFormData] = useState(createInitialFormData());

    // Fetch applications from MongoDB
    const fetchApplications = () => {
        API.get('/applications')
            .then((response) => {
                setApplications(response.data);
            })
            .catch((error) => {
                console.log('Error fetching applications:', error);
            });
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    // Calculate application counts
    const getCount = (status) => {
        return applications.filter(
            (application) => application.status === status
        ).length;
    };
    const filteredApplications = applications.filter((application) => {
    const matchesSearch =
        application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        application.role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
        statusFilter === 'All' || application.status === statusFilter;

    return matchesSearch && matchesStatus;
    });

    // Handle form input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };
    // Open form with existing application details
    const handleEdit = (application) => {
        setFormData({
            company: application.company,
            role: application.role,
            location: application.location || '',
            salary: application.salary || '',
            dateApplied: application.dateApplied
                ? new Date(application.dateApplied).toISOString().split('T')[0]
                : '',
            status: application.status,
            jobUrl: application.jobUrl || '',
            notes: application.notes || ''
        });

        setEditingId(application._id);
        setShowForm(true);
    };

  // Delete an application
  const handleDelete = async (id) => {
      const confirmDelete = window.confirm(
          'Are you sure you want to delete this application?'
      );

      if (!confirmDelete) {
          return;
      }

      try {
          await API.delete(`/applications/${id}`);

          setApplications((previous) =>
              previous.filter((application) => application._id !== id)
          );

      } catch (error) {
          console.log('Error deleting application:', error);
          alert('Unable to delete application. Please try again.');
      }
  };

    // Submit new application
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        try {
            let response;

            if (editingId) {
                // Update existing application
                response = await API.put(
                    `/applications/${editingId}`,
                    formData
                );

                setApplications((previous) =>
                    previous.map((application) =>
                        application._id === editingId
                            ? response.data
                            : application
                    )
                );

            } else {
                // Add new application
                response = await API.post('/applications', formData);

                setApplications((previous) => [
                    ...previous,
                    response.data
                ]);
            }

            setShowForm(false);
            setEditingId(null);

            setFormData(createInitialFormData());

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to save application. Please try again.'
            );
        }
    };


    return (
        <div className="app-container">

            <aside className="sidebar">
                <h2 className="logo">ApplyNest<span>.</span></h2>

                <p className="menu-heading">MENU</p>
                <button
                    className={`menu-item ${activePage === 'Dashboard' ? 'active' : ''}`}
                    onClick={() => setActivePage('Dashboard')}
                >
                    ▦ Dashboard
                </button>

                <button
                    className={`menu-item ${activePage === 'Applications' ? 'active' : ''}`}
                    onClick={() => setActivePage('Applications')}
                >
                    ▤ Applications
                </button>
            </aside>

            <main className="main-content">

                <header className="topbar">
                    <div>
                        <h1>{activePage}</h1>
                        <p>
                            {activePage === 'Dashboard'
                                ? 'Track and manage your job applications.'
                                : 'View and manage all your job applications.'}
                        </p>
                    </div>
                </header>


{activePage === 'Dashboard' ? (
    <>
        <section className="stats-grid">

            <div className="stat-card">
                <p>Total Applications</p>
                <h2>{applications.length}</h2>
            </div>

            <div className="stat-card">
                <p>Applied</p>
                <h2>{getCount('Applied')}</h2>
            </div>

            <div className="stat-card">
                <p>Interviews</p>
                <h2>{getCount('Interview')}</h2>
            </div>

            <div className="stat-card">
                <p>Selected</p>
                <h2>{getCount('Selected')}</h2>
            </div>

            <div className="stat-card">
                <p>Rejected</p>
                <h2>{getCount('Rejected')}</h2>
            </div>

        </section>

        <section className="applications-section">
            <div className="section-header">
                <div>
                    <h2>Recent Applications</h2>
                    <p>Your latest job application activity.</p>
                </div>

                <button
                    className="add-button"
                    onClick={() => setShowForm(true)}
                >
                    + Add Application
                </button>
            </div>

            {applications.length === 0 ? (
                <div className="empty-state">
                    <h3>No applications yet</h3>
                    <p>Start tracking your job search by adding your first application.</p>
                </div>
            ) : (
                <div className="applications-list">
                    {applications.map((application) => (
                        <div className="application-row" key={application._id}>
                            <div>
                                <h3>{application.company}</h3>
                                <p>{application.role}</p>
                            </div>
                            <span className={`status status-${application.status.toLowerCase()}`}>
                                {application.status}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </section>
    </>
          ) : (
            <section className="applications-section">
                <div className="section-header">
                    <div>
                        <h2>All Applications</h2>
                        <p>Manage your complete job application history.</p>
                    </div>

                    <button
                        className="add-button"
                        onClick={() => {
                            setEditingId(null);
                            setFormData(createInitialFormData());
                            setShowForm(true);
                        }}
                    >
                        + Add Application
                    </button>
                </div>

                <div className="filter-toolbar">
    <input
        type="text"
        placeholder="Search by company or job role..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
    />

    <select
        value={statusFilter}
        onChange={(event) => setStatusFilter(event.target.value)}
    >
        <option value="All">All Statuses</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Selected">Selected</option>
        <option value="Rejected">Rejected</option>
    </select>
</div>


<div className="table-container">
    <table className="applications-table">
        <thead>
            <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Location</th>
                <th>Salary</th>
                <th>Date Applied</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
        </thead>

        <tbody>
            {filteredApplications.map((application) => (
                <tr key={application._id}>
                    <td>{application.company}</td>
                    <td>{application.role}</td>
                    <td>{application.location || '-'}</td>
                    <td>{application.salary || '-'}</td>
                    <td>
                        {new Date(application.dateApplied).toLocaleDateString('en-IN')}
                    </td>
                    <td>
                        <span className="status">
                            {application.status}
                        </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                          <button
                              className="edit-button"
                              onClick={() => handleEdit(application)}
                          >
                              Edit
                          </button>

                          <button
                              className="delete-button"
                              onClick={() => handleDelete(application._id)}
                          >
                              Delete
                          </button>
                      </div>
                  </td>
                </tr>
            ))}

            {applications.length === 0 && (
                <tr>
                    <td colSpan="7" className="no-data">
                        No applications found.
                    </td>
                </tr>
            )}
        </tbody>
    </table>
</div>
            </section>
          )}
            </main>

            {/* Add Application Modal */}
            {showForm && (
                <div className="modal-overlay">
                    <div className="modal">

                        <div className="modal-header">
                            <h2>{editingId ? 'Edit Application' : 'Add New Application'}</h2>

                            <button
                                className="close-button"
                                aria-label="Close application form"
                                onClick={() => setShowForm(false)}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">

                                <div className="form-group">
                                    <label>Company Name *</label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        placeholder="e.g. Google"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Job Role *</label>
                                    <input
                                        type="text"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        placeholder="e.g. Software Developer"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="e.g. Pune"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Salary / Package</label>
                                    <input
                                        type="text"
                                        name="salary"
                                        value={formData.salary}
                                        onChange={handleChange}
                                        placeholder="e.g. 6 LPA"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Date Applied</label>
                                    <input
                                        type="date"
                                        name="dateApplied"
                                        value={formData.dateApplied}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Application Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option value="Applied">Applied</option>
                                        <option value="Interview">Interview</option>
                                        <option value="Selected">Selected</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>

                                <div className="form-group full-width">
                                    <label>Job Posting URL</label>
                                    <input
                                        type="url"
                                        name="jobUrl"
                                        value={formData.jobUrl}
                                        onChange={handleChange}
                                        placeholder="https://example.com/job"
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label>Notes</label>
                                    <textarea
                                        name="notes"
                                        value={formData.notes}
                                        onChange={handleChange}
                                        placeholder="Add any additional details..."
                                        rows="3"
                                    />
                                </div>

                            </div>

                            {error && (
                                <p className="form-error">{error}</p>
                            )}

                            <div className="form-actions">
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="add-button"
                                >
                                    {editingId ? 'Update Application' : 'Save Application'}
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}

export default App;
