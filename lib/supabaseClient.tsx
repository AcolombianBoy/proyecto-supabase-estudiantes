import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://thmtichqgbzuwpljmewv.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRobXRpY2hxZ2J6dXdwbGptZXd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MjY3NjYsImV4cCI6MjA3ODEwMjc2Nn0.qzyqUtW-pPSiKE9FvuLHcrUTFcLXvtmvkYnS7sTMYyU";
export const supabase = createClient(supabaseUrl, supabaseKey);