import { useEffect, useState } from "react";
import axios from "axios";

function Search() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter,setFilter]=useState([])

  // Fetch data
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        console.log(res.data)
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // Filter users
  setTimeout(() => {
    const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()));
    setFilter(filteredUsers)
  }, 5000);
  
 

  return (
    <div style={{ textAlign: "center" }}>
      <h2>User List</h2>

      {/* 🔍 Search Input */}
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 👇 Filtered List */}
      {filter.map((user) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default Search; 