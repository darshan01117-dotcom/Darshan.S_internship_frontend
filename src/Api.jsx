import axios from "axios";
const Api = axios.create({
    baseURL: "http://jsonplaceholder.typicode.com",
    timeout: 1000,
})
export default Api;
