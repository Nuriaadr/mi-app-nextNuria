/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Obtener una lista de usuarios
 *     description: Devuelve una lista de usuarios con sus detalles.
 *     tags:
 *       - Usuarios
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     description: El ID del usuario
 *                     example: 1
 *                   name:
 *                     type: string
 *                     description: El nombre del usuario
 *                     example: Juan Pérez
 *                   email:
 *                     type: string
 *                     description: El correo electrónico del usuario
 *                     example: juan@example.com
 */
export async function GET() {
  const users = [
    { id: 1, name: "Juan Pérez", email: "juan@example.com" },
    { id: 2, name: "María López", email: "maria@example.com" },
    { id: 3, name: "Carlos Gómez", email: "carlos@example.com" },
  ];

  return Response.json(users, { status: 200 });
}
