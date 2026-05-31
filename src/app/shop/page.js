import { client } from '../../sanity/lib/client'

async function getProducts() {
  try {
    // If you haven't set up Sanity yet, this will fail gracefully and return a dummy array
    const products = await client.fetch(`*[_type == "product" && isActive == true] {
      _id,
      title,
      price,
      "imageUrl": images[0].asset->url,
      type
    }`);
    return products;
  } catch (e) {
    console.log("Sanity not configured, returning mock data");
    return [
      {
        _id: '1',
        title: 'Morning Affirmation Deck',
        price: 2500,
        imageUrl: null,
        type: 'affirmation_cards'
      },
      {
        _id: '2',
        title: 'Undated Minimalist Planner',
        price: 3200,
        imageUrl: null,
        type: 'planner_insert'
      },
      {
        _id: '3',
        title: 'Floral Habit Tracker (Digital)',
        price: 800,
        imageUrl: null,
        type: 'printable'
      }
    ];
  }
}

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-16 flex-grow">
      <div className="text-center mb-16">
        <span className="inline-block py-1 px-3 rounded-full bg-accent text-secondary text-sm font-medium tracking-widest uppercase mb-4 shadow-sm border border-white/50">
          The Stationery Shop
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Curated Goods for Gentle Days</h1>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product._id} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm border border-accent hover:shadow-lg transition-all duration-300">
            {/* Image Container */}
            <div className="w-full h-64 bg-accent/30 relative overflow-hidden flex items-center justify-center">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-secondary">
                  <span className="font-serif text-2xl font-bold italic">S</span>
                </div>
              )}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium tracking-wider text-secondary uppercase shadow-sm">
                {product.type.replace('_', ' ')}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-serif text-foreground mb-2 leading-snug group-hover:text-secondary transition-colors">
                {product.title}
              </h3>
              <p className="text-foreground/60 mb-6 font-medium">
                ${(product.price / 100).toFixed(2)}
              </p>
              
              <button className="mt-auto w-full py-3 bg-white border border-secondary/30 text-secondary rounded-full font-medium hover:bg-secondary hover:text-white hover:border-secondary transition-colors shadow-sm">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
