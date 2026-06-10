import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getUserFromRequest();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const waterLogs = await prisma.waterLog.findMany({
      where: {
        userId: user.id,
        timestamp: {
          gte: today,
        },
      },
    });

    const total = waterLogs.reduce((sum, log) => sum + log.amount, 0);

    return NextResponse.json({ total, logs: waterLogs });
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

    const { amount } = await req.json();

    if (amount === undefined) {
      return NextResponse.json({ error: 'Amount is required' }, { status: 400 });
    }

    const log = await prisma.waterLog.create({
      data: {
        amount: parseFloat(amount),
        userId: user.id,
      },
    });

    return NextResponse.json({ success: true, log });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
