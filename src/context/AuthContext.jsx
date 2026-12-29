import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  // Load logged-in user when app starts
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (user) {
      setCurrentUser(user);
    }
  }, []);

  // Register New User
  const register = (userData) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const emailExists = users.some(
      (user) => user.email === userData.email
    );

    if (emailExists) {
      return {
        success: false,
        message: "Email already exists.",
      };
    }

    const newUser = {
      id: Date.now(),
      ...userData,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    return {
      success: true,
      message: "Account created successfully.",
    };
  };

  // Login
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(loggedInUser)
    );

    setCurrentUser(loggedInUser);

    return {
      success: true,
    };
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}