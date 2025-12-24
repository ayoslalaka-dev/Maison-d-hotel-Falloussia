import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { arrival, departure, guests, roomId, name, email, phone } = body;

        if (!arrival || !departure || !guests || !roomId || !name || !email) {
            return NextResponse.json(
                { success: false, error: 'Champs obligatoires manquants' },
                { status: 400 }
            );
        }

        // Simple check for availability could go here in a real app

        const newBooking = await prisma.booking.create({
            data: {
                arrival: new Date(arrival),
                departure: new Date(departure),
                guests: parseInt(guests),
                roomId,
                name,
                email,
                phone: phone || null,
                status: 'PENDING'
            }
        });

        return NextResponse.json({ success: true, booking: newBooking }, { status: 201 });

    } catch (error) {
        console.error('Booking error:', error);
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la réservation' },
            { status: 500 }
        );
    }
}
