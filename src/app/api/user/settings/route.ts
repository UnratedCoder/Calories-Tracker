import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function PUT(req: Request) {
  try {
    const user = await getUserFromRequest();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { targetCalories, targetWater } = await req.json();

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        targetCalories: targetCalories !== undefined ? parseInt(targetCalories) : undefined,
        targetWater: targetWater !== undefined ? parseFloat(targetWater) : undefined,
      },
    });

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
