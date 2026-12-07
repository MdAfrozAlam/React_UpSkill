import { Route, Routes, Link } from "react-router";
import Home from "../pages/Home";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import MainLayout from "../layouts/MainLayout";
import About from "../pages/About";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Settings from "../pages/Settings";
import Reports from "../pages/Reports";
import UserDetails from "../pages/UserDetails";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes(){


    return (
        <>
        <nav>

            <Link to='/'>Home</Link>
            {'|'}
            <Link to='/login'>Login</Link>
        </nav>

        <Routes>


            <Route element={<MainLayout></MainLayout>}>
                <Route path="/" element={<Home></Home>}></Route>
                <Route path="/about" element={<About></About>}></Route>
            
            </Route>

            <Route element={<ProtectedRoute></ProtectedRoute>}>
                <Route element={<DashboardLayout></DashboardLayout>}>
                    <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
                    <Route path="/dashboard/users" element={<Users></Users>}></Route>
                    <Route path="/dashboard/users/:id" element={<UserDetails></UserDetails>}></Route>
                    <Route path="/dashboard/settings" element={<Settings></Settings>}></Route>
                    <Route path="/dashboard/reports" element={<Reports></Reports>}></Route>
                </Route>
            </Route>

            <Route path="/login" element={<Login></Login>}></Route>

            <Route path="*" element={<NotFound></NotFound>}></Route>
        </Routes>
        
        </>
    )
}
export default AppRoutes;
