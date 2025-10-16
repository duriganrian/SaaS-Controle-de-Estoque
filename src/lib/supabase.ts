import { createClient } from '@supabase/supabase-js';

console.log("🔍 SUPABASE URL:", import.meta.env.VITE_SUPABASE_URL);
console.log("🔍 SUPABASE KEY:", import.meta.env.VITE_SUPABASE_ANON_KEY ? "Carregada ✅" : "Não carregada ❌");


const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          company_name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string;
          company_name?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          company_name?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          user_id: string;
          sku: string;
          name: string;
          description: string;
          category: string;
          cost_price: number;
          sale_price: number;
          current_stock: number;
          minimum_stock: number;
          supplier_id: string | null;
          barcode: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          sku: string;
          name: string;
          description?: string;
          category?: string;
          cost_price?: number;
          sale_price?: number;
          current_stock?: number;
          minimum_stock?: number;
          supplier_id?: string | null;
          barcode?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          sku?: string;
          name?: string;
          description?: string;
          category?: string;
          cost_price?: number;
          sale_price?: number;
          current_stock?: number;
          minimum_stock?: number;
          supplier_id?: string | null;
          barcode?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      suppliers: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          cnpj: string;
          email: string;
          phone: string;
          address: string;
          notes: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          cnpj?: string;
          email?: string;
          phone?: string;
          address?: string;
          notes?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          cnpj?: string;
          email?: string;
          phone?: string;
          address?: string;
          notes?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      stock_movements: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          movement_type: 'entrada' | 'saida' | 'ajuste';
          quantity: number;
          unit_price: number;
          total_value: number;
          notes: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_id: string;
          movement_type: 'entrada' | 'saida' | 'ajuste';
          quantity: number;
          unit_price?: number;
          total_value?: number;
          notes?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          product_id?: string;
          movement_type?: 'entrada' | 'saida' | 'ajuste';
          quantity?: number;
          unit_price?: number;
          total_value?: number;
          notes?: string;
          created_at?: string;
        };
      };
    };
  };
};
