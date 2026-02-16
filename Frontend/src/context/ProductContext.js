import React, { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState({});

  // Fetch products from MongoDB Atlas
  useEffect(() => {
    fetchProducts();
    const savedBrands = localStorage.getItem('cosmeticStoreBrands');
    
    if (savedBrands) {
      setBrands(JSON.parse(savedBrands));
    } else {
      const defaultBrands = {
        perfumes: ['Chanel', 'Dior', 'Tom Ford', 'Versace'],
        moisturizers: ['Neutrogena', 'Olay', 'Cetaphil', 'L\'Oreal'],
        hairwax: ['American Crew', 'Gatsby', 'Set Wet', 'Beardo'],
        lipsticks: ['MAC', 'Maybelline', 'Revlon', 'Nykaa'],
        nailpolish: ['OPI', 'Essie', 'Sally Hansen', 'Lakme'],
        eyeliners: ['Urban Decay', 'Maybelline', 'Lakme', 'Nykaa']
      };
      setBrands(defaultBrands);
      localStorage.setItem('cosmeticStoreBrands', JSON.stringify(defaultBrands));
    }
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/products/all');
      const data = await response.json();
      if (data.success) {
        setProducts(data.products);
        console.log('Products loaded:', data.products.length);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const addProduct = async () => {
    await fetchProducts();
  };

  const deleteProduct = async () => {
    await fetchProducts();
  };

  const migrateLocalToMongoDB = async () => {
    const localProducts = localStorage.getItem('cosmeticStoreProducts');
    if (!localProducts) return { success: false, message: 'No local products found' };
    
    try {
      const products = JSON.parse(localProducts);
      let added = 0;
      
      for (const product of products) {
        const response = await fetch('http://localhost:8000/api/products/add', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: product.name,
            price: product.price,
            category: product.category,
            type: product.type,
            image: product.image
          })
        });
        const data = await response.json();
        if (data.success) added++;
      }
      
      await fetchProducts();
      return { success: true, added };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const getProductsByType = (type) => {
    return products.filter(product => product.type === type);
  };

  const getBrandsByCategory = (category) => {
    return brands[category] || [];
  };

  const deleteBrand = (category, brandName) => {
    const updatedBrands = {
      ...brands,
      [category]: brands[category].filter(brand => brand !== brandName)
    };
    setBrands(updatedBrands);
    localStorage.setItem('cosmeticStoreBrands', JSON.stringify(updatedBrands));
  };

  const addBrand = (category, brandName) => {
    const updatedBrands = {
      ...brands,
      [category]: [...(brands[category] || []), brandName]
    };
    setBrands(updatedBrands);
    localStorage.setItem('cosmeticStoreBrands', JSON.stringify(updatedBrands));
  };

  return (
    <ProductContext.Provider value={{
      products,
      brands,
      addProduct,
      deleteProduct,
      getProductsByType,
      getBrandsByCategory,
      deleteBrand,
      addBrand,
      fetchProducts,
      migrateLocalToMongoDB
    }}>
      {children}
    </ProductContext.Provider>
  );
};