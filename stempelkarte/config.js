/* Verbindung zur Datenbank (Supabase). Der "publishable/anon key" ist für Websites gedacht und darf öffentlich sein.
   Den "secret/service_role key" niemals hier eintragen. */
window.TB_CONFIG = {
  supabaseUrl: 'https://hjcjazvuummyjdyovfbu.supabase.co',
  supabaseKey: 'sb_publishable_CrHT0HC5c8hUWtaJPeLe4g_idU1s8fe',
  goal: 10,
  rules: {
    de: '1 Stempel pro Einkauf ab CHF 10. Bei 10 Stempeln gibt es 1 Paco nach Wahl gratis.',
    fr: '1 tampon par achat dès CHF 10. Avec 10 tampons, 1 paco au choix offert.',
    it: '1 timbro per acquisto da CHF 10. Con 10 timbri, 1 paco a scelta in regalo.'
  }
};
