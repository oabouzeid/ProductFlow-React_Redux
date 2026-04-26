import React, { useEffect } from 'react'
import { FaStar } from 'react-icons/fa';
import { CustomButton } from '../StyledComponent/MainButton';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductByIdAction } from '../store/slices/productSlice';

function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { product, isLoading, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getProductByIdAction(id));
  }, [id, dispatch]);

  return (
    <>
      <div className='container mt-5'>
        <div className='card shadow-sm border-0 rounded-4 overflow-hidden'>
          <div className='card-header bg-primary text-white p-4 text-center'>
            <h2 className='mb-0'>Product Information</h2>
          </div>
          <div className='card-body p-5'>
            {isLoading && <div className="text-center my-4"><div className="spinner-border text-primary" role="status"></div><p>Loading product details...</p></div>}
            {error && <div className="alert alert-danger">Error: {error.message || "Failed to load product details"}</div>}
            {!isLoading && !error && product && (
              <>
                <div className='row align-items-center'>
                  <div className='col-md-8'>
                    <div className='mb-4'>
                      <label className='text-muted small text-uppercase fw-bold'>Product ID</label>
                      <p className='fs-3 fw-bold text-dark'>#{product.id}</p>
                    </div>
                    <div className='mb-4'>
                      <label className='text-muted small text-uppercase fw-bold'>Product Name</label>
                      <p className='fs-2 fw-semibold text-primary'>{product.name}</p>
                    </div>
                    <div className='mb-4'>
                      <label className='text-muted small text-uppercase fw-bold'>Price</label>
                      <p className='fs-2 fw-bold text-success'>${product.price}</p>
                    </div>
                    <div className='rate mb-4'>
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className='fs-4 text-warning me-1'/>
                      ))}
                      <span className='ms-2 text-muted'>(5.0 Rating)</span>
                    </div>
                  </div>  
                </div>
                
                <hr className='my-4' />
                
                <div className='d-flex justify-content-between'>
                  <Link to="/products">
                    <CustomButton style={{ backgroundColor: '#6c757d' }}> Back to Inventory </CustomButton>
                  </Link>
                  <Link to={`/products/${product.id}/edit`}>
                    <CustomButton> Edit Product </CustomButton>
                  </Link>
                </div>
              </>
            )}
        </div>
        </div>
      </div>
    </>
  )
}

export default ProductDetails;