/* Verbindung zur Datenbank (Supabase). Der "publishable/anon key" ist für Websites gedacht und darf öffentlich sein.
   Den "secret/service_role key" niemals hier eintragen. */
window.TB_CONFIG = {
  supabaseUrl: 'https://hjcjazvuummyjdyovfbu.supabase.co',
  supabaseKey: 'sb_publishable_CrHT0HC5c8hUWtaJPeLe4g_idU1s8fe',
  goal: 10,
  rules: {
    de: '1 Stempel pro gekauftem Burrito. Bei 10 Stempeln gibt es 1 Burrito M gratis.',
    fr: '1 tampon par burrito acheté. Avec 10 tampons, 1 burrito M offert.',
    it: '1 timbro per ogni burrito acquistato. Con 10 timbri, 1 burrito M in regalo.'
  }
};
