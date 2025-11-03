import React from "react";


const services = [
{
title: "Logistics Optimization",
desc: "Enhance delivery efficiency and reduce operational costs with intelligent logistics solutions.",
},
{
title: "Procurement Management",
desc: "Streamline sourcing and vendor management with digital procurement tools.",
},
{
title: "Inventory Solutions",
desc: "Achieve visibility and control with smart inventory tracking and forecasting systems.",
},
];


const Services = () => (
<section className="py-20 px-6 md:px-16 bg-white">
<div className="text-center mb-10">
<h2 className="text-3xl font-bold mb-4">Our Services</h2>
<p className="text-gray-600 max-w-2xl mx-auto">
From planning to execution, we help businesses streamline their supply chains and improve efficiency.
</p>
</div>
<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
{services.map((s, i) => (
<div
key={i}
className="p-8 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
>
<h3 className="text-xl font-semibold mb-2 text-blue-900">{s.title}</h3>
<p className="text-gray-700 leading-relaxed">{s.desc}</p>
</div>
))}
</div>
</section>
);


export default Services;