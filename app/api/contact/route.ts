import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { nom, prenom, email, telephone, message } = body;

        // Basic validation
        if (!nom || !email || !message) {
            return NextResponse.json(
                { success: false, error: 'Champs obligatoires manquants' },
                { status: 400 }
            );
        }

        const contact = await prisma.contact.create({
            data: {
                nom,
                prenom: prenom || '',
                email,
                telephone: telephone || null,
                message,
            },
        });

        return NextResponse.json({ success: true, contact }, { status: 201 });
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return NextResponse.json(
            { success: false, error: 'Erreur serveur interne' },
            { status: 500 }
        );
    }
}
