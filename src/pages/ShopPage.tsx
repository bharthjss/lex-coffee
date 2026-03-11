import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function ShopPage({ category: categoryProp }: { category?: string }) {
  const location = useLocation();
  const category = categoryProp || location.pathname.split('/').pop() || 'shop';
  
  // Base products
  const products = [
    {
      id: 1,
      name: 'Blasercafé Marrone ESE-Pads (20 Pads)',
      price: '11,50 €',
      image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80',
      category: 'bohnen'
    },
    {
      id: 2,
      name: 'Blasercafé Lilla e Rose ESE-Pads (20 Pads)',
      price: '11,50 €',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80',
      category: 'bohnen'
    },
    {
      id: 3,
      name: 'Lucaffè Mr. Exclusive ESE-Pads (150 Pads)',
      price: '47,00 €',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aef10?auto=format&fit=crop&q=80',
      category: 'bohnen'
    },
    {
      id: 4,
      name: 'Caffe Due Mani - Colombia decaf 500g',
      price: '18,50 €',
      image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&q=80',
      category: 'bohnen'
    },
    {
      id: 5,
      name: 'Lelit Bianca V3',
      price: '2.499,00 €',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80',
      category: 'maschinen',
    },
    {
      id: 6,
      name: 'Profitec Pro 300',
      price: '1.299,00 €',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80',
      category: 'maschinen',
    },
    {
      id: 7,
      name: 'Eureka Mignon Specialità',
      price: '429,00 €',
      image: 'https://images.unsplash.com/photo-1620189507195-68309c04c4d0?auto=format&fit=crop&q=80',
      category: 'maschinen',
    },
    {
      id: 8,
      name: 'Barista Starter Set',
      price: '89,90 €',
      image: 'https://images.unsplash.com/photo-1522012175249-fbcaf193adff?auto=format&fit=crop&q=80',
      category: 'shop',
    }
  ];

  // Filter based on route
  const filteredProducts = products.filter(p => {
    if (category === 'shop') return true;
    return p.category === category;
  });

  return (
    <div className="font-['Jost'] bg-[#F2F4F3] min-h-screen pt-12 pb-32">
        <div className="container mx-auto px-6 max-w-7xl">
            {/* Header / Breadcrumbs */}
            <div className="mb-12">
                <nav className="text-sm font-medium text-gray-500 flex items-center mb-4">
                <Link to="/" className="hover:text-[#7FBBA1] transition-colors">STARTSEITE</Link>
                <ChevronRight size={16} className="mx-2" />
                <span className="text-[#211815] uppercase">{category}</span>
                </nav>
                <h1 className="text-4xl font-bold tracking-wide text-[#211815] capitalize">
                    {category === 'bohnen' ? 'Bohnen & Pads' : category}
                </h1>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 gap-y-16">
                {filteredProducts.map((product) => (
                <div key={product.id} className="flex flex-col items-center group">
                    {/* Img Container */}
                    <div className="w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 flex justify-center items-center p-4 transition-all group-hover:-translate-y-2 duration-500">
                      <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-contain mix-blend-multiply filter contrast-125"
                      />
                    </div>
                    {/* Title */}
                    <h3 className="text-xl font-medium text-[#7FBBA1] text-center mb-2 px-2 h-14 overflow-hidden leading-tight font-['Jost']">
                        {product.name}
                    </h3>
                    {/* Price */}
                    <div className="text-lg font-bold text-[#211815] mb-6 tracking-wide">
                        {product.price}
                    </div>
                    {/* Button */}
                    <button className="px-8 py-2.5 bg-[#DCEBE5] hover:bg-[#7FBBA1] text-[#211815] hover:text-white rounded-full font-bold text-sm tracking-widest uppercase transition-colors">
                        In den Warenkorb
                    </button>
                </div>
                ))}
            </div>

            {/* Pagination Mock */}
            <div className="mt-24 flex justify-center text-lg font-medium">
                <div className="border border-gray-300 w-10 h-10 flex items-center justify-center bg-white text-gray-500 cursor-not-allowed">
                    1
                </div>
                <div className="border border-gray-300 w-10 h-10 flex items-center justify-center bg-white text-[#7FBBA1] border-l-0 cursor-pointer hover:bg-gray-50">
                    2
                </div>
                <div className="border border-gray-300 w-10 h-10 flex items-center justify-center bg-white text-[#7FBBA1] border-l-0 cursor-pointer hover:bg-gray-50">
                    {'\u2192'}
                </div>
            </div>
        </div>
    </div>
  );
}
