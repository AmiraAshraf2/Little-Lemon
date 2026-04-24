import MenuItem from './MenuItem'
const Menu = () => {
  const categories = ["Lunch", "Mains", "Desserts", "A La Carte", "Specials"];
  
  const menuItems = [
    {
      id: 1,
      title: "Greek Salad",
      description: "The famous greek salad of crispy lettuce, peppers, olives and our Chicag...",
      price: "$12.99",
      imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      title: "Brushetta",
      description: "Our Bruschetta is made from grilled bread that has been smeared with garli...",
      price: "$7.99",
      imageUrl: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      title: "Grilled Fish",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sed cursus...",
      price: "$14.99",
      imageUrl: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <section className="menu-section">
      <h3 className="section-title">ORDER FOR DELIVERY!</h3>
      
      <div className="categories">
        {categories.map((category, index) => (
          <button key={index} className="category-pill">{category}</button>
        ))}
      </div>

      <div className="menu-list">
        {menuItems.map(item => (
          <MenuItem 
            key={item.id}
            title={item.title}
            description={item.description}
            price={item.price}
            imageUrl={item.imageUrl}
          />
        ))}
      </div>
    </section>
  );
};

export default Menu