import prisma from "@/lib/prisma";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  await prisma.user.delete({
    where: {
      id: Number(id),
    },
  });

  return Response.json({
    message: "User deleted",
  });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  const body = await request.json();

  const user = await prisma.user.update({
    where: {
      id: Number(id),
    },
    data: {
      nama: body.nama,
      email: body.email,
    },
  });

  return Response.json(user);
}
