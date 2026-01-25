import { useEffect, useState } from 'react';

type User = {
  email: string;
  password: string;
};

export const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('api/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading users...</p>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Users</h1>

      {users.length === 0 ? (
        <p>No users yet</p>
      ) : (
        <ul>
          {users.map((user, index) => (
            <li key={index}>
              <strong>{user.email}</strong> — {user.password}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
