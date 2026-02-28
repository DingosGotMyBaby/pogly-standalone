import React, { createContext } from "react";
import { useIsTouchDevice } from "../Hooks/useIsTouchDevice";

interface DeviceContextType {
    isTouchDevice: boolean;
}

export const DeviceContext = createContext<DeviceContextType>({
    isTouchDevice: false,
});

export const DeviceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const isTouchDevice = useIsTouchDevice();

    return <DeviceContext.Provider value={{ isTouchDevice }}>{children}</DeviceContext.Provider>;
};
