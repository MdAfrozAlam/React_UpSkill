import { EmployeeCard } from './features/employees/components/EmployeeCard';
import { employees } from './features/employees/data/employees';
import { AppHeader } from './shared/components/AppHeader';
import { Panel } from './shared/components/Panel';
import { useState } from 'react';
import { SearchBar } from './shared/components/SearchBar';
import { DepartmentFilter } from './features/employees/components/DepartmentFilter';
import { EmptyState } from './shared/components/EmptyState';
import type { Employee } from './features/employees/types/employee';
import { useReducer, type Dispatch } from 'react';
import { favReducer, type FavAction } from './features/employees/reducer/favReducer';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import  { useDebouncedValue } from './hooks/useDebouncedValue';
import { AppLayout } from './features/employees/components/AppLayout';
import { Route, Routes } from 'react-router-dom';
import { Dashboard } from './features/pages/Dashboard';
type Status = 'loading' | 'error' | 'ready';
const status: Status = 'ready';
function App() {
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('All');
  const [favs, dispatch] = useReducer(favReducer, []);
  const isOnline = useOnlineStatus();
  const debouncedQuery = useDebouncedValue(query, 300);
  // calculate the filtered list (no extra state needed)
  const text = debouncedQuery.trim().toLowerCase();
  const visible = employees.filter((e) => {
    const deptOk = dept === 'All' || e.department === dept;
    const textOk = e.name.toLowerCase().includes(text) || e.location.toLowerCase().includes(text);
    return deptOk && textOk;
  });
  return (
    
     <>

      <main className="container">
        <SearchBar value={query} onChange={setQuery} />
        <DepartmentFilter value={dept} onChange={setDept} />
        <EmployeeSection status={status} list={visible} favs={favs} dispatch={dispatch} />
        {/* <ProfileForm></ProfileForm> */}
        <h2>{isOnline ? 'You are online' : 'You are offline'}</h2>
      </main>

      {/* <Routes>
          <Route path="/dashboard" element={<AppLayout/>}>
            <Route  index element={<Dashboard/>} />
            <Route  path='employee' element={<App/>} ></Route>

           

          </Route>
      </Routes> */}

   </>
  );
}

function EmployeeSection({
  status,
  list,
  favs,
  dispatch,
}: {
  status: Status;
  list: Employee[];
  favs: string[];
  dispatch: Dispatch<FavAction>;
}) {
  if (status === 'loading') return <p role="status">Loading…</p>;
  if (status === 'error') return <p role="alert">Something went wrong.</p>;
  if (list.length === 0) return <EmptyState message="No employees match your search"></EmptyState>;
  return (
    <Panel title={`Team (${list.length})`}>
      <ul className="grid">
        {list.map((emp) => (
          <li key={emp.id}>
            <EmployeeCard
              employee={emp}
              showEmail={emp.isActive}
              isFav={favs.includes(emp.id)}
              onToggleFav={() => dispatch({ type: 'toggle', id: emp.id })}
            />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export default App;
