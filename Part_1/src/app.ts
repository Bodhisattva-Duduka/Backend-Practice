import express, { type ErrorRequestHandler, type Request, type Response, type NextFunction } from "express";
import morgan from "morgan";
import productRouter from "./routes/products.services";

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
        name: "Samsung Galaxy S25FE",
        price: 35000,
        category: "electronics"
    },
    {
        id: 3,
        name: "iPhone 17",
        price: 89999,
        category: "electronics"
    },
    {
        id: 4,
        name: "Nike Air Max",
        price: 5999,
        category: "fashion"
    }
];

// app.use((req, res, next) => {
//   console.log("Middleware 2");

//   const error = new Error("Something failed");

//   next(error);
// });

// const errorHandler : ErrorRequestHandler = (err , req, res ,next ) => {
//     console.log("Error handler executed");

//     res.status(500).json({
//         message: err.message,
//     });
// }

// app.use(errorHandler)


// app.use('/api/products' , productRouter)

app.use((req : Request, res : Response , next : NextFunction) => {
    console.log(`originalURL: ${req.originalUrl} method: ${req.method}`);

    next();
    })


app.get("/api/products", (req: Request, res: Response) => {

    const { category } = req.query;

    const minPriceParam = req.query.minPrice;
    const maxPriceParam = req.query.maxPrice;

    const sort = req.query.sort


    let result = products;

    if (typeof category === "string") {
        result = result.filter(
            product => product.category === category
        );
    }



    if (typeof minPriceParam === "string") {

        const minPrice = Number(minPriceParam)

        if(Number.isFinite(minPrice)){
          result = result.filter(
              product => product.price >= minPrice,
          );
        }

      }


    if (typeof maxPriceParam === "string") {

        const maxPrice = Number(maxPriceParam)


        if(Number.isFinite(maxPrice)){
          result = result.filter(
              product => product.price <= maxPrice
          );
        }

      }

    if (typeof sort === "string"){
      if(sort === "price"){
        result = result.sort((a,b) => a.price - b.price)
      }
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

// app.get("/api/products/:productId", (req: Request, res: Response) => {

//     const productId = Number(req.params.productId);

//     const product = products.find(
//         product => product.id === productId
//     );

//     if (!product) {
//         res.status(404).json({
//             success: false,
//             message: "Product not found"
//         });
//         return;
//     }

//     res.status(200).json({
//         success: true,
//         data: product
//     });

// });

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