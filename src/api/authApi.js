
import axios from "axios";
import { hashPassword, comparePassword } from "../utils/hash";

const API = "http://localhost:3000/users";

// REGISTER
export const registerUser = async (data) => {
  const res = await axios.get(`${API}?email=${data.email}`);

  if (res.data.length > 0) {
    throw new Error("Email already exists");
  }

  const newUser = {
    fullName: data.fullName,
    email: data.email,
    password: hashPassword(data.password),
    createdAt: new Date().toISOString(),
  };

  return axios.post(API, newUser);
};

// LOGIN
export const loginUser = async (email, password) => {
  const res = await axios.get(`${API}?email=${email}`);
  const user = res.data[0];

  if (!user) throw new Error("User not found");

  const isMatch = comparePassword(password, user.password);
  if (!isMatch) throw new Error("Invalid password");

  return user;
};

// GET USERS
export const getUsers = () => axios.get(API);