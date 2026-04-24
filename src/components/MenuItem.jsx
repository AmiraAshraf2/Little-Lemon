const MenuItem = ({ title, description, price, imageUrl }) => {
  return (
    <div className="menu-item">
      <div className="item-details">
        <h4>{title}</h4>
        <p>{description}</p>
        <span className="price">{price}</span>
      </div>
      <div className="item-image">
        <img src={imageUrl} alt={title} />
      </div>
    </div>
  );
};

export default MenuItem