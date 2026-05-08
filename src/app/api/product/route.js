/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Agregar un nuevo producto
 *     description: Crea un nuevo producto con nombre y precio.
 *     tags:
 *       - Productos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *                 description: El nombre del producto
 *                 example: Monitor
 *               price:
 *                 type: number
 *                 description: El precio del producto
 *                 example: 250
 *     responses:
 *       201:
 *         description: Producto agregado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Producto agregado
 *                 product:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: Monitor
 *                     price:
 *                       type: number
 *                       example: 250
 *       400:
 *         description: Nombre y precio son requeridos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Nombre y precio son requeridos
 *       500:
 *         description: Error en la solicitud
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error en la solicitud
 */

export async function POST(req) {
  try {
    const body = await req.json();

    if (!body.name || !body.price) {
      return Response.json(
        { message: "Nombre y precio son requeridos" },
        { status: 400 },
      );
    }

    return Response.json(
      { message: "Producto agregado", product: body },
      { status: 201 },
    );
  } catch (error) {
    return Response.json({ message: "Error en la solicitud" }, { status: 500 });
  }
}
