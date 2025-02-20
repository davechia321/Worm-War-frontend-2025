import { io } from "socket.io-client";
import { useGlobalContext } from "../../context";
const useSocket = () => {

    const { state, update } : any = useGlobalContext();

    const setSocket = () => {
        // Create a socket connection to the server
        const signature = localStorage.getItem("signature");
        if(!signature) return;
        const socket = io("http://localhost:5050", {
            query: {
                signature: signature
            }
        });
        update({ socket: socket });
    };

    return {
        setSocket
    };
}

export {
    useSocket,
};