import About from './Pages/About'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Home from './Pages/Home'
import Products from './Pages/Products'

const routes = [
    { path: '/about', element: <About /> },
    { path: '/products', element: <Products /> },
    { path: '/', element: <Home /> },
    { path: '/login', element: <Login /> },
    { path: '/signup', element: <Signup /> },
]
export default routes