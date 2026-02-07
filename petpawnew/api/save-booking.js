import { sql } from '@vercel/postgres';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { name, phone, pet, service, type, date, checkIn, checkOut } = req.body || {};

    if (!name || !phone || !pet || !service || !type) {
      return res.status(400).json({ status: 'error', message: 'Field wajib: name, phone, pet, service, type' });
    }

    if (type === 'grooming' && !date) return res.status(400).json({ status: 'error', message: 'Tanggal booking wajib diisi' });
    if (type === 'boarding' && (!checkIn || !checkOut)) return res.status(400).json({ status: 'error', message: 'Tanggal check-in dan check-out wajib diisi' });

    const result = await sql`
      INSERT INTO bookings (customer_name, phone, pet_name, service_type, service_name, date, status, created_at)
      VALUES (
        ${name}, ${phone}, ${pet}, ${type}, ${service}, ${type === 'grooming' ? date : checkIn}, 'pending', NOW()
      )
      RETURNING id
    `;

    return res.status(200).json({ status: 'success', message: 'Booking berhasil disimpan', booking_id: result.rows?.[0]?.id ?? null });
  } catch (error) {
    console.error('Booking error:', error);
    return res.status(500).json({ status: 'error', message: 'Gagal menyimpan booking: ' + (error?.message || String(error)) });
  }
}
