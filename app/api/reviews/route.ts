import { NextRequest, NextResponse } from 'next/server';
import { reviewService } from '@/lib/services/reviewService';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const menuItemId = searchParams.get('menuItemId');
    const userId = searchParams.get('userId');

    let reviews;
    if (menuItemId) {
      reviews = await reviewService.getByMenuItem(menuItemId);
    } else if (userId) {
      reviews = await reviewService.getByUserId(userId);
    } else {
      reviews = await reviewService.getAll();
    }

    return NextResponse.json(reviews);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = await reviewService.add(body);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
