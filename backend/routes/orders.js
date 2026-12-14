import express from 'express';
import { supabase } from '../config/supabase.js';

const router = express.Router();

// GET all orders (Admin)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, orders: data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST submit new customer order
router.post('/', async (req, res) => {
  try {
    const { customerName, email, phone, shippingAddress, items, subtotal, shippingFee, estimatedTax, grandTotal } = req.body;

    const orderNumber = `CRN-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder = {
      order_number: orderNumber,
      customer_name: customerName,
      email,
      phone,
      shipping_address: shippingAddress,
      items,
      subtotal,
      shipping_fee: shippingFee || 0,
      estimated_tax: estimatedTax || 0,
      grand_total: grandTotal,
      status: 'pending'
    };

    const { data, error } = await supabase
      .from('orders')
      .insert([newOrder])
      .select();

    if (error) throw error;
    res.status(201).json({ success: true, order: data[0] });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

export default router;
