/* Verbindung zur Datenbank (Supabase). Der "publishable/anon key" ist für Websites gedacht und darf öffentlich sein.
   Den "secret/service_role key" niemals hier eintragen. */
window.TB_CONFIG = {
  supabaseUrl: 'https://hjcjazvuummyjdyovfbu.supabase.co',
  supabaseKey: 'sb_publishable_CrHT0HC5c8hUWtaJPeLe4g_idU1s8fe',
  goal: 10,
  rules: {
    de: '1 Stempel pro Einkauf ab CHF 10. Bei 10 Stempeln gibt es gratis 2 Pacos Mexicana oder 1 Burrito M nach Wahl.',
    fr: '1 tampon par achat dès CHF 10. Avec 10 tampons, 2 pacos Mexicana ou 1 burrito M au choix offerts.',
    it: '1 timbro per acquisto da CHF 10. Con 10 timbri, 2 pacos Mexicana o 1 burrito M a scelta in regalo.'
  }
};
