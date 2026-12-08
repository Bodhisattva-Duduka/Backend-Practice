import { Router } from "express";
import { type Request , type Response } from "express";

const productRouter = Router();


productRouter.get('/', (req: Request, res : Response) => {
  res.status(200).json({
    data : "products"
  })
})


productRouter.post('/' , (req : Request , res : Response) => {
  res.status(200).json({
    data : req.body
  })
})


productRouter.get('/:productId', (req : Request , res : Response) => {

  res.status(200).json({
    id : req.params.productId,
    price : 492
  })
})

productRouter.delete('/:productId' , (req : Request , res : Response) => {
  res.status(200).json({
    id : req.params.productId,
    message : `deleted ${req.params.productId}`
  })
})


export default productRouter;