import type { User } from '@supabase/supabase-js';
import { supabase } from './supabase';
import { sha256Hex } from './pdf';
export type PrintOptions = { pageCount: number; selectedPages: number[]; copies: number; colorMode: 'mono' | 'colour'; sides: 'single' | 'double' };
async function getOrCreateKioskSession(): Promise<User> {
  if (!supabase) throw new Error('Secure document storage is not configured yet.');
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  if (sessionData.session?.user) return sessionData.session.user;
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) throw new Error('Anonymous kiosk sessions are not enabled in Supabase. Enable Anonymous Sign-Ins, then retry.');
  if (!data.user) throw new Error('Could not create a secure kiosk session.');
  return data.user;
}
export async function createStoredPrintJob(file: File, options: PrintOptions): Promise<string> {
  if (!supabase) throw new Error('Connect the SecurePrint Supabase project before uploading documents.');
  const user = await getOrCreateKioskSession();
  const jobId = crypto.randomUUID();
  const objectPath = user.id + '/' + jobId + '/document.pdf';
  const checksum = await sha256Hex(file);
  const { error: uploadError } = await supabase.storage.from('secureprint-documents').upload(objectPath, file, {
    cacheControl: '0', contentType: 'application/pdf', upsert: false,
  });
  if (uploadError) throw new Error('Private document upload failed: ' + uploadError.message);
  const { error: jobError } = await supabase.from('print_jobs').insert({
    id: jobId, owner_id: user.id, document_name: 'document.pdf',
    page_count: options.pageCount, selected_pages: options.selectedPages,
    copies: options.copies, color_mode: options.colorMode, sides: options.sides, status: 'uploaded',
  });
  if (jobError) {
    await supabase.storage.from('secureprint-documents').remove([objectPath]);
    throw new Error('Print job could not be saved: ' + jobError.message);
  }
  const { error: documentError } = await supabase.from('document_objects').insert({
    job_id: jobId, owner_id: user.id, object_path: objectPath,
    mime_type: 'application/pdf', file_size_bytes: file.size, sha256: checksum, lifecycle_status: 'stored',
  });
  if (documentError) {
    await supabase.from('print_jobs').delete().eq('id', jobId);
    await supabase.storage.from('secureprint-documents').remove([objectPath]);
    throw new Error('Document metadata could not be saved: ' + documentError.message);
  }
  return jobId;
}
