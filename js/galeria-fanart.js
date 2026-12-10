/*=================================
    CONEXION CON SUPABASE
===================================*/

const SUPABASE_URL = "https://umjkjixpdndbndarsnhf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_p7vHduOuT3Y6HO-eUWCGFA_PEI6B2O2"; //clave publica entregada por el servidor

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);