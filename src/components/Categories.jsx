import phones from '../assets/Images/phones.jpg'
import laptops from '../assets/Images/laptops.jpg'
import accessories from '../assets/Images/accesories.jpg'
import gaming from '../assets/Images/gamimg.jpg'

const Categories = () => {
  return (
<section className="categories">
  <h2 className="section-title">Shop by Category</h2>
  <div className="categories-container">

    <div className="category-card">
      <img src={phones} alt="Phones" />
      <h3>Phones</h3>
    </div>

    <div className="category-card">
      <img src={laptops} alt="Laptops" />
      <h3>Laptops</h3>
    </div>

    <div className="category-card">
      <img src={accessories} alt="Accessories" />
      <h3>Accessories</h3>
    </div>

    <div className="category-card">
      <img src={gaming} alt="Gaming" />
      <h3>Gaming</h3>
    </div>

  </div>
</section>
  )
}

export default Categories