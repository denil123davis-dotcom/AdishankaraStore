import { Product } from '../types/Product';

export const products: Product[] = [
// Records
{
id: 1,
name: "Fair Record with Graph",
category: "records",
price: 65,
image: "public/fair.webp",
description: "High-quality fair record notebook with graph pages. Perfect for lab experiments and data recording.",
inStock: true
},
{
id: 2,
name: "Fair Record without Graph",
category: "records",
price: 65,
image: "public/fair.webp",
description: "High-quality fair record notebook with blank lined pages for general academic use.",
inStock: true
},
{
id: 3,
name: "Rough Record",
category: "records",
price: 35,
image: "public/result_rough.webp",
description: "Rough work notebook for practice problems.",
inStock: true
},
{
id: 4,
name: "Notebook",
category: "records",
price: 50,
image: "public/notebook copy.webp",
description: "notebook for practice problems.",
inStock: true
},

// Tutorials
{
id: 5,
name: "Tutorial Book",
category: "tutorials",
price: 25,
image: "public/result_tutorial.webp",
description: "tutorial book designed for all subjects. Perfect for notes, assignments, and practice work across different academic areas.",
inStock: true
},

// Files
{
id: 6,
name: "Files",
category: "a4-sheets",
price: 10,
image: "public/result_fille.jpg",
description: "Premium quality Files. Perfect for hold assignments and your belongings.",
inStock: true
},
// A4 Sheets
{
id: 7,
name: "A4 Sheets",
category: "a4-sheets",
price: 1,
image: "public/Pi7_image (1).jpg",
description: "Premium quality A4 size paper sheets. Perfect for assignments and printing.",
inStock: true
},
{
id: 8,
name: "A4 Sheets Pack (100 sheets)",
category: "a4-sheets",
price: 100,
image: "public/Pi7_image (2).jpg",
description: "Small pack of high-quality A4 sheets for occasional use.",
inStock: true
},

// Pens
{
id: 9,
name: "Blue Ballpoint Pen",
category: "pens",
price: 10,
image: "public/blueball.webp",
description: "Smooth writing blue ballpoint pen. Essential for all writing needs.",
inStock: true
},
{
id: 10,
name: "Black Ballpoint Pen",
category: "pens",
price: 10,
image: "public/blackgel.webp",
description: "Smooth writing black ballpoint pen. Essential for all writing needs.",
inStock: true
},
{
id: 11,
name: "Blue Gel Pen",
category: "pens",
price: 15,
image: "public/bluegel.webp",
description: "Premium blue gel pen with smooth ink flow and comfortable grip.",
inStock: true
},
{
id: 12,
name: "Black Gel Pen",
category: "pens",
price: 15,
image: "public/blackgel.webp",
description: "Premium black gel pen with smooth ink flow and comfortable grip.",
inStock: true
},
{
id: 13,
name: "Pencils",
category: "pens",
price: 10,
image: "public/pencil.webp",
description: "Smooth pencil. Essential for all writing needs.",
inStock: true
},

// Uniforms
{
id: 14,
name: "Adi Shankara Shirt",
category: "uniforms",
price: 300,
image: "public/result_Pi7_image (1).jpg",
description: "Official Adi Shankara shirt. Available in all sizes.",
inStock: true
},
{
id: 15,
name: "Adi Shankara Pants",
category: "uniforms",
price: 325,
image: "public/result_image.png",
description: "Official Adi Shankara pants .",
inStock: true
},
{
id: 16,
name: "Adi Shankara Lab Coat",
category: "uniforms",
price: 400,
image: "public/result_image (1).png",
description: "Professional lab coat for laboratory sessions and medical practicals.",
inStock: true
}
];

export const categories = [
{ id: 'all', name: 'All Products', icon: '🛍️' },
{ id: 'records', name: 'Records & Notebooks', icon: '📓' },
{ id: 'tutorials', name: 'Tutorial Book', icon: '📚' },
{ id: 'a4-sheets', name: 'A4 Sheets', icon: '📄' },
{ id: 'pens', name: 'Pens & Stationery', icon: '✒️' },
{ id: 'uniforms', name: 'Adi Shankara Uniforms', icon: '👕' }
];