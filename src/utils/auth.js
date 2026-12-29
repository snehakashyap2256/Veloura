import {
  getUsers,
  saveUsers,
  saveCurrentUser,
  removeCurrentUser,
} from "./storage";

// Register User
export const registerUser = ({ name, email, password }) => {
  const users = getUsers();

  const exists = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  );

  if (exists) {
    return {
      success: false,
      message: "Email already registered.",
    };
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
  };

  users.push(newUser);

  saveUsers(users);

  saveCurrentUser(newUser);

  return {
    success: true,
    user: newUser,
  };
};

// Login User
export const loginUser = ({ email, password }) => {
  const users = getUsers();

  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  saveCurrentUser(user);

  return {
    success: true,
    user,
  };
};

// Logout
export const logoutUser = () => {
  removeCurrentUser();
};
