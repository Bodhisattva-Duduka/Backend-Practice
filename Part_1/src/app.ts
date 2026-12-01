import express, { type Request, type Response } from "express";

const app = express();

const PORT = 3000;

app.use(express.json());

const products = [
    {
        id: 1,
        name: "Samsung Galaxy S25",
        price: 79999,
        category: "electronics"
    },
    {
        id: 2,
        name: "iPhone 17",
        price: 89999,
        category: "electronics"
    },
    {
        id: 3,
        name: "Nike Air Max",
        price: 5999,
        category: "fashion"
    }
];

app.get("/api/products", (req: Request, res: Response) => {

    const { category } = req.query;

    const minPrice = Number(req.query.minPrice);
    const maxPrice = Number(req.query.maxPrice);

    console.log(minPrice + " " + maxPrice)

    let result = products;

    if (typeof category === "string") {
        result = products.filter(
            product => product.category === category
        );
        console.log("hi1");
    }
    if (typeof minPrice === "number" && typeof maxPrice === "number") {
        result = products.filter(
            product => Number(product.price) > minPrice && Number(product.price) < maxPrice 
        );
        console.log(result);
      }

    if(result.length == 0){
      return res.status(404).json({
        success : true,
        count : 0,
        message : "No data available"
      })
    }

    res.status(200).json({
        success: true,
        count: result.length,
        data: result
    });

});

app.get("/api/products/featured", (req: Request, res: Response) => {

    res.status(200).json({
        success: true,
        data: products.slice(0, 2)
    });

});

app.get("/api/products/:productId", (req: Request, res: Response) => {

    const productId = Number(req.params.productId);

    const product = products.find(
        product => product.id === productId
    );

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    res.status(200).json({
        success: true,
        data: product
    });

});

app.post("/api/products", (req: Request, res: Response) => {

    const { name, price, category } = req.body;

    const newProduct = {
        id: products.length + 1,
        name,
        price,
        category
    };

    products.push(newProduct);

    res.status(201).json({
        success: true,
        message: "Product created",
        data: newProduct
    });

});

app.delete("/api/products/:productId", (req: Request, res: Response) => {

    const productId = Number(req.params.productId);

    const productIndex = products.findIndex(
        product => product.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    products.splice(productIndex, 1);

    res.status(200).json({
        success: true,
        message: "Product deleted"
    });

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});