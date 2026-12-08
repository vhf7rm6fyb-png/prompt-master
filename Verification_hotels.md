# Vérification des données hôtelières du dossier (section 4)

Vérification faite le 8 décembre 2026. Sources de premier rang : fiches officielles des chaînes (all.accor.com, campanile.com, sejours-affaires.com, ihg.com, marriott.com, sites des hôtels) et **liste Atout France des hébergements touristiques classés** (data.gouv.fr, ressource 3ce290bf-07ec-4d63-b12b-d0496193a535, interrogée par l'API tabulaire). Les temps de marche viennent des fiches officielles quand elles les donnent ; sinon, des fiches Google, Expedia, Hotels.com ou Bonjour RATP, ce que la colonne Source précise.

La colonne « Nuitée estimée » n'a pas été vérifiée, comme demandé (estimation par segment). Les trois prix « relevés » sont marqués *non vérifiable (prix daté)*.

## 1. Hôtels

| Hôtel | Champ | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| Hôtel Robespierre | Nom / adresse | 190 rue de Paris, 93100 Montreuil | Hôtel Robespierre (ex-Idéal Hôtel), 190 rue de Paris, 93100 Montreuil | confirmé | https://hotelrobespierre.fr/ |
| Hôtel Robespierre | Cat. | n.c. | Absent de la liste Atout France des hébergements classés (93100) : non classé | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Hôtel Robespierre | Chambres | 39 | 41 chambres (capacité 88 personnes) | à corriger | https://hotelrobespierre.fr/ |
| Hôtel Robespierre | Station | 9 Robespierre, 1 min | 9 Robespierre, 3 min à pied (site officiel) | à corriger | https://hotelrobespierre.fr/ |
| hotelF1 Paris Porte de Montreuil | Nom / adresse | 290-302 rue Étienne-Marcel, 93170 Bagnolet | 290-302 rue Étienne-Marcel, ZAC Eugène Barlain, 93170 Bagnolet | confirmé | https://all.accor.com/hotel/3488/index.fr.shtml |
| hotelF1 Paris Porte de Montreuil | Cat. | 1★ | 1 étoile (Accor ; Atout France, classé 12/09/2022) | confirmé | https://all.accor.com/hotel/3488/index.fr.shtml |
| hotelF1 Paris Porte de Montreuil | Chambres | 228 | 223 chambres (Atout France) ; Accor ne publie pas le total | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| hotelF1 Paris Porte de Montreuil | Station | 9 Robespierre, 6 min | Ligne 9 à 600 m (Accor) ; env. 8 min à pied de Robespierre comme de Porte de Montreuil ; T3b Porte de Montreuil 500 m / 5 min | à corriger | https://all.accor.com/hotel/3488/index.fr.shtml |
| Novotel Suites Paris Montreuil Vincennes | Nom / adresse | 22 av. du Professeur-André-Lemierre, 75020 Paris | 22 avenue du Professeur-Lemierre, 75020 Paris | confirmé | https://all.accor.com/hotel/3239/index.fr.shtml |
| Novotel Suites Paris Montreuil Vincennes | Cat. | 4★ | 4 étoiles (Accor ; Atout France 21/03/2023) | confirmé | https://all.accor.com/hotel/3239/index.fr.shtml |
| Novotel Suites Paris Montreuil Vincennes | Chambres | 166 | 166 suites (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| Novotel Suites Paris Montreuil Vincennes | Station | 9 Porte de Montreuil et Robespierre, 8 min | 8 min à pied de Porte de Montreuil et de Robespierre (fiche Google/Expedia ; Accor indique seulement la ligne 9) | confirmé | https://www.expedia.ca/Paris-Hotels-Novotel-Suites-Paris-Montreuil-Vincennes.h582844.Hotel-Information |
| ibis Paris Porte de Montreuil | Nom / adresse | 2 av. du Professeur-André-Lemierre, 75020 Paris | 2 avenue du Professeur-André-Lemierre, 75020 Paris | confirmé | https://all.accor.com/hotel/2012/index.fr.shtml |
| ibis Paris Porte de Montreuil | Cat. | 3★ | 3 étoiles | confirmé | https://all.accor.com/hotel/2012/index.fr.shtml |
| ibis Paris Porte de Montreuil | Chambres | 175 | 175 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| ibis Paris Porte de Montreuil | Station | 9 Porte de Montreuil, 5 min | Porte de Montreuil, 300 m / 5 min à pied (Accor) | confirmé | https://all.accor.com/hotel/2012/index.fr.shtml |
| ibis budget Paris Porte de Montreuil | Nom / adresse | 278-280 rue de Paris, 93100 Montreuil | 278-280 rue de Paris, 93100 Montreuil | confirmé | https://all.accor.com/hotel/5037/index.fr.shtml |
| ibis budget Paris Porte de Montreuil | Cat. | 2★ | 2 étoiles | confirmé | https://all.accor.com/hotel/5037/index.fr.shtml |
| ibis budget Paris Porte de Montreuil | Chambres | 150 | 150 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| ibis budget Paris Porte de Montreuil | Station | 9 Croix de Chavaux / Mairie de Montreuil, 5 min | 9 Porte de Montreuil, 5 min à pied (Accor) ; bus 318 à 2 min. L'hôtel est côté Porte de Montreuil, pas Croix de Chavaux / Mairie de Montreuil | à corriger | https://all.accor.com/hotel/5037/index.fr.shtml |
| ibis Styles Paris Mairie de Montreuil | Nom / adresse | 15-19 rue Franklin, 93100 Montreuil | 15-19 rue Franklin, 93100 Montreuil | confirmé | https://all.accor.com/hotel/9880/index.fr.shtml |
| ibis Styles Paris Mairie de Montreuil | Cat. | 3★ | 3 étoiles (Atout France 21/05/2026) | confirmé | https://all.accor.com/hotel/9880/index.fr.shtml |
| ibis Styles Paris Mairie de Montreuil | Chambres | 96 | 96 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| ibis Styles Paris Mairie de Montreuil | Station | 9 Mairie de Montreuil, au pied | « Au pied du métro ligne 9, terminus Mairie de Montreuil » (Accor ; fiche transport : 2 min à pied) | confirmé | https://all.accor.com/hotel/9880/index.fr.shtml |
| Kyriad ECO Montreuil | Nom / adresse | 64 rue Jean-Lolive, 93100 Montreuil | 64 rue Jean-Lolive, 93100 Montreuil | confirmé | https://www.louvrehotels.com/fr-fr/hotels/kyriad-eco-montreuil |
| Kyriad ECO Montreuil | Cat. | n.c. | 1 étoile (Atout France, classé 25/06/2025) | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Kyriad ECO Montreuil | Chambres | 75 | 75 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Kyriad ECO Montreuil | Station | 9 Mairie de Montreuil, 15 min | 9 Mairie de Montreuil, environ 10 min à pied (8 à 13 min selon les sources : Louvre Hotels, Mappy, Google) | à corriger | https://www.louvrehotels.com/fr-fr/hotels/kyriad-eco-montreuil |
| ibis Paris Nation Davout | Nom / adresse | 110 rue des Orteaux, 75020 Paris | 110 rue des Orteaux, 75020 Paris | confirmé | https://all.accor.com/hotel/C099/index.fr.shtml |
| ibis Paris Nation Davout | Cat. | 3★ | 3 étoiles (classement prorogé selon Atout France) | confirmé | https://all.accor.com/hotel/C099/index.fr.shtml |
| ibis Paris Nation Davout | Chambres | 63 | 63 (Accor « 63 chambres » ; Atout France) | confirmé | https://all.accor.com/hotel/C099/index.fr.shtml |
| ibis Paris Nation Davout | Station | 9 Porte de Montreuil ; T3a/T3b | Ligne 9 à proximité, tramways T3a et T3b (Accor ; temps de marche non publié) | confirmé | https://all.accor.com/hotel/C099/index.fr.shtml |
| ibis Styles Paris Nation Porte de Montreuil | Nom / adresse | 36 rue de la Croix-Saint-Simon, 75020 Paris | 36 rue de la Croix-Saint-Simon, 75020 Paris | confirmé | https://all.accor.com/hotel/A0Y0/index.fr.shtml |
| ibis Styles Paris Nation Porte de Montreuil | Cat. | 3★ | 3 étoiles | confirmé | https://all.accor.com/hotel/A0Y0/index.fr.shtml |
| ibis Styles Paris Nation Porte de Montreuil | Chambres | 60 | 60 (Accor « 60 chambres » ; Atout France) | confirmé | https://all.accor.com/hotel/A0Y0/index.fr.shtml |
| ibis Styles Paris Nation Porte de Montreuil | Station | 9 Maraîchers / Porte de Montreuil | Ligne 9 (Accor, sans nom de station ni temps de marche) ; 42 m de l'ibis Nation Davout | confirmé | https://all.accor.com/hotel/A0Y0/index.fr.shtml |
| Novotel Paris Est Centre de Conférence | Nom / adresse | 1 av. de la République, 93177 Bagnolet Cedex | Novotel Paris Est Centre de Conference, 1 avenue de la République, 93177 Bagnolet (Atout France : 93170) | confirmé | https://all.accor.com/hotel/0380/index.fr.shtml |
| Novotel Paris Est Centre de Conférence | Cat. | 4★ | 4 étoiles | confirmé | https://all.accor.com/hotel/0380/index.fr.shtml |
| Novotel Paris Est Centre de Conférence | Chambres | 609 | 609 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Novotel Paris Est Centre de Conférence | Station | 3 Gallieni | Gallieni (ligne 3), 500 m / 2 min à pied (Accor) | confirmé | https://all.accor.com/hotel/0380/index.fr.shtml |
| Novotel Paris Est Centre de Conférence | Nuitée relevée | 102 € (nov. 2026) | — | non vérifiable (prix daté) |  |
| Campanile PRIME Paris Porte de Bagnolet | Nom / adresse | 28 av. du Général-de-Gaulle, 93170 Bagnolet | Nom commercial : « Campanile PRIME - Paris - Porte de Bagnolet », 28 avenue du Général-de-Gaulle, BP 311, 93170 Bagnolet (Atout France l'enregistre sous l'ancien nom « Campanile Paris Est Porte de Bagnolet », au 30 de l'avenue) | confirmé | https://paris-est-porte-de-bagnolet.campanile.com/fr-fr/ |
| Campanile PRIME Paris Porte de Bagnolet | Cat. | 3★ | 3 étoiles | confirmé | https://paris-est-porte-de-bagnolet.campanile.com/fr-fr/ |
| Campanile PRIME Paris Porte de Bagnolet | Chambres | 274 | 274 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Campanile PRIME Paris Porte de Bagnolet | Station | 3 Gallieni, 30 m | Gallieni (ligne 3) « à proximité » (site officiel) ; la distance de 30 m n'est pas publiée. T3b Porte de Bagnolet à 7 min | non vérifiable | https://paris-est-porte-de-bagnolet.campanile.com/en-us/ |
| Campanile PRIME Paris Porte de Bagnolet | Nuitée relevée | 68 € (nov. 2026) | — | non vérifiable (prix daté) |  |
| Hôtel Reseda | Nom / adresse | 2 av. du Général-de-Gaulle, 93170 Bagnolet | 2 avenue du Général-de-Gaulle, 93170 Bagnolet | confirmé | http://www.hotel-reseda-paris.com/ |
| Hôtel Reseda | Cat. | n.c. | 3 étoiles (Atout France 02/10/2023 ; le site officiel l'affiche aussi) | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Hôtel Reseda | Chambres | 250 | 250 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Hôtel Reseda | Station | 3 Gallieni, 4 min | Gallieni (ligne 3), 4 min à pied (Expedia/Hotels.com ; 50 m selon TripAdvisor) | confirmé | https://www.expedia.com/Paris-Hotels-Hotel-Reseda.h1814508.Hotel-Information |
| ibis budget Paris Porte de Bagnolet | Nom / adresse | 3 rue Jean-Jaurès, 93170 Bagnolet | 3 rue Jean-Jaurès, 93170 Bagnolet | confirmé | https://all.accor.com/hotel/2585/index.fr.shtml |
| ibis budget Paris Porte de Bagnolet | Cat. | 2★ | 2 étoiles (Accor ; absent de la liste Atout France en vigueur) | confirmé | https://all.accor.com/hotel/2585/index.fr.shtml |
| ibis budget Paris Porte de Bagnolet | Chambres | 231 | 231 chambres (Accor) | confirmé | https://all.accor.com/hotel/2585/index.fr.shtml |
| ibis budget Paris Porte de Bagnolet | Station | 3 Gallieni, 100 m | Gallieni (ligne 3), 100 m / 2 min à pied (Accor) | confirmé | https://all.accor.com/hotel/2585/index.fr.shtml |
| ibis Paris Porte de Bagnolet | Nom / adresse | 1 rue Jean-Jaurès, 93170 Bagnolet | 1 rue Jean-Jaurès, 93170 Bagnolet | confirmé | https://all.accor.com/hotel/0633/index.fr.shtml |
| ibis Paris Porte de Bagnolet | Cat. | 3★ | 3 étoiles (Accor ; absent de la liste Atout France en vigueur) | confirmé | https://all.accor.com/hotel/0633/index.fr.shtml |
| ibis Paris Porte de Bagnolet | Chambres | 162 | 162 chambres (Accor) | confirmé | https://all.accor.com/hotel/0633/index.fr.shtml |
| ibis Paris Porte de Bagnolet | Station | 3 Gallieni, 500 m | Gallieni (ligne 3), 500 m / 5 min à pied (Accor) | confirmé | https://all.accor.com/hotel/0633/index.fr.shtml |
| B&B Hotel Paris Porte de Bagnolet | Nom / adresse | 44 av. Gambetta, 93170 Bagnolet | B&B HOTEL Paris Porte de Bagnolet, 44 avenue Gambetta, 93170 Bagnolet | confirmé | https://www.hotel-bb.com/fr/hotel/paris-porte-de-bagnolet |
| B&B Hotel Paris Porte de Bagnolet | Cat. | 3★ | 3 étoiles (Atout France 17/07/2026) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| B&B Hotel Paris Porte de Bagnolet | Chambres | 108 | 108 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| B&B Hotel Paris Porte de Bagnolet | Station | 3 Gallieni, moins de 10 min | Gallieni (ligne 3), 470 m, 7 à 9 min à pied (Agoda/Expedia) | confirmé | https://www.expedia.com/Paris-Hotels-BB-Hotel-Paris-Porte-De-Bagnolet.h46287775.Hotel-Information |
| Résidence Internationale de Paris | Nom / adresse | 44 rue Louis-Lumière, 75020 Paris | 44 rue Louis-Lumière, 75020 Paris | confirmé | https://www.residence-paris.com/ |
| Résidence Internationale de Paris | Cat. | résidence | Auberge collective (Atout France 31/10/2024) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| Résidence Internationale de Paris | Chambres | 102 chambres de 1 à 6 lits | 102 chambres, 384 lits (site officiel ; Atout France : capacité de 386 personnes) | confirmé | https://www.residence-paris.com/ |
| Résidence Internationale de Paris | Station | 3 Porte de Bagnolet, 8 min ; T3b, 3 min | À mi-chemin de Porte de Bagnolet (3) et de Porte de Montreuil (9), environ 500 m de chacune ; T3b à proximité | confirmé | https://www.bonjour-ratp.fr/poi/63ec5b16b4608b576eba455d/ |
| Hipotel Paris Belgrand | Nom / adresse | 60 rue Belgrand, 75020 Paris | Hipotel Paris Belgrand Mairie 20ème, 60 rue Belgrand, 75020 Paris | confirmé | https://hotel-belgrand-paris.hipotel.fr/ |
| Hipotel Paris Belgrand | Cat. | n.c. | 3 étoiles (Atout France 19/07/2024) | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| Hipotel Paris Belgrand | Chambres | 27 | 27 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| Hipotel Paris Belgrand | Station | 3 Porte de Bagnolet, 100 m | Porte de Bagnolet (ligne 3), 75 m à 3 min à pied (Bonjour RATP ; guestreservations) | confirmé | https://www.bonjour-ratp.fr/poi/4d6e0707b9eb25073f6ad1c3/ |
| Mama Shelter Paris East | Nom / adresse | 109 rue de Bagnolet, 75020 Paris | 109 rue de Bagnolet, 75020 Paris | confirmé | https://all.accor.com/hotel/9921/index.fr.shtml |
| Mama Shelter Paris East | Cat. | n.c. | Accor l'affiche en 2 étoiles, mais il est absent de la liste Atout France en vigueur (75020). « n.c. » est défendable ; à préciser | non vérifiable | https://all.accor.com/hotel/9921/index.fr.shtml |
| Mama Shelter Paris East | Chambres | 172 | 170 chambres (site officiel mamashelter.com) | à corriger | https://mamashelter.com/paris-east/ |
| Mama Shelter Paris East | Station | 2 Alexandre-Dumas ; 3 Porte de Bagnolet, 10 min | Stations les plus proches : Gambetta (3/3bis) à environ 600 m, puis Alexandre-Dumas (2) à environ 8 min ; Porte de Bagnolet n'est pas la station de ligne 3 la plus proche | à corriger | https://www.trip.com/hot/hotel-map/mama-shelter-paris-east-map.html |
| lyf Gambetta Paris (coliving) | Nom / adresse | 4 rue de la Cour-des-Noues, 75020 Paris | lyf Gambetta Paris, 4 rue de la Cour-des-Noues, 75020 Paris (le site officiel le présente comme un « lifestyle hotel » plutôt qu'un coliving) | confirmé | https://www.discoverasr.com/en/lyf/france/lyf-gambetta-paris |
| lyf Gambetta Paris (coliving) | Cat. | non classé | Absent de la liste Atout France (75020) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| lyf Gambetta Paris (coliving) | Chambres | 140 | 140 chambres et appartements (Mairie du 20e ; L'Écho touristique) | confirmé | https://mairie20.paris.fr/pages/l-hotel-lyf-gambetta-paris-un-lieu-ancre-dans-son-quartier-31917 |
| lyf Gambetta Paris (coliving) | Station | 3 Gambetta, 4 min | Gambetta, 5 à 6 min (environ 500 m) selon Hotels.com | confirmé | https://www.hotels.com/ho3492657376/ |
| Hipotel Lilas Gambetta | Nom / adresse | 223 av. Gambetta, 75020 Paris | Hôtel Lilas Gambetta (Hipotel), 223 avenue Gambetta, 75020 Paris | confirmé | https://hotel-lilas-gambetta.hipotel.fr/ |
| Hipotel Lilas Gambetta | Cat. | n.c. | 3 étoiles (Atout France 07/07/2023) | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| Hipotel Lilas Gambetta | Chambres | 34 | 34 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| Hipotel Lilas Gambetta | Station | 3bis Saint-Fargeau / 11 Porte des Lilas, 4 min | Porte des Lilas (11 et 3bis) et Saint-Fargeau (3bis), 5 min à pied (site officiel ; Booking) | confirmé | https://hotel-lilas-gambetta.hipotel.fr/en/ |
| Aparthotel Adagio Access Paris Philippe-Auguste | Nom / adresse | 12 rue Pierre-Bayle, 75020 Paris | 12 rue Pierre-Bayle, 75020 Paris | confirmé | https://all.accor.com/hotel/8364/index.fr.shtml |
| Aparthotel Adagio Access Paris Philippe-Auguste | Cat. | 2★ | Résidence de tourisme 2 étoiles (Atout France 08/05/2024) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| Aparthotel Adagio Access Paris Philippe-Auguste | Chambres | 35 | 35 appartements (studio à 2 pièces) ; il s'agit d'appartements, pas de chambres | confirmé | https://all.accor.com/hotel/8364/index.fr.shtml |
| Aparthotel Adagio Access Paris Philippe-Auguste | Station | 2 Philippe-Auguste, moins de 100 m | « Une station de métro à moins de 100 mètres » (Accor) : Philippe-Auguste, ligne 2 | confirmé | https://all.accor.com/hotel/8364/index.fr.shtml |
| Aparthotel Adagio Access Paris Philippe-Auguste | Nuitée relevée | 144 € (nov. 2026, double) | — | non vérifiable (prix daté) |  |
| JO&JOE Paris Nation (auberge) | Nom / adresse | 61 rue de Buzenval, 75020 Paris | 61 rue de Buzenval (Accor) ; 59-61 rue de Buzenval (Atout France), 75020 Paris | confirmé | https://all.accor.com/hotel/B431/index.fr.shtml |
| JO&JOE Paris Nation (auberge) | Cat. | non classé | Auberge collective (Atout France 03/09/2023), sans étoiles | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| JO&JOE Paris Nation (auberge) | Chambres | 160 lits | Capacité de 162 personnes, 32 chambres (Atout France) | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| JO&JOE Paris Nation (auberge) | Station | 2 Avron / 9 Buzenval | Buzenval (9) à quelques pas, Avron (2) à 4 min | confirmé | https://au.hotels.com/ho2044492832/jo-joe-paris-nation-paris-france/ |
| Aparthotel Adagio Paris Vincennes | Nom / adresse | 42 av. de Paris, 94300 Vincennes | 42 avenue de Paris, 94300 Vincennes | confirmé | https://all.accor.com/hotel/8164/index.fr.shtml |
| Aparthotel Adagio Paris Vincennes | Cat. | 4★ résidence de tourisme | Résidence de tourisme 4 étoiles (Atout France ; Accor) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Aparthotel Adagio Paris Vincennes | Chambres | 90 appartements | 90 studios et appartements | confirmé | https://all.accor.com/hotel/8164/index.fr.shtml |
| Aparthotel Adagio Paris Vincennes | Station | 1 Château de Vincennes, 5 min | Château de Vincennes, 400 m / 5 min à pied (Accor) | confirmé | https://all.accor.com/hotel/8164/index.fr.shtml |
| Séjours & Affaires Montreuil Saint-Mandé | Nom / adresse | 72 rue Claude-Erignac, 93100 Montreuil | Nom officiel : « Séjours & Affaires St Mandé », 72 rue Claude-Erignac, 93100 Montreuil | confirmé | https://www.sejours-affaires.com/residence-hoteliere-aparthotel-montreuil-19.html |
| Séjours & Affaires Montreuil Saint-Mandé | Cat. | aparthotel | Apparthotel (résidence hôtelière), absent de la liste Atout France des classés | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Séjours & Affaires Montreuil Saint-Mandé | Chambres | 70 | 70 appartements | confirmé | https://www.sejours-affaires.com/residence-hoteliere-aparthotel-montreuil-19.html |
| Séjours & Affaires Montreuil Saint-Mandé | Station | 1 Saint-Mandé, 7 min | Saint-Mandé (ligne 1) à environ 370 m à vol d'oiseau des coordonnées officielles (48.8494, 2.4170), soit 5 à 7 min ; le site ne publie pas de temps de marche | confirmé | https://www.sejours-affaires.com/residence-hoteliere-aparthotel-montreuil-19.html |
| Hôtel Daumesnil-Vincennes | Nom / adresse | 50 av. de Paris, 94300 Vincennes | 50 avenue de Paris, 94300 Vincennes | confirmé | https://www.hotel-daumesnil.com/contact-acces |
| Hôtel Daumesnil-Vincennes | Cat. | n.c. | 3 étoiles (Atout France 10/03/2022 ; Office de tourisme de Vincennes) | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Hôtel Daumesnil-Vincennes | Chambres | 49 | 43 (Atout France ; 43 chambres et suites aussi selon guestreservations) | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Hôtel Daumesnil-Vincennes | Station | 1 Bérault, 1 min | Bérault (ligne 1), à 50 m du métro (Office de tourisme) | confirmé | https://tourisme-vincennes-marnebois.fr/fr/hotellerie/hotel-daumesnil-vincennes |
| Séjours & Affaires Paris Vincennes | Nom / adresse | 25 av. des Murs-du-Parc, 94300 Vincennes | 25 avenue des Murs-du-Parc, 94300 Vincennes | confirmé | https://www.sejours-affaires.com/residence-hoteliere-aparthotel-vincennes-187.html |
| Séjours & Affaires Paris Vincennes | Cat. | aparthotel | Apparthotel (résidence hôtelière), absent de la liste Atout France des classés | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Séjours & Affaires Paris Vincennes | Chambres | 54 | 54 studios et appartements | confirmé | https://www.sejours-affaires.com/residence-hoteliere-aparthotel-vincennes-187.html |
| Séjours & Affaires Paris Vincennes | Station | RER A Fontenay-sous-Bois, 5 min | Le site dit « à proximité du RER A » sans temps de marche. D'après les coordonnées officielles (48.8463, 2.4561), la gare de Fontenay-sous-Bois est à environ 600 m à vol d'oiseau, soit plutôt 8 à 10 min (estimation) | à corriger | https://www.sejours-affaires.com/residence-hoteliere-aparthotel-vincennes-187.html |
| Crowne Plaza Paris République | Nom / adresse | 10 place de la République, 75011 | Crowne Plaza Paris - République, 10 place de la République, 75011 Paris | confirmé | https://www.ihg.com/crowneplaza/hotels/us/en/paris/pardl/hoteldetail |
| Crowne Plaza Paris République | Cat. | 4★ | 4 étoiles (Atout France 05/09/2022) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=75011,75012&NOM%20COMMERCIAL__contains=CROWNE&page_size=50 |
| Crowne Plaza Paris République | Chambres | 334 | 328 (Atout France ; Paris je t'aime : « 328 chambres ») | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=75011,75012&NOM%20COMMERCIAL__contains=CROWNE&page_size=50 |
| Crowne Plaza Paris République | Station | 9 République, directe vers le site, 1 min | République (lignes 3, 5, 8, 9, 11) devant l'hôtel ; la ligne 9 rejoint Robespierre sans correspondance | confirmé | https://parisjetaime.com/convention/hebergement/crowne-plaza-paris-republique-pc151 |
| ibis Paris Bastille Opéra 11ème | Nom / adresse | 15 rue Breguet, 75011 | 15 rue Breguet, 75011 Paris | confirmé | https://all.accor.com/hotel/1399/index.fr.shtml |
| ibis Paris Bastille Opéra 11ème | Cat. | 3★ | 3 étoiles | confirmé | https://all.accor.com/hotel/1399/index.fr.shtml |
| ibis Paris Bastille Opéra 11ème | Chambres | 305 | 305 (Accor ; Atout France) | confirmé | https://all.accor.com/hotel/1399/index.fr.shtml |
| ibis Paris Bastille Opéra 11ème | Station | 5 Bréguet-Sabin ; 9 Saint-Ambroise à proximité | Bréguet-Sabin à 100 m (Accor) ; Saint-Ambroise (9) à environ 500 m, valeur non publiée par l'hôtel | confirmé | https://all.accor.com/hotel/1399/index.fr.shtml |
| Novotel Paris 20 Belleville | Nom / adresse | 64-74 bd de Belleville, 75020 | 64-74 boulevard de Belleville, 75020 Paris | confirmé | https://all.accor.com/hotel/B4F3/index.fr.shtml |
| Novotel Paris 20 Belleville | Cat. | 4★ | 4 étoiles | confirmé | https://all.accor.com/hotel/B4F3/index.fr.shtml |
| Novotel Paris 20 Belleville | Chambres | 119 | 119 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75020&page_size=200 |
| Novotel Paris 20 Belleville | Station | 2 Couronnes, 100 m ; 9 Voltaire par la ligne 2 | Couronnes (2), 100 m / 2 min (Accor). La ligne 2 ne dessert pas Voltaire : la correspondance avec la ligne 9 se fait à Nation (ou à pied) | à corriger | https://all.accor.com/hotel/B4F3/index.fr.shtml |
| Mercure Paris Gare de Lyon TGV | Nom / adresse | 2 place Louis-Armand, 75012 | Hôtel Mercure Paris Gare de Lyon TGV, 2 place Louis-Armand, 75012 Paris | confirmé | https://all.accor.com/hotel/2217/index.fr.shtml |
| Mercure Paris Gare de Lyon TGV | Cat. | 4★ | 4 étoiles (Atout France 27/07/2026) | confirmé | https://all.accor.com/hotel/2217/index.fr.shtml |
| Mercure Paris Gare de Lyon TGV | Chambres | 315 | 315 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75012&NOM%20COMMERCIAL__contains=O&page_size=200 |
| Mercure Paris Gare de Lyon TGV | Station | 1, 14, RER A Gare de Lyon, 50 m | Gare de Lyon, 50 m / 1 min (Accor) | confirmé | https://all.accor.com/hotel/2217/index.fr.shtml |
| Novotel Paris Gare de Lyon | Nom / adresse | 2 rue Hector-Malot, 75012 | 2 rue Hector-Malot, 75012 Paris | confirmé | https://all.accor.com/hotel/1735/index.fr.shtml |
| Novotel Paris Gare de Lyon | Cat. | 4★ | 4 étoiles | confirmé | https://all.accor.com/hotel/1735/index.fr.shtml |
| Novotel Paris Gare de Lyon | Chambres | 252 | 252 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75012&NOM%20COMMERCIAL__contains=O&page_size=200 |
| Novotel Paris Gare de Lyon | Station | 1, 14, RER A Gare de Lyon, 100 m | Gare de Lyon, 100 m / 1 min (Accor) | confirmé | https://all.accor.com/hotel/1735/index.fr.shtml |
| Courtyard by Marriott Paris Gare de Lyon | Nom / adresse | 209-211 rue de Bercy, 75012 | 209-211 rue de Bercy, 75012 Paris | confirmé | https://www.marriott.com/fr/hotels/pargl-courtyard-paris-gare-de-lyon/overview/ |
| Courtyard by Marriott Paris Gare de Lyon | Cat. | n.c. | 4 étoiles (Atout France 27/02/2024) | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75012&NOM%20COMMERCIAL__contains=O&page_size=200 |
| Courtyard by Marriott Paris Gare de Lyon | Chambres | 249 | 249 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75012&NOM%20COMMERCIAL__contains=O&page_size=200 |
| Courtyard by Marriott Paris Gare de Lyon | Station | 1, 14, RER A Gare de Lyon | Gare de Lyon (TripAdvisor, rubrique Accès) ; temps de marche non publié | confirmé | https://www.tripadvisor.fr/Hotel_Review-g187147-d15243992-Reviews-Courtyard_by_Marriott_Paris_Gare_de_Lyon-Paris_Ile_de_France.html |
| Pullman Paris Centre-Bercy | Nom / adresse | 1 rue de Libourne, 75012 | Pullman Paris Centre - Bercy, 1 rue de Libourne, 75012 Paris | confirmé | https://all.accor.com/hotel/2192/index.fr.shtml |
| Pullman Paris Centre-Bercy | Cat. | 4★ | 4 étoiles | confirmé | https://all.accor.com/hotel/2192/index.fr.shtml |
| Pullman Paris Centre-Bercy | Chambres | 392 | 392 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__exact=75012&NOM%20COMMERCIAL__contains=PULLMAN&page_size=20 |
| Pullman Paris Centre-Bercy | Station | 14 Cour Saint-Émilion, 3 min | Cour Saint-Émilion (14), 3 min à pied (Accor) | confirmé | https://all.accor.com/hotel/2192/index.fr.shtml |
| ibis Styles Paris Bercy | Nom / adresse | 77 rue de Bercy, 75012 | 77 rue de Bercy, 75012 Paris | confirmé | https://all.accor.com/hotel/0941/index.fr.shtml |
| ibis Styles Paris Bercy | Cat. | 3★ | 3 étoiles | confirmé | https://all.accor.com/hotel/0941/index.fr.shtml |
| ibis Styles Paris Bercy | Chambres | 356-361 | 361 (Atout France) : retenir un seul chiffre | à corriger | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=75011,75012&NOM%20COMMERCIAL__contains=IBIS&page_size=50 |
| ibis Styles Paris Bercy | Station | 6, 14 Bercy | « Métro lignes 14 et 6 en face de l'hôtel » (Accor) | confirmé | https://all.accor.com/hotel/0941/index.fr.shtml |
| Mercure Paris Val de Fontenay | Nom / adresse | 20 av. des Olympiades, 94120 Fontenay-sous-Bois | 20 avenue des Olympiades, 94120 Fontenay-sous-Bois | confirmé | https://all.accor.com/hotel/1037/index.fr.shtml |
| Mercure Paris Val de Fontenay | Cat. | 4★ | 4 étoiles | confirmé | https://all.accor.com/hotel/1037/index.fr.shtml |
| Mercure Paris Val de Fontenay | Chambres | 133 | 133 (Atout France) | confirmé | https://tabular-api.data.gouv.fr/api/resources/3ce290bf-07ec-4d63-b12b-d0496193a535/data/?CODE%20POSTAL__in=93100,93170,94300,94120&page_size=200 |
| Mercure Paris Val de Fontenay | Station | RER A et E Val de Fontenay, 100 m | Gare Val de Fontenay (RER A et E), 100 m (Accor : « au pied du RER A & E ») | confirmé | https://all.accor.com/hotel/1037/index.fr.shtml |

## 2. Capacité (Insee) et repères de prix

| Source citée | Champ | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| Insee / CCI | Paris : hôtels / chambres | 1 629 / 87 546 | 1 629 / 87 546 au 01/01/2026 | confirmé | https://www.insee.fr/fr/statistiques/8735173?geo=ARR-751 |
| Insee / CCI | Paris : 1-2★ / 3★ / 4-5★ / n.c. (chambres) | 8 102 / 31 270 / 45 325 / 2 849 | 1 976 + 6 126 = 8 102 ; 31 270 ; 35 820 + 9 505 = 45 325 ; 2 849 | confirmé | https://larevuedeshotels.com/nombre-chambres-hotel-paris-europe-2026 |
| Insee / CCI | IDF : hôtels / chambres | 2 458 / 166 590 | 2 458 / 166 590 | confirmé | https://www.insee.fr/fr/statistiques/8735173?geo=REG-11 |
| Insee / CCI | IDF : 1-2★ / 3★ / 4-5★ / n.c. | 23 161 / 61 007 / 74 348 / 8 074 | 4 911 + 18 250 = 23 161 ; 61 007 ; 63 531 + 10 817 = 74 348 ; 8 074 | confirmé | https://www.insee.fr/fr/statistiques/8735173?geo=REG-11 |
| Insee | Hauts-de-Seine, chambres | 17 532 | 17 532 | confirmé | https://www.insee.fr/fr/statistiques/8735173?geo=DEP-92 |
| Insee | Seine-Saint-Denis, chambres | 12 634 | 12 634 | confirmé | https://www.insee.fr/fr/statistiques/8735173?geo=DEP-93 |
| Insee | Val-de-Marne, chambres | 7 965 | 7 965 | confirmé | https://www.insee.fr/fr/statistiques/8735173?geo=DEP-94 |
| CCI Paris IDF | Intitulé « Chiffres-clés de la région Île-de-France 2026-2027 » | cité | L'édition 2026-2027 existe (oct.-nov. 2026, CCI / L'Institut Paris Region / Insee) ; les valeurs n'ont pas été relues dans le PDF CCI mais sont identiques à la source Insee | confirmé | https://www.institutparisregion.fr/fileadmin/NewEtudes/000pack6/Etude_3185/CC2026-HD-v2_-_12_octobre_2026_-_HD.pdf |
| BNP Paribas RE T3 2025 | Prix moyen 9 mois 2025, € HT : super-éco / éco / milieu / haut de gamme | 60,6 / 88,2 / 135,0 / 309,4 | 60,6 / 88,2 / 135,0 / 309,4 € HT (source BNP PRE / MKG Hit Report, France, fin septembre 2025) | confirmé | https://www.bnppre.fr/sites/default/files/2026-01/REVIEW%20HOTELLERIE%20-%20T3%202025_FR.pdf |
| UMIH-GNC / MKG août 2025 | Prix moyen août 2025 : Paris / Île-de-France | 185,2 / 135,5 | Paris (75) 185,2 € ; Île-de-France 135,5 € ; à noter : IDF hors Paris 83,3 € | confirmé | https://www.umih.fr/assets/files/site/ressources/observatoires-et-etudes/Observatoire_mensuel_des_performances_hotelieres_UMIH___GNC___Aout_2025.pdf |

## 3. URL officielle par hôtel

- Hôtel Robespierre -> https://hotelrobespierre.fr/
- hotelF1 Paris Porte de Montreuil -> https://all.accor.com/hotel/3488/index.fr.shtml
- Novotel Suites Paris Montreuil Vincennes -> https://all.accor.com/hotel/3239/index.fr.shtml
- ibis Paris Porte de Montreuil -> https://all.accor.com/hotel/2012/index.fr.shtml
- ibis budget Paris Porte de Montreuil -> https://all.accor.com/hotel/5037/index.fr.shtml
- ibis Styles Paris Mairie de Montreuil -> https://all.accor.com/hotel/9880/index.fr.shtml
- Kyriad ECO Montreuil -> https://www.louvrehotels.com/fr-fr/hotels/kyriad-eco-montreuil
- ibis Paris Nation Davout -> https://all.accor.com/hotel/C099/index.fr.shtml
- ibis Styles Paris Nation Porte de Montreuil -> https://all.accor.com/hotel/A0Y0/index.fr.shtml
- Novotel Paris Est Centre de Conférence -> https://all.accor.com/hotel/0380/index.fr.shtml
- Campanile PRIME Paris Porte de Bagnolet -> https://paris-est-porte-de-bagnolet.campanile.com/fr-fr/
- Hôtel Reseda -> https://www.hotel-reseda-paris.com/
- ibis budget Paris Porte de Bagnolet -> https://all.accor.com/hotel/2585/index.fr.shtml
- ibis Paris Porte de Bagnolet -> https://all.accor.com/hotel/0633/index.fr.shtml
- B&B Hotel Paris Porte de Bagnolet -> https://www.hotel-bb.com/fr/hotel/paris-porte-de-bagnolet
- Résidence Internationale de Paris -> https://www.residence-paris.com/
- Hipotel Paris Belgrand -> https://hotel-belgrand-paris.hipotel.fr/
- Mama Shelter Paris East -> https://mamashelter.com/paris-east/
- lyf Gambetta Paris (coliving) -> https://www.discoverasr.com/en/lyf/france/lyf-gambetta-paris
- Hipotel Lilas Gambetta -> https://hotel-lilas-gambetta.hipotel.fr/
- Aparthotel Adagio Access Paris Philippe-Auguste -> https://all.accor.com/hotel/8364/index.fr.shtml
- JO&JOE Paris Nation (auberge) -> https://all.accor.com/hotel/B431/index.fr.shtml
- Aparthotel Adagio Paris Vincennes -> https://all.accor.com/hotel/8164/index.fr.shtml
- Séjours & Affaires Montreuil Saint-Mandé -> https://www.sejours-affaires.com/residence-hoteliere-aparthotel-montreuil-19.html
- Hôtel Daumesnil-Vincennes -> https://www.hotel-daumesnil.com/
- Séjours & Affaires Paris Vincennes -> https://www.sejours-affaires.com/residence-hoteliere-aparthotel-vincennes-187.html
- Crowne Plaza Paris République -> https://www.ihg.com/crowneplaza/hotels/fr/fr/paris/pardl/hoteldetail
- ibis Paris Bastille Opéra 11ème -> https://all.accor.com/hotel/1399/index.fr.shtml
- Novotel Paris 20 Belleville -> https://all.accor.com/hotel/B4F3/index.fr.shtml
- Mercure Paris Gare de Lyon TGV -> https://all.accor.com/hotel/2217/index.fr.shtml
- Novotel Paris Gare de Lyon -> https://all.accor.com/hotel/1735/index.fr.shtml
- Courtyard by Marriott Paris Gare de Lyon -> https://www.marriott.com/fr/hotels/pargl-courtyard-paris-gare-de-lyon/overview/
- Pullman Paris Centre-Bercy -> https://all.accor.com/hotel/2192/index.fr.shtml
- ibis Styles Paris Bercy -> https://all.accor.com/hotel/0941/index.fr.shtml
- Mercure Paris Val de Fontenay -> https://all.accor.com/hotel/1037/index.fr.shtml

## 4. Synthèse des corrections

- **Hôtel Robespierre**, Chambres : 39 -> 41 chambres (capacité 88 personnes)
- **Hôtel Robespierre**, Station : 9 Robespierre, 1 min -> 9 Robespierre, 3 min à pied (site officiel)
- **hotelF1 Paris Porte de Montreuil**, Chambres : 228 -> 223 chambres (Atout France) ; Accor ne publie pas le total
- **hotelF1 Paris Porte de Montreuil**, Station : 9 Robespierre, 6 min -> Ligne 9 à 600 m (Accor) ; env. 8 min à pied de Robespierre comme de Porte de Montreuil ; T3b Porte de Montreuil 500 m / 5 min
- **ibis budget Paris Porte de Montreuil**, Station : 9 Croix de Chavaux / Mairie de Montreuil, 5 min -> 9 Porte de Montreuil, 5 min à pied (Accor) ; bus 318 à 2 min. L'hôtel est côté Porte de Montreuil, pas Croix de Chavaux / Mairie de Montreuil
- **Kyriad ECO Montreuil**, Cat. : n.c. -> 1 étoile (Atout France, classé 25/06/2025)
- **Kyriad ECO Montreuil**, Station : 9 Mairie de Montreuil, 15 min -> 9 Mairie de Montreuil, environ 10 min à pied (8 à 13 min selon les sources : Louvre Hotels, Mappy, Google)
- **Hôtel Reseda**, Cat. : n.c. -> 3 étoiles (Atout France 02/10/2023 ; le site officiel l'affiche aussi)
- **Hipotel Paris Belgrand**, Cat. : n.c. -> 3 étoiles (Atout France 19/07/2024)
- **Mama Shelter Paris East**, Chambres : 172 -> 170 chambres (site officiel mamashelter.com)
- **Mama Shelter Paris East**, Station : 2 Alexandre-Dumas ; 3 Porte de Bagnolet, 10 min -> Stations les plus proches : Gambetta (3/3bis) à environ 600 m, puis Alexandre-Dumas (2) à environ 8 min ; Porte de Bagnolet n'est pas la station de ligne 3 la plus proche
- **Hipotel Lilas Gambetta**, Cat. : n.c. -> 3 étoiles (Atout France 07/07/2023)
- **JO&JOE Paris Nation (auberge)**, Chambres : 160 lits -> Capacité de 162 personnes, 32 chambres (Atout France)
- **Hôtel Daumesnil-Vincennes**, Cat. : n.c. -> 3 étoiles (Atout France 10/03/2022 ; Office de tourisme de Vincennes)
- **Hôtel Daumesnil-Vincennes**, Chambres : 49 -> 43 (Atout France ; 43 chambres et suites aussi selon guestreservations)
- **Séjours & Affaires Paris Vincennes**, Station : RER A Fontenay-sous-Bois, 5 min -> Le site dit « à proximité du RER A » sans temps de marche. D'après les coordonnées officielles (48.8463, 2.4561), la gare de Fontenay-sous-Bois est à environ 600 m à vol d'oiseau, soit plutôt 8 à 10 min (estimation)
- **Crowne Plaza Paris République**, Chambres : 334 -> 328 (Atout France ; Paris je t'aime : « 328 chambres »)
- **Novotel Paris 20 Belleville**, Station : 2 Couronnes, 100 m ; 9 Voltaire par la ligne 2 -> Couronnes (2), 100 m / 2 min (Accor). La ligne 2 ne dessert pas Voltaire : la correspondance avec la ligne 9 se fait à Nation (ou à pied)
- **Courtyard by Marriott Paris Gare de Lyon**, Cat. : n.c. -> 4 étoiles (Atout France 27/02/2024)
- **ibis Styles Paris Bercy**, Chambres : 356-361 -> 361 (Atout France) : retenir un seul chiffre
