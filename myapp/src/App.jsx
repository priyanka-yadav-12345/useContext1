import { createContext, useContext } from 'react'
import './App.css'

const UserContext = createContext();

function App() {
 
  const user = { name: "abcd", role: "Admin" };

  return (
    <>
      <UserContext.Provider value={user}>
        <Parent />
      </UserContext.Provider>
    </>
  )
}

function Parent() {
  return <Child />
}

function Child() {
  return <GrandChild />
}

function GrandChild() {
  const { name, role } = useContext(UserContext);

  return <h3>Welcome {name} - your role is {role}</h3>;
}

export default App;