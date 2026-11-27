-- =========================================================
-- ELITE ACCA - PostgreSQL / Supabase Schema & RLS Policies
-- Simulation Only - No Real Betting or Financial Transactions
-- =========================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. PROFILES (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  user_code VARCHAR(32) UNIQUE NOT NULL,
  full_name TEXT NOT NULL DEFAULT 'عضو تجريبي',
  role VARCHAR(16) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  status VARCHAR(16) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. USERS DIRECTORY
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  user_code VARCHAR(32) UNIQUE NOT NULL,
  email TEXT,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. ACCESS KEYS
CREATE TABLE IF NOT EXISTS public.access_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key_code CHAR(19) UNIQUE NOT NULL CHECK (key_code ~ '^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  assigned_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled', 'revoked', 'expired')),
  expires_at TIMESTAMPTZ NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. GAMES CATALOG
CREATE TABLE IF NOT EXISTS public.games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(32) UNIQUE NOT NULL CHECK (slug IN ('apple', 'gems', 'kamikaz', 'cups')),
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  max_stages INTEGER NOT NULL DEFAULT 10,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. GAME SESSIONS
CREATE TABLE IF NOT EXISTS public.game_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  round_number SERIAL NOT NULL,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  game_slug VARCHAR(32) NOT NULL REFERENCES public.games(slug),
  status VARCHAR(16) NOT NULL CHECK (status IN ('idle', 'running', 'completed', 'stopped', 'lost')),
  settings JSONB NOT NULL DEFAULT '{}'::jsonb,
  result_summary TEXT NOT NULL DEFAULT '',
  safe_count INTEGER NOT NULL DEFAULT 0,
  total_stages INTEGER NOT NULL DEFAULT 0,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at TIMESTAMPTZ
);

-- 6. PREDICTIONS
CREATE TABLE IF NOT EXISTS public.predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES public.game_sessions(id) ON DELETE CASCADE,
  step_index INTEGER NOT NULL,
  selected_choice INTEGER NOT NULL,
  safe_choices JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_safe BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. ACTIVITY LOGS
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  user_code VARCHAR(32),
  action TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. ADMIN SETTINGS
CREATE TABLE IF NOT EXISTS public.admin_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  app_name TEXT NOT NULL DEFAULT 'ELITE ACCA',
  tagline TEXT NOT NULL DEFAULT 'منصة التوقعات التجريبية الذكية',
  promo_code TEXT NOT NULL DEFAULT 'MR2',
  min_ref_egp NUMERIC(10, 2) NOT NULL DEFAULT 200,
  rate_dzd NUMERIC(10, 2) NOT NULL DEFAULT 502,
  rate_mad NUMERIC(10, 2) NOT NULL DEFAULT 36.69,
  simulation_speed_ms INTEGER NOT NULL DEFAULT 420,
  maintenance_mode BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed Default Games & Admin Settings
INSERT INTO public.games (slug, name_ar, name_en, description_ar, enabled, max_stages)
VALUES
  ('apple', 'لعبة التفاحة', 'APPLE OF FORTUNE', 'مسار وحيد من 5 خانات عبر 10 سطور متدرجة.', TRUE, 10),
  ('gems', 'لعبة الجواهر', 'GEMS & MINES', 'شبكة 5×5 تفاعلية مع تحكم كامل بعدد القنابل.', TRUE, 25),
  ('kamikaz', 'لعبة الطائرات', 'KAMIKAZE', 'مسار جوي من 12 سطراً ومضاعفات حتى ×10.', TRUE, 12),
  ('cups', 'لعبة الكؤوس', 'THIMBLES', 'خلط الكؤوس الثلاثة مع أوضاع الكرة الواحدة وإعداد الكرتين.', TRUE, 1)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.admin_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- Helper Function to check Admin Role safely without RLS recursion
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin' AND status = 'active'
  );
$$;

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.access_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users read own profile or admin reads all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Admins manage profiles"
  ON public.profiles FOR ALL
  USING (public.is_admin());

CREATE POLICY "Users read own directory row or admin reads all"
  ON public.users FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Admins manage users directory"
  ON public.users FOR ALL
  USING (public.is_admin());

CREATE POLICY "Users view own assigned key or admin manages all keys"
  ON public.access_keys FOR SELECT
  USING (assigned_user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Admins manage access keys"
  ON public.access_keys FOR ALL
  USING (public.is_admin());

CREATE POLICY "Authenticated users read games"
  ON public.games FOR SELECT
  TO authenticated
  USING (TRUE);

CREATE POLICY "Admins update games"
  ON public.games FOR ALL
  USING (public.is_admin());

CREATE POLICY "Users read own game sessions or admin reads all"
  ON public.game_sessions FOR SELECT
  USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Users insert own game sessions"
  ON public.game_sessions FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users update own game sessions"
  ON public.game_sessions FOR UPDATE
  USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Users read own predictions"
  ON public.predictions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.game_sessions s
      WHERE s.id = session_id AND (s.user_id = auth.uid() OR public.is_admin())
    )
  );

CREATE POLICY "Users insert own predictions"
  ON public.predictions FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.game_sessions s
      WHERE s.id = session_id AND s.user_id = auth.uid()
    )
  );

CREATE POLICY "Users insert activity logs & admins view all"
  ON public.activity_logs FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Users read own logs or admin reads all"
  ON public.activity_logs FOR SELECT
  USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Anyone authenticated reads settings"
  ON public.admin_settings FOR SELECT
  TO authenticated
  USING (TRUE);

CREATE POLICY "Admins update settings"
  ON public.admin_settings FOR UPDATE
  USING (public.is_admin());

-- RPC for secure Access Key verification during login
CREATE OR REPLACE FUNCTION public.verify_user_access_key(p_user_code TEXT, p_key_code TEXT)
RETURNS TABLE (
  valid BOOLEAN,
  reason TEXT,
  profile_id UUID,
  expires_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_profile public.profiles%ROWTYPE;
  v_key public.access_keys%ROWTYPE;
BEGIN
  IF TRIM(p_user_code) !~ '^\d{10}$' THEN
    RETURN QUERY SELECT FALSE, 'معرف اللاعب يجب أن يتكون من 10 أرقام فقط', NULL::UUID, NULL::TIMESTAMPTZ;
    RETURN;
  END IF;

  SELECT * INTO v_key FROM public.access_keys WHERE key_code = UPPER(TRIM(p_key_code));
  IF NOT FOUND THEN
    RETURN QUERY SELECT FALSE, 'مفتاح التفعيل غير صحيح', NULL::UUID, NULL::TIMESTAMPTZ;
    RETURN;
  END IF;

  IF v_key.status IN ('disabled', 'revoked') THEN
    RETURN QUERY SELECT FALSE, 'مفتاح التفعيل معطل أو ملغى', NULL::UUID, NULL::TIMESTAMPTZ;
    RETURN;
  END IF;

  IF v_key.expires_at <= NOW() THEN
    UPDATE public.access_keys SET status = 'expired' WHERE id = v_key.id;
    RETURN QUERY SELECT FALSE, 'انتهت صلاحية مفتاح التفعيل', NULL::UUID, v_key.expires_at;
    RETURN;
  END IF;

  SELECT * INTO v_profile FROM public.profiles WHERE user_code = TRIM(p_user_code);
  IF FOUND THEN
    IF v_profile.status <> 'active' THEN
      RETURN QUERY SELECT FALSE, 'تم تعطيل هذا الحساب', NULL::UUID, NULL::TIMESTAMPTZ;
      RETURN;
    END IF;
    IF v_key.assigned_user_id IS NOT NULL AND v_key.assigned_user_id <> v_profile.id THEN
      RETURN QUERY SELECT FALSE, 'هذا المفتاح مرتبط بحساب آخر', NULL::UUID, NULL::TIMESTAMPTZ;
      RETURN;
    END IF;
    RETURN QUERY SELECT TRUE, 'تم التحقق بنجاح', v_profile.id, v_key.expires_at;
    RETURN;
  END IF;

  IF v_key.assigned_user_id IS NOT NULL THEN
    RETURN QUERY SELECT FALSE, 'هذا المفتاح مرتبط بحساب آخر', NULL::UUID, NULL::TIMESTAMPTZ;
    RETURN;
  END IF;

  RETURN QUERY SELECT TRUE, 'تم التحقق بنجاح', NULL::UUID, v_key.expires_at;
END;
$$;

INSERT INTO public.access_keys (key_code, assigned_user_id, status, expires_at, notes)
VALUES ('P4D6-RUNZ-YLFZ-26PR', NULL, 'active', NOW() + INTERVAL '365 days', 'المفتاح الفعال الرئيسي')
ON CONFLICT (key_code) DO NOTHING;
