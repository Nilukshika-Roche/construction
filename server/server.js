const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory array to store contact messages (acts as mock database)
const inquiries = [];

// Detailed Services Data from the Brochure
const servicesData = [
  {
    id: 1,
    title: 'Planning & Consultation',
    icon: '📋',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    items: [
      'Project planning',
      'Site inspection and evaluation',
      'Cost estimation and budgeting',
      'Architectural and structural consultation',
      'Feasibility studies'
    ]
  },
  {
    id: 2,
    title: 'Drawing & Design Services',
    icon: '📐',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80',
    items: [
      'Architectural drawings',
      '2D house plans',
      'Structural drawings',
      'Interior design layouts',
      'Building approval drawings',
      'CAD drafting and rendering'
    ]
  },
  {
    id: 3,
    title: 'Building Construction',
    icon: '🏗️',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    items: [
      'House construction',
      'Dismantle type steel building',
      'Apartment and condominium projects',
      'Commercial buildings (shops, offices, hotels)',
      'Warehouses and factories',
      'Industrial construction'
    ]
  },
  {
    id: 4,
    title: 'Renovation & Remodeling',
    icon: '🏠',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    items: [
      'Home renovations',
      'Office remodeling',
      'Kitchen and bathroom upgrades',
      'Building extensions',
      'Interior redesign'
    ]
  },
  {
    id: 5,
    title: 'Civil Engineering Works',
    icon: '🧱',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    items: [
      'Retaining walls',
      'Land development'
    ]
  },
  {
    id: 6,
    title: 'Interior & Exterior Services',
    icon: '🖌️',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80',
    items: [
      'Ceiling and partition work',
      'Painting and finishing',
      'Flooring (tile/timber/concrete cut, cement cut)',
      'Landscaping and exterior design'
    ]
  },
  {
    id: 7,
    title: 'MEP Services (Mechanical, Electrical & Plumbing)',
    icon: '⚡',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    items: [
      'Electrical wiring',
      'Plumbing systems',
      'Air conditioning (HVAC)',
      'Fire protection systems',
      'Solar panel installations'
    ]
  },
  {
    id: 8,
    title: 'Specialized Construction Services',
    icon: '⚙️',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    items: [
      'Steel fabrication',
      'Aluminum and glass work',
      'Roofing solutions',
      'Swimming pool construction'
    ]
  },
  {
    id: 9,
    title: 'Maintenance Services',
    icon: '🔧',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    items: [
      'Building repairs',
      'Facility maintenance',
      'Waterproofing',
      'Structural repairs',
      'Annual maintenance contracts'
    ]
  }
];

// Routes
app.get('/api/services', (req, res) => {
  res.json(servicesData);
});

app.post('/api/contact', (req, res) => {
  const { name, email, phone, service, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const newInquiry = {
    id: inquiries.length + 1,
    name,
    email,
    phone: phone || 'N/A',
    service: service || 'General Inquiry',
    message,
    date: new Date()
  };

  inquiries.push(newInquiry);
  console.log('Received new Inquiry:', newInquiry);

  res.status(201).json({
    success: true,
    message: 'Thank you! Your inquiry has been submitted successfully. A representative from Goldenwings Lanka will contact you shortly.',
    data: newInquiry
  });
});

app.get('/api/inquiries', (req, res) => {
  // Simple endpoint to see submitted inquiries
  res.json(inquiries);
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('Goldenwings Lanka Backend API is running.');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
