import {
    createBrowserRouter,
} from "react-router-dom";
import App from "./App";
import Heder from "./Component/CartHeder/Heder";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
    },
    {
        path: "/cart",
        element: <Heder />,
    },
    // login Otp
    // {
    //     path: "/Login-OtpVerification",
    //     element: <LoginOtpVerification />,
    // },

    // {
    //     path: "/register",
    //     element: <Register />,
    // },
    // {
    //     path: "/register-OtpVerification",
    //     element: <OtpVerification />,
    // },

    // {
    //     path: "/chat",
    //     element: <App />,
    // },
    // {
    //     path: "/chatSection",
    //     element: <Chatsection />,
    // },
    // {
    //     path: "/profile",
    //     element: <Profile />,
    // },

    // {
    //     path: "*",
    //     element: <Navigate to="/" replace />,
    // },
    // // menu Heder user route
    // {
    //     path: "/Newgroup",
    //     element: <NewGroup />,
    // },
    // {
    //     path: "/Newcommunity",
    //     element: <NewCommunity />,
    // },
    // {
    //     path: "/Brodcastlists",
    //     element: <BrodcastLists />,
    // },
    // {
    //     path: "/Linkeddevices",
    //     element: <LinkedDevices />,
    // },
    // {
    //     path: "/Starred",
    //     element: <Starred />,
    // },
    // {
    //     path: "/Payments",
    //     element: <Payments />,
    // },
    // {
    //     path: "/Readall",
    //     element: <Profile />,
    // },
    // {
    //     path: "/Settings",
    //     element: <SettingsPhone />,
    // },


]);