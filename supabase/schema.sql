-- ==============================================================================
-- ADIVARI PHARMACEUTICALS PRIVATE LIMITED - Production Supabase Database Schema
-- Project: https://cdhpgfsxarxdymicmohk.supabase.co
-- 
-- How to apply:
-- 1. Open your Supabase Dashboard: https://supabase.com/dashboard/project/cdhpgfsxarxdymicmohk
-- 2. Click "SQL Editor" on the left menu -> "New query"
-- 3. Paste this entire script and click "Run" (green button)
-- ==============================================================================

-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. THERAPEUTIC CATEGORIES TABLE
-- Used by: Admin Section 2 (Categories), Admin Section 3 (Product Additions),
-- and Public Catalog filters
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  "createdAt" TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 2. PRODUCTS / INJECTABLE FORMULATIONS TABLE
-- Used by: Admin Section 1 (Dashboard metrics), Admin Section 3 (Products Catalog),
-- Admin Section 5 (CSV & JSON exports), and Public Storefront Catalog
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  "genericName" TEXT NOT NULL,
  category TEXT NOT NULL,
  "dosageForm" TEXT,
  strength TEXT NOT NULL,
  packaging TEXT,
  indications TEXT,
  "shelfLife" TEXT,
  storage TEXT,
  image TEXT,
  status TEXT DEFAULT 'active',
  "exportMarkets" TEXT[],
  "dossierAvailable" BOOLEAN DEFAULT true,
  description TEXT,
  pharmacopeia TEXT DEFAULT 'USP',
  "casNumber" TEXT,
  "createdAt" TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 3. COMMERCIAL QUOTATIONS & WEBSITE LEADS TABLE
-- Used by: Admin Section 1 (Lead metrics & chart), Admin Section 4 (Website Leads),
-- Admin Section 5 (Leads CSV export), and Website RFQ / Contact Inquiry forms
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.quotations (
  id TEXT PRIMARY KEY,
  "referenceNumber" TEXT NOT NULL,
  "companyName" TEXT NOT NULL,
  "contactPerson" TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT NOT NULL,
  "portOfEntry" TEXT,
  "organizationType" TEXT,
  incoterms TEXT,
  items JSONB,
  message TEXT,
  status TEXT DEFAULT 'open',
  priority TEXT DEFAULT 'normal',
  "adminNotes" TEXT,
  "createdAt" TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;

-- Category policies
DROP POLICY IF EXISTS "Public Read Categories" ON public.categories;
CREATE POLICY "Public Read Categories" ON public.categories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin All Categories" ON public.categories;
CREATE POLICY "Admin All Categories" ON public.categories FOR ALL USING (true);

-- Product policies
DROP POLICY IF EXISTS "Public Read Products" ON public.products;
CREATE POLICY "Public Read Products" ON public.products FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin All Products" ON public.products;
CREATE POLICY "Admin All Products" ON public.products FOR ALL USING (true);

-- Lead / Quotation policies
DROP POLICY IF EXISTS "Public Insert Quotations" ON public.quotations;
CREATE POLICY "Public Insert Quotations" ON public.quotations FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public Read Quotations" ON public.quotations;
CREATE POLICY "Public Read Quotations" ON public.quotations FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin All Quotations" ON public.quotations;
CREATE POLICY "Admin All Quotations" ON public.quotations FOR ALL USING (true);

-- ==============================================================================
-- REALTIME LIVE SYNCHRONIZATION
-- Safe idempotent activation so running the script multiple times never throws an error
-- ==============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'categories'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.categories;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'products'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'quotations'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.quotations;
  END IF;
END $$;

-- ==============================================================================
-- INITIAL THERAPEUTIC CATEGORIES
-- Pre-configures standard therapeutic categories so products can be categorized immediately.
-- ==============================================================================
INSERT INTO public.categories (id, name, slug, description)
VALUES
  ('cat-1', 'Critical Care & Antibiotics', 'critical-care-antibiotics', 'Advanced broad-spectrum antibiotics, carbapenems, glycylcyclines, polymyxins, and cephalosporins formulated for ICU and multidrug-resistant infections.'),
  ('cat-2', 'Anticoagulants', 'anticoagulants', 'High-purity unfractionated heparins and emergency cardiovascular antithrombotic parenterals for hemodialysis and surgical bypass.'),
  ('cat-3', 'Gastroenterology', 'gastroenterology', 'Targeted lyophilized proton pump inhibitors (PPIs) for hospital-grade acute GI bleeding and severe acid reflux management.'),
  ('cat-4', 'Emergency Injectables', 'emergency-injectables', 'Rapid-onset parenteral formulations for emergency resuscitation, acute anesthesia, and critical care units.'),
  ('cat-5', 'General Formulations', 'general-formulations', 'Standard hospital parenterals, electrolyte balancers, and secondary supportive therapies manufactured under WHO-GMP compliance.'),
  ('cat-6', 'Hepatoprotective & Antioxidants', 'hepatoprotective-antioxidants', 'Master antioxidant and cellular hepatoprotective parenterals engineered for alcoholic liver disease, hepatitis, septicemia, and oxidative stress.')
ON CONFLICT (id) DO NOTHING;

-- ==============================================================================
-- INITIAL CLIENT PRODUCT PORTFOLIO (11 FORMULATIONS)
-- Safe idempotent seed: inserts products if not present; editable/deletable anytime via Admin Portal (/admin/products).
-- ==============================================================================
INSERT INTO public.products (
  id,
  name,
  "genericName",
  category,
  "dosageForm",
  strength,
  packaging,
  indications,
  "shelfLife",
  storage,
  image,
  status,
  "exportMarkets",
  "dossierAvailable",
  description,
  pharmacopeia,
  "casNumber"
)
VALUES
  (
    'prod-glutanzyme-600mg',
    'GLUTANZYME 600 mg',
    'Glutathione for Injection 600 mg',
    'Hepatoprotective & Antioxidants',
    'Lyophilized Powder for IV Injection',
    '600 mg / Vial',
    'Single Dose Lyophilized Vial in Unit Carton (For Intravenous Use Only)',
    'Alcoholic Liver Disease (ALD), Hepatitis, Septicemia, Hepatocellular Edema & Fatty Degeneration, and Increased Oxidative Stress.',
    '24 Months',
    'Store below 25°C in a cool, dry place. Protect from light and moisture.',
    '/images/products/glutanzyme-600mg.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Master anti-oxidant injection that resets disturbed biotransformation phase II reactions, enhances mitochondrial function by replenishing GSH, and reduces inflammatory mediators (TNF-alpha, IL-6 & IL-8). Restores free radical and antioxidant balance, regenerates Vitamin C & E, enhances immune function, and supports measurable liver biomarker improvement (S. Bilirubin 28%, SGOT 38%, SGPT 43%, GGT 35%).',
    'USP',
    '70-18-8'
  ),
  (
    'prod-glutanzyme-tablets',
    'GLUTANZYME Tablets',
    'Glutathione Tablets 500 mg',
    'Hepatoprotective & Antioxidants',
    'Oral Film-Coated Tablets',
    '500 mg / Tablet',
    '3 x 10 Alu-Alu Blister Strip Box (30 Tablets / Carton)',
    'Alcoholic Liver Disease (ALD), Chronic Hepatitis Support, Oxidative Stress Management, Cellular Detoxification, and Hepatic Recovery Maintenance.',
    '24 Months',
    'Store in a cool, dry place below 25°C. Protect from light and moisture.',
    '/images/products/glutanzyme-tablets.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Oral master antioxidant Glutathione 500 mg tablet formulation supporting continuous hepatoprotective maintenance following parenteral therapy. Helps restore intracellular GSH stores, neutralize reactive oxygen species, regenerate endogenous Vitamin C & Vitamin E, and support liver enzyme normalization.',
    'USP',
    '70-18-8'
  ),
  (
    'prod-threptohepa-5000',
    'THREPTOHEPA (5000 IU & 25000 IU)',
    'Heparin Sodium Injection IP 5000 IU / 5ml & 25000 IU / 5ml',
    'Anticoagulants',
    'Sterile Solution for IV or Subcutaneous Injection',
    '5000 IU/5ml & 25000 IU/5ml',
    '5ml Multi-Dose Glass Vial in Unit Carton (Available in 5000 IU & 25000 IU / 5ml)',
    'Cardiopulmonary Bypass for Heart Surgery, Acute Coronary Syndrome, Deep-Vein Thrombosis (DVT), Pulmonary Embolism & VTE Prophylaxis, and Hemofiltration.',
    '24 Months',
    'Store below 25°C. Do not freeze. Protect from light.',
    '/images/products/threptohepa-5000.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Trusted glycosaminoglycan anticoagulant available in 5000 IU / 5ml and high-concentration 25000 IU / 5ml strengths. Effectively prevents deep vein thrombosis (DVT) and pulmonary emboli in at-risk patients, providing potent efficacy and established safety for VTE prophylaxis, cardiopulmonary bypass, acute coronary syndrome, and hemofiltration.',
    'IP',
    '9041-08-1'
  ),
  (
    'prod-esorior-40mg',
    'ESORIOR-40 mg',
    'Esomeprazole for Injection 40 mg',
    'Gastroenterology',
    'Lyophilized Powder for Intravenous Injection',
    '40 mg / Vial',
    'Single Dose Lyophilized Vial (For Intravenous Use Only)',
    'Upper GI Bleeding, Stress Ulcer Prophylaxis, Bleeding Peptic Ulcer, and Critically Ill Hospitalized Patients.',
    '24 Months',
    'Store below 25°C. Protect from moisture and light.',
    '/images/products/esorior-40mg.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Superior intravenous Proton Pump Inhibitor (PPI) providing powerful gastric acid control (time pH > 4 of 47.8% during first 4 hours and 55% on day 3 vs. Pantoprazole IV 18.9% and 35.2%). Delivers 94.2% success in controlling recurrent ulcer bleeding within the first 72 hours (recommended stress & bleeding ulcer regimen: 80 mg/30 min, then 8 mg/hr for 72 hours).',
    'USP',
    '161796-78-7'
  ),
  (
    'prod-cefusurj-1-5g',
    'CEFUSURJ 1.5 G',
    'Cefoperazone & Sulbactam for Injection 1.5 g',
    'Critical Care & Antibiotics',
    'Sterile Dry Powder for IM & IV Injection',
    '1.5 g / Vial',
    '1.5 g Single Dose Glass Vial in Unit Carton (For IM & IV Use Only)',
    'Nosocomial Infections, Complicated Urinary Tract Infections (cUTI), Complicated Intra-Abdominal Infections (cIAIs), Pre & Post-Surgical Infections, Septicemia, SSTIs, and Bone & Joint Infections.',
    '24 Months',
    'Store below 25°C. Protect from light and moisture.',
    '/images/products/cefusurj-1-5g.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Broad-spectrum beta-lactam / beta-lactamase inhibitor parenteral therapy optimizing treatment outcomes with minimal resistance against Acinetobacter baumannii (0%) and Pseudomonas aeruginosa (2.4%). Achieves >91% microbiological success as empirical therapy in intra-abdominal infections with a 25% reduction in overall ICU mortality rate.',
    'USP',
    '62893-20-3'
  ),
  (
    'prod-meroxcess-1gm',
    'MEROXCESS (500 mg & 1 gm)',
    'Meropenem Injection IP 500 mg & 1000 mg (1 gm)',
    'Critical Care & Antibiotics',
    'Powder for IV Injection or Infusion Reconstitution',
    '500 mg & 1000 mg (1 gm) / Vial',
    'Single Dose Vial in Unit Carton (Available in 500 mg & 1 gm / Vial)',
    'Ventilator-Associated Pneumonia (VAP), Septicemia, Bacterial Meningitis, Febrile Neutropenia, and Complicated Intra-Abdominal Infections (IAIs).',
    '24 Months',
    'Store protected from moisture at a temperature not exceeding 30°C.',
    '/images/products/meroxcess-1gm.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Carbapenem antibiotic of choice available in 500 mg and 1 gm (1000 mg) vials against multidrug-resistant Gram-negative bacilli (MDR GNB) and ESBL-producing Enterobacteriaceae (100% ESBL pathogen eradication). Delivers 91.4% clinical response in sepsis (vs. Imipenem 87.2%) and is recommended by ATS, IDSA, and Surgical Infection Society guidelines for empirical therapy in IAIs and VAP.',
    'IP',
    '119478-56-7'
  ),
  (
    'prod-colistibact',
    'COLISTIBACT (1 / 2 / 3 / 4.5 MIU)',
    'Colistimethate Sodium for Injection IP',
    'Critical Care & Antibiotics',
    'Lyophilized Powder for IV Injection, Infusion or Inhalation',
    '1 MIU, 2 MIU, 3 MIU & 4.5 MIU',
    'Single Dose Vial in Unit Carton (Available in 1, 2, 3 & 4.5 Million IU/Vial)',
    'Ventilator-Associated Pneumonia (VAP), Sepsis, and Life-Threatening Multidrug-Resistant Gram-Negative Bacterial (MDR GNB) Infections.',
    '24 Months',
    'Store below 25°C. Protect from light and moisture.',
    '/images/products/colistibact.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Polymyxin critical care parenteral available in 1 MIU, 2 MIU, 3 MIU, and 4.5 MIU strengths. A 9 MIU/day divided regimen (3 MIU x 3 times for 10-14 days) ensures 2.93 mg/L Cmax, ~79% clinical cure rate, and lower incidence of renal toxicity, with 100% synergy against P. aeruginosa and A. baumannii alongside carbapenems or tigecycline.',
    'IP',
    '8068-28-8'
  ),
  (
    'prod-tigajet-50mg',
    'TIGAJET-50mg',
    'Tigecycline for Injection USP 50 mg',
    'Critical Care & Antibiotics',
    'Lyophilized Powder for IV Infusion',
    '50 mg / Vial',
    '50 mg Single Dose Lyophilized Vial (For IV Use Only)',
    'Complicated Intra-Abdominal Infections (cIAIs), Complicated Skin & Skin Structure Infections (cSSTIs), Community-Acquired Pneumonia (CAP), and Polymicrobial Infections.',
    '24 Months',
    'Store below 25°C. Protect from moisture and light.',
    '/images/products/tigajet-50mg.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'US FDA recommended glycylcycline injectable for cIAIs, cSSTIs, and CAP. Exhibits low MIC90 activity against resistant pathogens — MRSA (0.25 mg/L), PRSP (0.03 mg/L), VRE (0.12 mg/L), ESBL E. coli (0.5 mg/L), ESBL K. pneumoniae (2 mg/L) — and achieves 72% synergy with Colistin in XDR A. baumannii isolates.',
    'USP',
    '220620-09-7'
  ),
  (
    'prod-tigastin-50mg',
    'TIGASTIN-50MG',
    'Tigecycline for Injection USP 50 mg',
    'Critical Care & Antibiotics',
    'Lyophilized Powder for IV Infusion',
    '50 mg / Vial',
    '50 mg Single Dose Lyophilized Vial (For IV Use Only)',
    'Complicated Intra-Abdominal Infections (cIAIs), Complicated Skin & Soft Tissue Infections (cSSTIs), Community-Acquired Pneumonia (CAP), and Polymicrobial MDR Infections.',
    '24 Months',
    'Store below 25°C. Protect from light and moisture.',
    '/images/products/tigastin-50mg.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'US FDA recommended sterile lyophilized Tigecycline injection demonstrating high susceptibility against MRSA (99.9%), PRSP (98%), VRE (100%), ESBL E. coli (99.8%), and ESBL K. pneumoniae (93.4%). Provides 84.1% synergy with Carbapenems and 72% synergy with Colistin against resistant A. baumannii strains.',
    'USP',
    '220620-09-7'
  ),
  (
    'prod-cefushone-1-5gm',
    'CEFUSHONE (750 mg & 1.5 gm)',
    'Cefuroxime Injection IP 750 mg & 1.5 gm',
    'Critical Care & Antibiotics',
    'Sterile Powder for Intravenous / IM Injection',
    '750 mg & 1.5 gm / Vial',
    'Single Use Vial in Unit Carton (Available in 750 mg & 1.5 gm Vials)',
    'Bone & Joint Infections, Post-Surgical Infections & Knee Arthroplasty Prophylaxis, Skin & Soft Tissue Infections (SSTIs), Urinary Tract Infections (UTIs), and Traumatic Wound Infections.',
    '24 Months',
    'Store below 25°C. Protect from light and moisture.',
    '/images/products/cefushone-1-5gm.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Second-generation cephalosporin injection available in 750 mg and 1.5 gm strengths, achieving 97.2% success in preventing surgical site infections (p=0.001, safe and effective in knee arthroplasty), 88% clinical cure rate in SSTIs, 90% UTI susceptibility (vs. Amoxi/Clav 82.8% & Cefixime 88.2%), and 100% / 94.5% antibacterial activity against S. epidermidis and S. aureus.',
    'IP',
    '56238-63-2'
  ),
  (
    'prod-minomist-100mg',
    'MINOMIST-100mg',
    'Minocycline for Injection USP 100 mg',
    'Critical Care & Antibiotics',
    'Lyophilized Powder for IV Infusion',
    '100 mg / Vial',
    '100 mg Single Dose Lyophilized Vial in Unit Carton (For Intravenous Infusion Only)',
    'Carbapenem-Resistant Acinetobacter baumannii (CRAB) Infections, MDR Gram-Negative Bacteremia, Hospital-Acquired & Ventilator-Associated Pneumonia (HAP/VAP), and Severe SSTIs.',
    '24 Months',
    'Store below 25°C. Protect from light and moisture.',
    '/images/products/minomist-100mg.jpg',
    'active',
    ARRAY['Latin America', 'Southeast Asia', 'Middle East', 'Africa', 'Central Asia & CIS'],
    true,
    'Broad-spectrum parenteral tetracycline antibiotic (Minocycline USP 100 mg) formulated for ICU salvage and combination therapy against multidrug-resistant and carbapenem-resistant Acinetobacter baumannii (CRAB), MRSA, and severe nosocomial respiratory or bloodstream infections.',
    'USP',
    '13614-98-7'
  )
ON CONFLICT (id) DO NOTHING;

