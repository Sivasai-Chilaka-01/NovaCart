import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { IoIosAdd, IoIosStar } from 'react-icons/io'
import { IoBagAdd } from 'react-icons/io5'

const HomePage = () => {
    const [products, setProducts] = useState([])
    useEffect(() => {
        fetchproducts()
    }, [])
    const fetchproducts = async () => {
        const { data } = await axios("https://cdn.jsdelivr.net/gh/adarshahelvar/NovaCart/products.json")
        setProducts(data)
    }
    return (
        <div>
            <div className='container-fluid text-white d-flex align-items-center shadow'
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1800&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "400px"
                }}>
                <div className='ms-5'>
                    <h6 className='text-info fw-bold'> NEW COLLECTION </h6>
                    <h1 className=' display-5 fw-bold'> Shop reliable products for <br /> every work and life</h1>
                    <h3 className='lead'>Curated electronic,fashion,home goods and accessories with a fast local cart<br /> experience</h3>
                </div>
                <div className='glass-card d-flex  ms-5 mt-5 flex-row bg-white bg-opacity-25 border-light border rounded fw-bold fs-6'
                    style={{ width: "35%", WebkitBackdropFilter: "blur(12px)" }}>
                    <div className="ps-4 flex-fill ">
                        <h2>50 </h2>
                        <p>Products </p>

                    </div>
                    <div className="ps-4 flex-fill border-start">
                        <h2>5 </h2>
                        <p> Pages</p>
                    </div>
                    <div className="ps-4 flex-fill border-start">
                        <h2> 24h</h2>
                        <p> Dispatch </p>

                    </div>
                </div>

            </div>

            <div className="row" style={{ margin: "50px 90px" }}>
                <h2>Products</h2>
                <div className="d-flex justify-content-between">
                    <p>Showing 1-10 of 50 <br /> products</p>
                    <select className="form-select w-75 p-1 h-50 px-3" >
                        <option value="featured">Featured</option>
                        <option value="highToLow">High To Low</option>
                        <option value="lowToHigh">Low To High</option>
                        <option value="A-Z">A-Z</option>
                        <option value="a-z">a-z</option>
                    </select>
                </div>
        
            {
                products && products.length > 0 ? products.map((prod, i) => (
                    <div className="col-lg-3 mb-4" key={i}>
                        <div className="card">
                            <img src={prod.image} alt={prod.name} />
                            <div className="d-flex justify-content-between me-3 ms-3 mt-3">
                                <h6 className="border border-1 p-1 fs-6 rounded-5 bg-success-subtle text-success fw-bold">{prod.category}</h6>
                                <h6 className='text-warning'><IoIosStar className='text-warning mb-1'/>{prod.rating}</h6>
                            </div>
                            <h6 className='fw-bold me-3 ms-3 mt-1 fs-6'>{prod.name}</h6>
                            <p className='me-3 ms-3 mt-4 text-light-emphasis'>{prod.description}</p>
                                <div className='d-flex justify-content-between me-3 ms-3 mt-2'>
                                    <h5 className='fw-bold'>${prod.price}</h5>
                                    <button className='btn btn-dark mb-3 text-center px-3 py-1' onClick={() => addHandler(prod)}><IoBagAdd className='mb-1' /> Add</button>
                                </div>

                        </div>
                    </div>
                )) : (
                    <p>No products available.</p>
                )
            }
            </div>
        </div>
    )
}

export default HomePage