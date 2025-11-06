import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {

  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
    
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
    
        setListOfUser(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des utilisateurs :", error);
      }
    };

    fetchData();
  }, []); 


  return (
    <div style={styles.container}>
      <h1 style={styles.title}>👥  List of Users </h1>
      <ul style={styles.list}>
        {listOfUser.map((user) => (
          <li key={user.id} style={styles.item}>
            <strong>{user.name}</strong> <br />
            ✉️ {user.email} <br />
            📍 {user.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
}


const styles = {
  container: {
    textAlign: "center",
    marginTop: "30px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    color: "#4a90e2",
    marginBottom: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    margin: "10px auto",
    padding: "15px",
    width: "300px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
};

export default UserList;
