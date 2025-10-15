import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner';
import { useNavigate } from 'react-router-dom';

const apiStatusConstants = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    inProgress: 'IN_PROGRESS',
}

const PrimeDealsSection = () => {

    const [primeDeals, setPrimeDeals] = useState([])
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

    const navigate = useNavigate();

    useEffect(() => {
        getPrimeDeals()
    }, [])

    const getPrimeDeals = async () => {
        setApiStatus(apiStatusConstants.inProgress)

        const jwtToken = Cookies.get('jwt_token');

        try {
            const response = await fetch("https://apis.ccbp.in/prime-deals", {
                headers: {
                    Authorization: `Bearer ${jwtToken}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                // console.log(data)
                setPrimeDeals(data.prime_deals)
                setApiStatus(apiStatusConstants.success);
            } else {
                setApiStatus(apiStatusConstants.failure);
            }
        } catch (error) {
            console.log(error);
            setApiStatus(apiStatusConstants.failure);
        }
    }

    const handleCartClick = product => {
        navigate('/cart', { state: { product } });
    };

    const renderPrimeDealsList = () => (
        <>
            <h1 className="text-center">Exclusive Prime Deals</h1>
            <div className='card-parent'>

                {primeDeals.map((product) => {
                    return (

                        <div key={product.id}>
                            <div className="card shadow">
                                <img src={product.image_url} className="card-img-top" alt="img-products" />
                                <div className="card-body">
                                    <h5 className="card-title">{product.title}</h5>

                                    <div className='d-flex justify-content-between mb-2'>
                                        <p className="card-text">{product.brand}</p>
                                        <button className="btn btn-primary" onClick={() => handleCartClick(product)}>
                                            <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-img.png" alt="cart" className="cart-img" />
                                        </button>
                                    </div>

                                    <div className='d-flex justify-content-between'>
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

    const renderPrimeDealsFailureView = () => (

        <div className='mx-auto' style={{ width: "95vw" }}>
            <img
                src="https://assets.ccbp.in/frontend/react-js/exclusive-deals-banner-img.png"
                alt="Register Prime"
                className=" img-fluid"
            />
        </div>
        // <img
        //     src="https://assets.ccbp.in/frontend/react-js/exclusive-deals-banner-img.png"
        //     alt="Register Prime"
        //     className=" img-fluid mx-auto d-flex register-prime-image"
        // />

    )

    const renderLoadingView = () => (
        <div className="products-loader-container">
            <Loader type="BallTriangle" color="#00BFFF" height={70} width={70} className="spinner" />
        </div>
    )

    switch (apiStatus) {
        case apiStatusConstants.success:
            return renderPrimeDealsList()
        case apiStatusConstants.failure:
            return renderPrimeDealsFailureView()
        case apiStatusConstants.inProgress:
            return renderLoadingView()
        default:
            return null
    }
}

export default PrimeDealsSection


    //   const getPrimeDeals = async () => {
    //     setApiStatus(apiStatusConstants.inProgress)

    //     const jwtToken = Cookies.get('jwt_token')

    //     const apiUrl = 'https://apis.ccbp.in/prime-deals'
    //     const options = {
    //       headers: {
    //         Authorization: `Bearer ${jwtToken}`,
    //       },
    //       method: 'GET',
    //     }

    //     try {
    //       const response = await fetch(apiUrl, options)
    //       if (response.ok === true) {
    //         const fetchedData = await response.json()
    //         const updatedData = fetchedData.prime_deals.map((product) => ({
    //           title: product.title,
    //           brand: product.brand,
    //           price: product.price,
    //           id: product.id,
    //           imageUrl: product.image_url,
    //           rating: product.rating,
    //         }))
    //         setPrimeDeals(updatedData)
    //         setApiStatus(apiStatusConstants.success)
    //       } else if (response.status === 401) {
    //         setApiStatus(apiStatusConstants.failure)
    //       }
    //     } catch (error) {
    //       console.log(error)
    //       setApiStatus(apiStatusConstants.failure)
    //     }
    //   }
