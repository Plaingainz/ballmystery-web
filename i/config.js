// Fyll ut før publisering. Denne fila brukes av landingssiden /i/<TOKEN>, forsiden og byggescriptet.
// Anon/publishable-nøkkelen er offentlig og trygg å ha her; den gir bare tilgang til register_invite_click.
window.BALLMYSTERY = {
  // Samme verdier som EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY i appen.
  supabaseUrl: 'https://mthnnfnbqyimncvezdzn.supabase.co',
  supabaseAnonKey: 'sb_publishable_v4g_4KJdwkf04ak8UYD_Ew_s-oD4OTk',

  // ---- Butikklenker ----
  // App Store: «Apple ID» (bare sifre) fra App Store Connect → appen → App-informasjon.
  // Samme tall som "ascAppId" i apps/mobile/eas.json.
  appStoreId: '6849137892',
  // Sett til true når appen er godkjent og ute i App Store (før det gir lenken «ikke tilgjengelig»).
  // Til da vises «Kommer snart i App Store».
  appStoreLive: false,
  // Google Play: pakkenavnet (= android.package i apps/mobile/app.json).
  androidPackage: 'com.ballmystery.app',
  // Sett til true når appen er publisert på Google Play (før det gir lenken «ikke funnet»).
  // Til da vises «Kommer snart på Google Play».
  playStoreLive: false,
};
