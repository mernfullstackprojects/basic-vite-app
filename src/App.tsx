import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './app/Home'
import ProductsPage from './app/products/Products'
function App() {

	return (
		<>
			<Router>
				<Routes>
					<Route path='/' element={<Home />} />
					<Route path='/products' element={<ProductsPage />} />
				</Routes>
			</Router>
		</>
	)
}

export default App
