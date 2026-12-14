import express from 'express';
import { supabase } from '../config/supabase.js';

const router = express.Router();

// GET all products with filtering & sorting
router.get('/', async (req, res) => {
  try {
    const { category, style, minPrice, maxPrice, sort, search } = req.query;

    let query = supabase.from('products').select('*');

    if (category && category !== 'all') {
      query = query.eq('category', category);
    }
    if (style && style !== 'all') {
      query = query.eq('style', style);
    }
    if (maxPrice) {
      query = query.lte('price', maxPrice);
    }
    if (search) {
      query = query.ilike('name', `%${search}%`);
    }

    if (sort === 'price-low-high') {
      query = query.order('price', { ascending: true });
    } else if (sort === 'price-high-low') {
      query = query.order('price', { ascending: false });
    } else if (sort === 'rating') {
      query = query.order('rating', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    const { data, error } = await query;
    if (error) {
      console.error(' Supabase GET products error:', error);
      throw error;
    }

    res.json({ success: true, products: data || [] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    res.json({ success: true, product: data });
  } catch (err) {
    res.status(404).json({ success: false, message: 'Product not found', error: err.message });
  }
});

// POST new product (Admin)
router.post('/', async (req, res) => {
  try {
    const newWatch = req.body;
    console.log(' Attempting to insert product into Supabase:', newWatch.name);

    const { data, error } = await supabase
      .from('products')
      .insert([newWatch])
      .select();

    if (error) {
      console.error(' Supabase INSERT product error:', error);
      throw error;
    }

    console.log(' Supabase INSERT success:', data[0]?.id);
    res.status(201).json({ success: true, product: data[0] });
  } catch (err) {
    console.error(' POST product route failed:', err.message);
    res.status(400).json({ success: false, message: err.message || 'Supabase insert failed', error: err });
  }
});

// PUT update product by ID (Admin)
router.put('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .update(req.body)
      .eq('id', req.params.id)
      .select();

    if (error) throw error;
    res.json({ success: true, product: data[0] });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// DELETE product by ID (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ success: true, message: 'Watch deleted successfully' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

export default router;
