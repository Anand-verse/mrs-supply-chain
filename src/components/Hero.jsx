import React from "react";


const Hero = () => (
<section className="flex flex-col items-center justify-center text-center h-[80vh] bg-blue-900 text-white px-4 md:px-20">
<h1 className="text-4xl md:text-6xl font-bold mb-6 transition-all duration-300 hover:text-blue-300">
Supply Chain Solutions That Drive Growth
</h1>
<p className="max-w-2xl text-lg text-gray-200 mb-8">
We help businesses transform operations through innovative supply chain management and technology solutions.
</p>
<button className="bg-white text-blue-900 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition">
Learn More
</button>
</section>
);


export default Hero;