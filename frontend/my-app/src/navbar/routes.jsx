import React from "react";
import Home from "../allcomponents/home/home";
import About from "../allcomponents/about/about";
import Services from "../allcomponents/services/services";
import Manuscript from "../allcomponents/manuscript/manuscript";
import TrackPaper from "../allcomponents/track paper/trackpaper";
import UserDetials from "../allcomponents/userdetails/userdetails";
import Contact from "../allcomponents/contact/contact";
import Dashboard from "../dashboard/dashboard";
import Login from "../dashboard/login";
import Register from "../dashboard/register";
import ManuScriptDetails from "../allcomponents/manuscriptdetails/manuscriptdetails";
import Published from "../allcomponents/published/published";
import ContactDetails from "../allcomponents/contactdetails/contactdetails";
import TermsandPrivacy from "../allcomponents/termandcondition/termsandprivacy";
import Feedback from "../allcomponents/termandcondition/feedback";
import PlagiarismPolicy from "../allcomponents/termandcondition/plagiarismpolicy";
import PublicationEthics from "../allcomponents/termandcondition/publicationethics";
import PeerreviewPolicy from "../allcomponents/termandcondition/peerreviewpolicy";
import RefundPolicy from "../allcomponents/termandcondition/refundpolicy";












const ROUTES = {

    Home: {
        path: "/",
        element: <Home />,
    },
    About: {
        path: "/about",
        element: <About />,
    },
    Services: {
        path: "/services",
        element: <Services />,
    },
    Contact: {
        path: "/contact",
        element: <Contact/>,
    },
    Manuscript: {
        path: "/manuscript",
        element: <Manuscript />,
    },
    TrackPaper: {
        path: "/trackpaper",
        element: <TrackPaper />,
    },
    ManuScriptDetails: {
        path: "/manuscriptsdetails",
        element: <ManuScriptDetails />,
    },
    Published: {
        path: "/published",
        element: <Published />,
    },
    ContactDetails: {
        path: "/contactsdetails",
        element: <ContactDetails />,
    },
    UserDetials: {
        path: "/userdetails",
        element: <UserDetials/>,
    },
    Dashboard: {
        path: "/dashboard",
        element: <Dashboard />,
    },
    Login: {
        path: "/login",
        element: <Login/>,
    },
    Register: {
        path: "/register",
        element: <Register/>,
    },
    TermsandPrivacy: {
        path: "/termsandprivacy",
        element: <TermsandPrivacy/>,
    },
    Feedback: {
        path: "/feedback",
        element: <Feedback/>,
    },
    PlagiarismPolicy: {
        path: "/plagiarismpolicy",
        element: <PlagiarismPolicy/>,
    },
    PublicationEthics: {
        path: "/publicationethics",
        element: <PublicationEthics/>,
    },
    PeerreviewPolicy: {
        path: "/peerreviewpolicy",
        element: <PeerreviewPolicy/>,
    },
     RefundPolicy: {
        path: "/refundpolicy",
        element: <RefundPolicy/>,
    },
}

export default ROUTES;