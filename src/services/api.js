import axios from "axios";

// axios instnace for api calls
const api = axios.create({
    baseURL: "http://jsonplaceholder.typicode.com"
});

export default api;