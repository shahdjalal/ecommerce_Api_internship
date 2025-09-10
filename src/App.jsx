
import { Route, Routes } from 'react-router-dom'

import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Home from './pages/home/Home'
import Categories from './components/categories/Categories'
import CategoryDetails from './components/categories/CategoryDetails'
import Products from './components/products/Products'
import ProductDetails from './components/products/ProductDetails'
import Create from './pages/createPage/Create'
import { Bounce, ToastContainer } from 'react-toastify'
import CreateCategory from './pages/createPage/CreateCategory'

function App() {


  return (
    <>
    <Navbar/>
     <Routes>
      <Route path="/" element={<Home />}/>
       <Route path="/categories" element={<Categories />}/>
        <Route path="/category/:id" element={<CategoryDetails />} />
         <Route path="/products" element={<Products />} />
           <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/product/create" element={<Create />} />
             <Route path="/products/:id/edit" element={<Create />} />
             <Route path="/category/create" element={<CreateCategory />} />
             <Route path="/categories/:id/edit" element={<CreateCategory />} />
     </Routes>
     <Footer/>

      <ToastContainer
        position="top-right"
        autoClose={4998}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  )
}

export default App
