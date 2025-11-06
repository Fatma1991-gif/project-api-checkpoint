# 👥 User List App

## 🧩 Description

This React project displays a **list of users** fetched from the public API
👉 [https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)

It uses:

* **Axios** for HTTP requests
* **useEffect** to fetch data when the component loads
* **useState** to store and display the list of users

---

## ⚙️ Technologies Used

* React (Create React App)
* Axios
* JavaScript (ES6)
* CSS (Inline or external)

---

## 🚀 Setup Instructions

### 1️⃣ Create a new React project

```bash
npx create-react-app user-list
cd user-list
```

### 2️⃣ Install Axios

```bash
npm install axios
```

### 3️⃣ Create `UserList.js` inside `src/`

```js
import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setListOfUser(response.data))
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>👥 List of Users</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {listOfUser.map((user) => (
          <li
            key={user.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px auto",
              width: "300px",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <strong>{user.name}</strong> <br />
            ✉️ Email: {user.email} <br />
            📍 City: {user.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
```

---

### 4️⃣ Update `App.js`

```js
import React from "react";
import UserList from "./UserList";

function App() {
  return (
    <div className="App">
      <UserList />
    </div>
  );
}

export default App;
```

---

### 5️⃣ Start your project

```bash
npm start
```

The project will run on [http://localhost:3000](http://localhost:3000)

---

## 🖥️ Example Output

**Title:** 👥 List of Users
**Displayed Data:**

* Name
* Email
* City

---

## 🖼️ Screenshots

📸 *[userslist](image.png)*public

---

## ✅ Result

You’ll see a clean list of users displayed on screen like this:

```
👥 List of Users
Leanne Graham
✉️ Email: Sincere@april.biz
📍 City: Gwenborough
```

✍️ Project Author

Realized by: Chenkaoui Fatma
🎓 Student in Web Development
