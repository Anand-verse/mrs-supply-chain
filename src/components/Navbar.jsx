import React from "react";
import { Link } from "react-router-dom";


const Navbar = () => (
<nav className="bg-blue-900 text-white py-4 px-6 shadow">
<div className="max-w-6xl mx-auto flex justify-between items-center">
<Link to="/" className="text-2xl font-bold tracking-wide">
MRS Supply Chain
</Link>
<div className="space-x-6">
<Link to="/" className="hover:text-blue-300 transition">Home</Link>
<Link to="/products" className="hover:text-blue-300 transition">Products</Link>
<Link to="/#services" className="hover:text-blue-300 transition">Services</Link>

</div>
</div>
</nav>
);


export default Navbar;