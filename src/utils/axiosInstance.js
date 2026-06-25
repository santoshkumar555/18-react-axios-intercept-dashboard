import axios from "axios";

const newAxios = axios.create({
    baseURL: "https://69565820b9b81bad7af2c2a5.mockapi.io/",
});

newAxios.interceptors.request.use(
    (config) => {
        // console.log(config);
        const token = sessionStorage.getItem("token");
        if (token) {
            config.headers.Authorization = "Bearer " + token;
        }
        return config;
    },
    (err) => {
        console.log(err);
    }
);

export default newAxios;