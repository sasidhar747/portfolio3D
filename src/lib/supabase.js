import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';

export const isSupabaseConfigured =
  Boolean(supabaseUrl) &&
  Boolean(supabaseAnonKey) &&
  !supabaseUrl.includes('YOUR_PROJECT_REF') &&
  !supabaseAnonKey.includes('YOUR_SUPABASE_ANON_KEY');

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function submitContactMessage({ name, email, subject, message }) {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { error } = await supabase.from('contact_messages').insert([
    {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      status: 'unread',
    },
  ]);

  if (error) {
    throw new Error(error.message || 'Failed to save message.');
  }
}

export async function fetchContactMessages() {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Failed to load messages.');
  }
  return data || [];
}

export async function updateContactStatus(id, status) {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { error } = await supabase
    .from('contact_messages')
    .update({ status })
    .eq('id', id);

  if (error) {
    throw new Error(error.message || 'Failed to update status.');
  }
}

export async function deleteContactMessage(id) {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { error } = await supabase
    .from('contact_messages')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message || 'Failed to delete message.');
  }
}
