export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, email, phone, message } = req.body;
    console.log('New Volunteer Submission:', { name, email, phone, message });
    res.status(200).json({ message: 'Thank you for volunteering! We will contact you soon.' });
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}