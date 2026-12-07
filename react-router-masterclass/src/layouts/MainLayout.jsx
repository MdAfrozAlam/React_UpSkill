import { Outlet } from "react-router"
import Header from "../components/Header"
import Footer from '../components/Footer'

function MainLayout(){
    return(


        

       <div className="app-layout">
         <Header></Header>

         <main className="main-content">
            <Outlet></Outlet>
            
         </main>

         <Footer></Footer>
        
       </div>

        
    )
}

export default MainLayout;