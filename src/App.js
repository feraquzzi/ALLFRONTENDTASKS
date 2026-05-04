import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // const [show, setShow] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className="App">
      {loading ? (
        <div class="animate-pulse">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="h-4 bg-gray-200 rounded w-1/4"></th>
                <th class="h-4 bg-gray-200 rounded w-1/4"></th>
                <th class="h-4 bg-gray-200 rounded w-1/4"></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 bg-white">
              <tr>
                <td class="px-6 py-4">
                  <div class="h-4 bg-gray-200 rounded w-3/4"></div>
                </td>
                <td class="px-6 py-4">
                  <div class="h-4 bg-gray-200 rounded w-1/2"></div>
                </td>
                <td class="px-6 py-4">
                  <div class="h-4 bg-gray-200 rounded w-5/6"></div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <table>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>USERNAME</th>
            <th>EMAIL</th>
            <th>ADDRESS</th>
            <th>PHONE</th>
            <th>WEBSITE</th>
            <th>COMPANY</th>
          </tr>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>
                <div
                  className="address-info"
                  title={`${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}
                `}
                >
                  {user.address.street}
                </div>
              </td>
              <td>{user.phone}</td>
              <td>{user.website}</td>
              <td>
                <div
                  title={`${user.company.catchPhrase}, ${user.company.bs}
                `}
                >
                  {user.company.name}
                </div>
              </td>
            </tr>
          ))}
        </table>
      )}
    </div>
  );
}

export default App;
