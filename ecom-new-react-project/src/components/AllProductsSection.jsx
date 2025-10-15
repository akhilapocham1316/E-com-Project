import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'
import ProductsHeader from './ProductsHeader'
import { useNavigate } from 'react-router-dom'

const AllProductsSection = () => {

   const navigate = useNavigate();

  const sortbyOptions = [{
    optionId: 'PRICE_HIGH',
    displayText: 'Price (High-Low)',
  }, {
    optionId: 'PRICE_LOW',
    displayText: 'Price (Low-High)',
  }]

  const [activeOptionId, setActiveOptionId] = useState(sortbyOptions[0].optionId)
  const [data, setData] = useState([])
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchData();
  }, [activeOptionId])

  const jwtToken = Cookies.get('jwt_token');

  const fetchData = async () => {
    try {
      const res = await axios.get(`https://apis.ccbp.in/products?sort_by=${activeOptionId}`, {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      })
      const data = res.data;
      setData(data.products)
    }
    catch (error) {
      console.log(error)
    }
  }

  const updateActiveOptionId = optionId => {
    setActiveOptionId(optionId)
  }

  const handleCartClick = product => {
    navigate('/cart', { state: { product } });
};

  return (
    <>
      <ProductsHeader activeOptionId={activeOptionId}
        sortbyOptions={sortbyOptions}
        updateActiveOptionId={updateActiveOptionId} />

      <div className='card-parent'>

        {data.map((product) => {
          return (
            <div key={product.id}>
              <div className="card shadow">
                <img src={product.image_url} className="card-img-top" alt="img-products" />
                <div className="card-body">
                  <h5 className="card-title">{product.title}</h5>

                  <div className='d-flex justify-content-between mb-2 flex-wrap'>
                    <p className="card-text">{product.brand}</p>
                    <button className="btn btn-primary" onClick={() => handleCartClick(product)}>
                    <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-img.png" alt="cart" className="cart-img" />
                  </button>
                  </div>

                  <div className='d-flex justify-content-between flex-wrap'>
                    <p className='bold'>Rs. {product.price}/-</p>
                    <p className='rating'>{product.rating}</p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}

      </div>

    </>
  )
}

export default AllProductsSection


