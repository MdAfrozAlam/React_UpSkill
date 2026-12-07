import { useParams, Link,useLocation, } from 'react-router';
import { users } from '../data/users';
import { useEffect } from 'react';

function UserDetails() {

  const { id } = useParams();
  const location = useLocation();

  useEffect(() => {
    console.log('Location changed:', location);
    const userName = location.state?.userName;
    console.log('username ',userName);
    
  }, [location]);

  const user = users.find(
    (item) => item.id === Number(id)
  );

  if (!user) {
    return (
      <div className="page">
        <h1>User Not Found</h1>
        <Link to="/dashboard/users">
          Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div className="page">

      <Link to="/dashboard/users">
        ← Back to Users
      </Link>

      <h1>User Details</h1>

      <div className="user-details">

        <h2>{user.name}</h2>

        <p>Email: {user.email}</p>

        <p>Role: {user.role}</p>

        <p>Status: {user.status}</p>

        <p>Department: {user.department}</p>

      </div>

    </div>
  );
}

export default UserDetails;