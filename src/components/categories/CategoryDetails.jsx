
import { useParams } from 'react-router-dom';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import useFetchProduct from '../hooks/UseFetchProduct';
import Loader from '../loading/Loader';
import { Link } from 'react-router-dom'
export default function CategoryDetails() {
  const {id } = useParams(); 
  
    const {data,error,isLoading}= useFetchProduct(`${import.meta.env.VITE_API_URL}/Categories/${id}` );     
  
 if(isLoading){

    return <Loader />
  }
 
return (
    <div className="container">
      {error && <div className="alert alert-danger">{error}</div>}

      <h1 className='mb-4 mt-4'>{data.name}</h1>
      <div className="row justify-content-center g-3">
        {data.products?.map((p) => (
          <div key={p.id} className="col-lg-3 text-center">
            <div className="card h-100 p-3">
              <img
                src={`https://placehold.co/600x400?text=${encodeURIComponent(
                  p.name
                )}`}
                alt={p.name}
                className="img-fluid mb-4"
              />
              <h3 className='mb-3'>{p.name}</h3>
            
              <span className='mb-3'>{p.price} $</span>

                <div className="text-center">
                              <Link to={`/products/${p.id}`}> Details </Link>
                </div>
            </div>
          </div>
        ))}
          {!data.products.length && (
          <div className="text-center text-muted">No Products found.</div>
        )}
      </div>
    </div>
  );
}