// This contains all the codes via which ur frontend communicates/interacts with backend api's.

// Api Layer

import axios from "axios"

// to stop or to not write repetitive code everywhere and make code clean.
const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true         // by default 'axios' doesn't give cookie access to the server, so in order to use it, we have to send it with the help of a flag 'withCredentials: true'.
})

export async function register({ username, email, password }) {

    const response = await api.post("/api/auth/register", {
        username,
        email,
        password
    });

    return response.data;
}

export async function login({ email, password }) {

    const response = await api.post("/api/auth/login", {
        email,
        password
    });

    return response.data;
}

export async function logout() {
    const response = await api.get("/api/auth/logout");
    return response.data;
}

export async function getMe() {
    const response = await api.get("/api/auth/get-me");
    return response.data;
}