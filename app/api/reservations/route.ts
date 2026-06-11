import { NextRequest, NextResponse } from 'next/server';
import { reservationService } from '@/lib/services/reservationService';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    let reservations;
    if (userId) {
      reservations = await reservationService.getByUserId(userId);
    } else {
      reservations = await reservationService.getAll();
    }

    return NextResponse.json(reservations);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch reservations' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = await reservationService.create(body);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create reservation' },
      { status: 500 }
    );
  }
}
