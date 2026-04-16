import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateProduct from "./pages/CreateProduct";
import CreateMembers from "./pages/CreateMembers";
import Products from "./pages/Products";
import Members from "./pages/Members";
function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create-product" element={<CreateProduct />} />
          <Route path="/create-member" element={<CreateMembers />} />
          <Route path="/products" element={<Products />} />
          <Route path="/members" element={<Members />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;