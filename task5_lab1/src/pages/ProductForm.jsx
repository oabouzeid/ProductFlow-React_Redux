import React, { useEffect, useState } from 'react'
import { Form } from 'react-bootstrap';
import { CustomButton } from '../StyledComponent/MainButton';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addProductAction, getProductByIdAction, updateProductAction } from '../store/slices/productSlice';



function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, products, isLoading } = useSelector((state) => state.product);

  const [productForm, setProductForm] = useState({
    name: "",
    price: 0,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id !== "0") {
      dispatch(getProductByIdAction(id));
    } else {
      setProductForm({ name: "", price: 0 });
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (id !== "0" && product && product.id == id) {
      setProductForm({
        name: product.name || "",
        price: product.price || 0,
      });
    }
  }, [product, id]);

  const inputHandler = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  }

  const validate = () => {
    const newErrors = {};
    if (!productForm.name.trim()) {
      newErrors.name = "Product name is required";
    }
    if (productForm.price <= 0) {
      newErrors.price = "Price must be greater than 0";
    }
    return newErrors;
  }

  const AddNewProduct = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      if (id === '0') {
        const numericIds = products
          .map(p => parseInt(p.id))
          .filter(id => !isNaN(id));
        
        const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 0;
        const newProduct = { 
          ...productForm, 
          id: (maxId + 1).toString() 
        };
        
        dispatch(addProductAction(newProduct)).unwrap().then(() => navigate("/products"));
      } else {
        dispatch(updateProductAction({ id, product: productForm })).unwrap().then(() => navigate("/products"));
      }
    } catch (err) {
      console.log("Error saving product", err);
    }
  }

  return (
    <>
      <div className='container mt-5 p-4 bg-white rounded shadow-sm' style={{ maxWidth: '600px' }}>
        <h1 className='text-center text-primary mb-4'>
          {id === "0" ? "Add New Product" : "Edit Product"}
        </h1>

        <Form onSubmit={AddNewProduct}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Product Name</Form.Label>
            <Form.Control 
              type="text" 
              placeholder="Enter Product Name"
              value={productForm.name}
              onChange={inputHandler}
              name='name'
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="fw-bold">Price ($)</Form.Label>
            <Form.Control 
              type="number" 
              placeholder="Enter Price"
              value={productForm.price}
              onChange={inputHandler}
              name='price'
              isInvalid={!!errors.price}
            />
            <Form.Control.Feedback type="invalid">
              {errors.price}
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-grid gap-2">
            <CustomButton type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Saving...
                </>
              ) : (
                id === "0" ? "Add Product" : "Update Product"
              )}
            </CustomButton>
            <CustomButton 
              type="button" 
              className="btn-secondary" 
              style={{ backgroundColor: '#6c757d' }}
              onClick={() => navigate("/products")}
            >
              Cancel
            </CustomButton>
          </div>
        </Form>
      </div>
    </>
  )
}



export default ProductForm;