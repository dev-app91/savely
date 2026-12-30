-- SAVELY — exemples de démonstration uniquement.
-- Aucune de ces lignes n'est une vraie offre : is_demo = true, is_verified = false, aucun marchand réel, aucun lien.
insert into public.promotions (id, title, merchant, description, category, discount_label, url, promo_code, is_verified, is_demo, source_url) values
 ('00000000-0000-4000-8000-000000000001', 'Exemple : 10 % sur une sélection high-tech', null, 'Contenu de démonstration — ne correspond à aucune offre réelle vérifiée. Sert uniquement à illustrer le filtrage par catégorie.', 'High-tech', '-10 %', null, null, false, true, null),
 ('00000000-0000-4000-8000-000000000002', 'Exemple : livraison offerte dès 50 €', null, 'Contenu de démonstration — aucune enseigne partenaire, aucune offre réelle vérifiée.', 'Maison', 'Livraison offerte', null, null, false, true, null),
 ('00000000-0000-4000-8000-000000000003', 'Exemple : 2e article à -50 %', null, 'Contenu de démonstration — ne correspond à aucune promotion réelle vérifiée.', 'Mode', '-50 % sur le 2e', null, null, false, true, null),
 ('00000000-0000-4000-8000-000000000004', 'Exemple : 3 mois offerts sur un abonnement', null, 'Contenu de démonstration — aucun opérateur réel n''est associé à cet exemple.', 'Abonnements', '3 mois offerts', null, null, false, true, null),
 ('00000000-0000-4000-8000-000000000005', 'Exemple : -15 % sur les accessoires sport', null, 'Contenu de démonstration — aucune offre sport réelle vérifiée.', 'Sport & loisirs', '-15 %', null, null, false, true, null),
 ('00000000-0000-4000-8000-000000000006', 'Exemple : 20 € de remise dès 100 € d''achat', null, 'Contenu de démonstration — aucune enseigne réelle, aucun code valable.', 'Électroménager', '-20 €', null, null, false, true, null)
on conflict (id) do nothing;
