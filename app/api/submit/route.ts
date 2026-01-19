import { NextResponse } from 'next/server';
import Airtable from 'airtable';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, role, portfolio, details } = body;

    // Validate data
    if (!name || !email || !role) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Configure Airtable
    const base = new Airtable({ apiKey: process.env.AIRTABLE_API_TOKEN }).base(
      process.env.AIRTABLE_BASE_ID!
    );

    // Send to Airtable (Ensure your table in Airtable is named "Table 1")
    await base('Users Data').create([
      {
        fields: {
          Name: name,
          Email: email,
          Role: role,
          Portfolio: portfolio,
          Details: details,
        },
      },
    ]);

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Airtable Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}