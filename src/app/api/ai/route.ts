import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();
        const lastMessage = messages[messages.length - 1].content;

        // Simulate some logic to respond to different topics
        let response = "I'm YESUA AI, your marketplace assistant. I can help you find handmade treasures, manage your shop, or track orders.";

        if (lastMessage.toLowerCase().includes('dress')) {
            response = "We have beautiful traditional Habesha dresses from our top artisans in Addis Ababa and Gondar. Would you like to see our latest collections?";
        } else if (lastMessage.toLowerCase().includes('seller')) {
            response = "To become a seller, you need to register and upload your national ID. Once approved, you can start listing your handmade products!";
        } else if (lastMessage.toLowerCase().includes('agent')) {
            response = "Agents help local artisans who may not have smartphones to list their products. You can earn a 10% commission on every sale made through your managed sellers.";
        }

        return NextResponse.json({
            success: true,
            message: response
        });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
    }
}

