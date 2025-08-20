import axios from "axios";


export default class ApiService {

    static BASE_URL = "http://localhost:8080";
    static GOOGLE_AUTH_URL = `${this.BASE_URL}/oauth2/authorization/google`;

    


    // get weather info
    static async getWeatherInfo(query) {
        console.log(query)

        const response = await axios.post(`${this.BASE_URL}/weather/info`, { query }, {
            withCredentials: true // browser auto. included httpOnly cookie with request
        });
        // console.log(response.data)
        return response.data;

    }

    static async getUserinfo() {
        try {
            const userInfo = await axios.get(`${this.BASE_URL}/google/auth/userInfo`, {
                withCredentials: true
            });
            console.log("userinfo: ")

            return userInfo.data
        }
        catch (err) {
            if (err.response?.status === 401 && err.response?.data?.error === "JWT_EXPIRED") {
                // JWT expired → redirect to login
                console.log("userinfo: ", err.response?.data?.error)
                
            }
        }
    }

    // AUTHENTICATION CHECKER
    static async isAuthenticated() {

        const userInfo = await this.getUserinfo(); 
        console.log(userInfo)
        return userInfo !== null && typeof userInfo !== "undefined";

    }

    static async logout() {
        const userInfo = await axios.get(`${this.BASE_URL}/google/auth/logout`, {
            withCredentials: true
        });
    }


}