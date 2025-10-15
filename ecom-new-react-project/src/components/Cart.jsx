import React, { useEffect, useState } from 'react';
import PrimaryNav from './PrimaryNav';
import { useLocation } from 'react-router-dom';
// import { MdDeleteForever } from "react-icons/md";

const Cart = () => {
  const location = useLocation();
  const { product } = location.state || {};

  const [quantity, setQuantity] = useState(1);
  // const [cart, setCart] = useState([]);

  // useEffect(() => {
  //   const storedCart = JSON.parse(localStorage.getItem('cart'));
  //   if (storedCart) {
  //     setCart(storedCart);
  //   }
  // }, []);

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleDecrease = () => {
    setQuantity(quantity - 1 >= 1 ? quantity - 1 : 1);
  };

  const calculateDiscount = () => {
    if (product && product.price) {
      const discount = product.price * 0.1;
      const cost = discount * quantity;
      return cost.toFixed(2);
    }
    return 0;
  };

  const calculateTotalAmount = () => {
    if (product && product.price) {
      const discount = product.price * 0.1 * quantity;
      const totalPrice = product.price * quantity;
      const totalAmount = totalPrice - discount;
      return totalAmount.toFixed(2);
    }
    return 0;
  };

  // const handleDelete = () => {
  //   setCart((prevCart) => {
  //     const updatedCart = prevCart.filter((item) => item.id !== product.id);
  //     return updatedCart;
  //   });
  // };

  return (
    <>
      <PrimaryNav />
      <div className="cart-container container-fluid">
        {product && (
          <div className="d-flex gap-5 shadow m-5">
            <img
              src={product.image_url}
              alt="avatar"
              style={{ width: '200px' }}
            />
            <div className="mt-3 px-5 py-2">
              <h2>{product.title}</h2>
              <h5>{product.brand}</h5>
              <p>{product.price}</p>

              <div className="d-flex mb-4 gap-5 justify-content-between">
                <div className='d-flex'>
                <button onClick={handleDecrease} className="button-custom">
                  -
                </button>

                <div className="button-input">
                  <input
                    type="text"
                    value={quantity}
                    readOnly
                    className="input-style"
                  />
                </div>

                <button onClick={handleIncrease} className="button-custom">
                  +
                </button>
                </div>

                {/* <button onClick={handleDelete} className="btn btn-danger">
                  <MdDeleteForever />
                </button> */}
              </div>

            </div>
          </div>
        )}

        <div className="m-5 heading-price shadow p-5">
          <h1 className="text-center mb-4">Price Details</h1>
          <div className="d-flex justify-content-between">
            <h2>Price</h2>
            <h2>₹{product?.price * quantity}</h2>
          </div>
          <div className="d-flex justify-content-between">
            <h2 className="text-success">Discount</h2>
            <h2 className="text-success">-₹{calculateDiscount()}</h2>
          </div>
          <div className="d-flex justify-content-between">
            <h2>Total Amount</h2>
            <h2>₹{calculateTotalAmount()}</h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;

// import React, { useEffect, useState } from 'react';
// import PrimaryNav from './PrimaryNav';
// import { useLocation } from 'react-router-dom';
// import { MdDeleteForever } from "react-icons/md";

// const Cart = () => {
//   const location = useLocation();
//   const { product } = location.state || {};
//   const [quantity, setQuantity] = useState(1);
//   const [cart, setCart] = useState([]);

//   useEffect(() => {
//     const storedCart = JSON.parse(localStorage.getItem('cart'));
//     if (storedCart) {
//       setCart(storedCart);
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem('cart', JSON.stringify(cart));
//   }, [cart]);

//   const handleIncrease = () => {
//     setQuantity(prevQuantity => prevQuantity + 1);
//   };

//   const handleDecrease = () => {
//     setQuantity(prevQuantity => (prevQuantity - 1 >= 1 ? prevQuantity - 1 : 1));
//   };

//   const calculateDiscount = () => {
//     if (product && product.price) {
//       const discount = product.price * 0.1;
//       const cost = discount * quantity;
//       return cost.toFixed(2);
//     }
//     return 0;
//   };

//   const calculateTotalAmount = () => {
//     if (product && product.price) {
//       const discount = product.price * 0.1 * quantity;
//       const totalPrice = product.price * quantity;
//       const totalAmount = totalPrice - discount;
//       return totalAmount.toFixed(2);
//     }
//     return 0;
//   };

//   const handleDelete = () => {
//     setCart(prevCart => {
//       const updatedCart = prevCart.filter(item => item.id !== product.id);
//       return updatedCart;
//     });
//   };

//   return (
//     <>
//       <PrimaryNav />
//       <div className="cart-container container-fluid">
//         {product && (
//           <div className="d-flex gap-5 shadow m-5">
//             <img
//               src={product.image_url}
//               alt="avatar"
//               style={{ width: '200px' }}
//             />
//             <div className="mt-3 px-5 py-2">
//               <h2>{product.title}</h2>
//               <h5>{product.brand}</h5>
//               <p>{product.price}</p>
//               <div className="d-flex mb-4 gap-5 justify-content-between">
//                 <div className='d-flex'>
//                   <button onClick={handleDecrease} className="button-custom">
//                     -
//                   </button>
//                   <div className="button-input">
//                     <input
//                       type="text"
//                       value={quantity}
//                       readOnly
//                       className="input-style"
//                     />
//                   </div>
//                   <button onClick={handleIncrease} className="button-custom">
//                     +
//                   </button>
//                 </div>
//                 <button onClick={handleDelete} className="btn btn-danger">
//                   <MdDeleteForever />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//         <div className="m-5 heading-price shadow p-5">
//           <h1 className="text-center mb-4">Price Details</h1>
//           <div className="d-flex justify-content-between">
//             <h2>Price</h2>
//             <h2>₹{product?.price * quantity}</h2>
//           </div>
//           <div className="d-flex justify-content-between">
//             <h2 className="text-success">Discount</h2>
//             <h2 className="text-success">-₹{calculateDiscount()}</h2>
//           </div>
//           <div className="d-flex justify-content-between">
//             <h2>Total Amount</h2>
//             <h2>₹{calculateTotalAmount()}</h2>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Cart;
