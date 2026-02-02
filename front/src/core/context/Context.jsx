import { createContext, useState } from "react";

const AttlantContext = createContext({});

const AppProvider = ({ children }) => {
    const [sender, setSender] = useState("");
    const [senderPublicKey, setSenderPublicKey] = useState("");
    const [node, setNode] = useState("");

    const [isAuthorized, setIsAuthorized] = useState(false);

    // Функция выхода: очищает всё
    const logout = () => {
        setSender("");
        setSenderPublicKey("");
        setNode("");
    };

    const value = {
        sender,
        senderPublicKey,
        node,
        isAuthorized,
        setSender,
        setSenderPublicKey,
        setNode,
        setIsAuthorized,
        logout  // Передаем функцию выхода
    };

    return <AttlantContext.Provider value={value}>{children}</AttlantContext.Provider>
};

export { AppProvider, AttlantContext };