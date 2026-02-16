import { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("currentUser");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const login = async (email, password) => {
    let allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];

    if (allUsers.length === 0) {
      const res = await fetch("/users.json");
      allUsers = await res.json();
      localStorage.setItem("allUsers", JSON.stringify(allUsers));
    }

    const foundUser = allUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      return { success: true };
    } else {
      return { success: false, message: "Invalid email or password" };
    }
  };

  // UPDATED: Now accepts address as a 4th parameter
  const register = (name, email, password, address = "") => {
    let allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];

    if (allUsers.find((u) => u.email === email)) {
      return { success: false, message: "Email already exists" };
    }

    // Save user with the address field (even if it's empty)
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      address,
    };

    allUsers.push(newUser);
    localStorage.setItem("allUsers", JSON.stringify(allUsers));

    setUser(newUser);
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    return { success: true };
  };

  const updateUser = (updatedData) => {
    if (!user) return { success: false };

    // 1. Create the new user object
    const newUserState = { ...user, ...updatedData };

    // 2. Update Local State
    setUser(newUserState);

    // 3. Update Current Session
    localStorage.setItem("currentUser", JSON.stringify(newUserState));

    // 4. Update the "All Users" database array
    let allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
    const updatedAllUsers = allUsers.map((u) =>
      u.email === user.email ? { ...u, ...updatedData } : u
    );
    localStorage.setItem("allUsers", JSON.stringify(updatedAllUsers));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
