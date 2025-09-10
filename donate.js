import fetch from 'node-fetch';
export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { reference } = req.body;
    const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
    const response = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${PAYSTACK_SECRET_KEY}` }
    });
    const data = await response.json();
    if (data.status && data.data.status === 'success') {
      res.status(200).json({ message: 'Payment verified successfully!', data: data.data });
    } else {
      res.status(400).json({ message: 'Payment verification failed!' });
    }
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}