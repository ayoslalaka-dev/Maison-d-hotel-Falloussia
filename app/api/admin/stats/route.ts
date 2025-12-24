import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function GET() {
    try {
        const [
            totalBookings,
            pendingBookings,
            confirmedBookings,
            recentBookings
        ] = await Promise.all([
            prisma.booking.count(),
            prisma.booking.count({ where: { status: 'PENDING' } }),
            prisma.booking.count({ where: { status: 'CONFIRMED' } }),
            prisma.booking.findMany({
                take: 5,
                orderBy: { createdAt: 'desc' }
            })
        ]);

        return NextResponse.json({
            success: true,
            stats: {
                totalBookings,
                pendingBookings,
                confirmedBookings,
                occupiedRooms: confirmedBookings, // Simplified logic: confirmed = occupied for now
                recentBookings
            }
        });

    } catch (error) {
        console.error('Admin stats error:', error);
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la récupération des statistiques' },
            { status: 500 }
        );
    }
}
