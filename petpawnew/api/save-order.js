import { sql } from '@vercel/postgres';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { name, phone, address, items, total } = req.body || {};

    if (!name || !phone || !address) {
      return res.status(400).json({ status: 'error', message: 'Field wajib: name, phone, address' });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ status: 'error', message: 'Keranjang tidak boleh kosong' });
    }

    const itemsJson = JSON.stringify(items);
    const totalPrice = parseInt(total) || 0;

    const result = await sql`
      INSERT INTO orders (customer_name, phone, address, items_json, total, status, created_at)
      VALUES (${name}, ${phone}, ${address}, ${itemsJson}, ${totalPrice}, 'pending', NOW())
      RETURNING id
    `;

    return res.status(200).json({ status: 'success', message: 'Pesanan berhasil disimpan', order_id: result.rows?.[0]?.id ?? null });
  } catch (error) {
    console.error('Order error:', error);
    return res.status(500).json({ status: 'error', message: 'Gagal menyimpan pesanan: ' + (error?.message || String(error)) });
  }
}
