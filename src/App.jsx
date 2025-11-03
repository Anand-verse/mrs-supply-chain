import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomeController from "./controllers/HomeController.jsx";
import ProductsController from "./controllers/ProductsController.jsx";
import Layout from "./components/Layout.jsx";

function App() {
return (
<Router>
<Layout>
<Routes>
<Route path="/" element={<HomeController />} />
<Route path="/products" element={<ProductsController />} />
</Routes>
</Layout>
</Router>
);
}


export default App;