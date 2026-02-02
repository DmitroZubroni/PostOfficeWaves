import {createBrowserRouter} from "react-router-dom";
import Admin from "../../ui/pages/Admin.jsx";
import BlockchainState from "../../ui/pages/BlockchainState.jsx";
import Employee from "../../ui/pages/Employee.jsx";
import Person from "../../ui/pages/Person.jsx";

const routes = [
    {
        path: "/",
        element: <Person/>,
    },
    {
        path: "/admin",
        element: <Admin/>,
    },
    {
        path: "/blockchain",
        element: <BlockchainState/>,
    },
    {
        path: "/employee",
        element: <Employee/>,
    }
]

const routing = createBrowserRouter(routes);
export default routing;

