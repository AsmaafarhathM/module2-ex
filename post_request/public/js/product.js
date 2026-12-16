const onSubmitHandler = (e) => {
    e.preventDefault(); // Prevent default page reload
    console.log('Submit function called');

    const product = e.target.productName.value;
    const obj = {
        productName: product
    };

    axios.post('http://localhost:3000/api/products', obj)
        .then((result) => {
            console.log('Value returned from server:', result.data.value);
        })
        .catch((err) => {
            console.error('Error adding product:', err);
        });
};
