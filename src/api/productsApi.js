import { supabase } from './index'

export const getProducts = async () => {
  const { data: products, error } = await supabase.from('products').select('*')

  if (error) {
    throw error
  }

  return products
}
