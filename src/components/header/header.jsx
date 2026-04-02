import "./header.css";
import banner from "../../image/banner.png";

function Header() {
  return (
    <div className="header container">
      <div className="navigation">
        <div className="logo">
          <i class="fa-brands fa-apple"></i>
        </div>

        <div className="nav-info">
          <ul>
            <li>
              <a href="">Store</a>
            </li>
            <li>
              <a href="">Mac</a>
            </li>
            <li>
              <a href="">iPad</a>
            </li>
            <li>
              <a href="">iPhone</a>
            </li>
            <li>
              <a href="">Watch</a>
            </li>
            <li>
              <a href="">Support</a>
            </li>
          </ul>
        </div>

        <div className="nav-end">
          <i class="fa-regular fa-moon"></i>
          <button className="admin-nav">Admin</button>
        </div>
      </div>

      <div className="header-main">
        <div className="header-main-title">
          <h2>iPhone 15 Pro</h2>
          <p>Titan. Kuchli. Professional.</p>
          <div>
            <a href="">Batafsil ma'lumot <i class="fa-solid fa-angle-right"></i></a>
            <a href="">Sotib olish <i class="fa-solid fa-angle-right"></i></a>
          </div>
        </div>

        <div className="header-main-main">
        <img src={banner} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Header;
