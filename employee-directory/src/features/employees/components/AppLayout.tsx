import { Outlet } from 'react-router';
import { AppHeader} from '../../../shared/components/AppHeader';

export function AppLayout(){
    return(
        <>

        <AppHeader></AppHeader>
        <main className='container'>
            <Outlet></Outlet>
        </main>
        
        </>
    )
}