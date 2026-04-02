import "./asosiy.css";
import products from "../../api.js";
console.log(products);

function Asosiy() {
  return (
    <div className="container asosiy">
      <div className="asosiy-title">
        <h1>Mahsulotlar<i class="fa-solid fa-angle-right"></i></h1>
      </div>

      <div className="products">
        {products.map((item) => {
          return item.price > 1000 ? (
            <div key={item.id} className="product-card">
              <div className="product-img">
                <img src={item.image} alt="" />
              </div>

              <h2 className="product-name">{item.name}</h2>
              {item.sale > 0 ? (
                <p className="product-price">
                  <span className="old-price">${item.price}</span>
                  <span className="new-price">
                    ${Math.floor(Math.random() * 1500)}
                  </span>
                </p>
              ) : (
                <p className="product-price">{item.price}</p>
              )}
            </div>
          ) : (
            <div key={item.id} className="product-border">
              <div className="product-img">
                <img src={item.image} alt="" />
              </div>

              <h2 className="product-name">{item.name}</h2>
              {item.sale > 0 ? (
                <p className="product-price">
                  <span className="old-price">${item.price}</span>
                  <span className="new-price">
                    ${Math.floor(Math.random() * 1500)}
                  </span>
                </p>
              ) : (
                <p className="product-price">{item.price}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Asosiy;
