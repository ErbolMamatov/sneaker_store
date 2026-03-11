import { supabase } from './index'

export const getReviews = async () => {
  const { data: reviews, error } = await supabase.from('reviews').select('*')

  if (error) {
    throw error
  }

  return reviews
}
