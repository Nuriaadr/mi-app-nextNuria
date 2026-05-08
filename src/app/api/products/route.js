/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Obtener una lista de productos
 *     description: Devuelve una lista de productos con sus detalles.
 *     tags:
 *       - Productos
 *     responses:
 *       200:
 *         description: Lista de productos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     description: El ID del producto
 *                     example: 1
 *                   name:
 *                     type: string
 *                     description: El nombre del producto
 *                     example: Laptop
 *                   price:
 *                     type: number
 *                     description: El precio del producto
 *                     example: 1000
 */

export async function GET() {
    const products = [
      { id: 1, name: "Laptop", price: 1000 },
      { id: 2, name: "Smartphone", price: 500 },
      { id: 3, name: "Tablet", price: 300 }
    ];
    
    return Response.json(products, { status: 200 });
  }
  