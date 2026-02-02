import { createBrowserRouter } from "react-router";
import App from "../layout/App";
import HomePage from "../../home/HomePage";
import ActivityDashboard from "../../features/activities/Dashboard/ActivityDashboard";
import ActivityForm from "../../features/form/ActivityForm";
export const router = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
            { path: '', element: <HomePage/> },
            { path: 'activities', element: <ActivityDashboard/> },
            { path: 'createActivity', element: <ActivityForm/> }


]
    }
])