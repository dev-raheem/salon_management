import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const { name, contact, email, category, service, date, time, location, area } = body

    if (!name || !contact || !email || !category || !service || !date || !time || !location || !area) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate contact number
    const contactRegex = /^\d{10,}$/
    if (!contactRegex.test(contact.replace(/\D/g, ''))) {
      return NextResponse.json(
        { error: 'Invalid contact number' },
        { status: 400 }
      )
    }

    // Here you would typically save to database
    // For now, we'll just log and return success
    console.log('Booking request received:', {
      name,
      contact,
      email,
      category,
      service,
      date,
      time,
      location,
      area,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Appointment booked successfully',
        bookingId: `SALON-${Date.now()}`,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Booking API error:', error)
    return NextResponse.json(
      { error: 'Failed to process booking' },
      { status: 500 }
    )
  }
}
