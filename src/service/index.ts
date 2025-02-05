import battleProvider from "./battle";
import cardProvider from "./card";
import userProvider from "./user";

export const serverUrl = "http://localhost:5050/api";
// export const serverUrl = "http://192.168.137.23:5050/api";


export {
    userProvider,
    cardProvider,
    battleProvider
}