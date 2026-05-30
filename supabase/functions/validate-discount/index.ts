import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req: Request) => {
  // Preflight CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const invalid = new Response(
    JSON.stringify({ valid: false, percent: 0 }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )

  try {
    const body = await req.json().catch(() => ({}))
    const code = typeof body.code === 'string' ? body.code.trim().toUpperCase() : ''

    if (!code) return invalid

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    const { data } = await supabase
      .from('discount_codes')
      .select('discount_percent, max_uses, used_count, expires_at, active')
      .eq('code', code)
      .maybeSingle()

    if (!data || !data.active) return invalid

    if (data.expires_at && new Date(data.expires_at) < new Date()) return invalid

    if (data.used_count >= data.max_uses) return invalid

    return new Response(
      JSON.stringify({ valid: true, percent: data.discount_percent }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch {
    return invalid
  }
})
