import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getUserFromRequest();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const logs = await prisma.weightLog.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        timestamp: 'asc',
      },
    });

    return NextResponse.json({ logs });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getUserFromRequest();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { weight } = await req.json();

    if (weight === undefined) {
      return NextResponse.json({ error: 'Weight is required' }, { status: 400 });
    }

    const numericWeight = parseFloat(weight);

    const log = await prisma.weightLog.create({
      data: {
        weight: numericWeight,
        userId: user.id,
      },
    });

    await prisma.user.update({
      where: { id: user.id },
      data: { currentWeight: numericWeight },
    });

    return NextResponse.json({ success: true, log });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
