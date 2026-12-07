import { Link, useSearchParams } from 'react-router';

import { users } from '../data/users';

function Users() {
  const [searchParams, setSearchParams] = useSearchParams();

  const status = searchParams.get('status') || 'All';

  const filteredUsers = users.filter((user) => {
    if (status === 'All') {
      return true;
    }

    return user.status === status;
  });

  const handleFilter = (value) => {
    if (value === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ status: value });
    }
  };

  return (
    <div className="page">
      <h1>Users</h1>

      <p>Manage your application users.</p>

      <div className="filter-buttons">
        <button onClick={() => handleFilter('All')}>All</button>

        <button onClick={() => handleFilter('Active')}>Active</button>

        <button onClick={() => handleFilter('Inactive')}>Inactive</button>
      </div>

      <div className="users-table">
        {filteredUsers.map((user) => (
          <div className="user-row" key={user.id}>
            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p>Status: {user.status}</p>
            </div>

            <Link
              to={`/dashboard/users/${user.id}`}
              state={{ userName: user.name }}
              className="view-button"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;
