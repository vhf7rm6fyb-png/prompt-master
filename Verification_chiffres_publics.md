# Vérification des chiffres publics : dossier Convent 6028, V2

Vérification faite le 8 décembre 2026 sur les sources primaires accessibles (ADP, aéroport de Beauvais, CDG Express, SNCF Open Data, SNCF Connect, IDFM, RATP, GL events, ABC Salles, Tourisme 93, Insee, Gironde Tourisme, Bordeaux Métropole, ADEME / Impact CO2, SNCF Voyageurs, SEMAPA, Ville de Paris).

Hors champ : les tableaux hôteliers et les prix des hôtels (section 4 et hypothèses de prix de la section 8, couverts par un autre agent), les chiffres internes du GODF et les estimations propres au dossier.

Les temps de trajet en transport en commun viennent d'un calculateur d'itinéraire (départ un jeudi à 10 h, décembre 2026), recoupés avec les distances à pied d'OpenStreetMap (Nominatim et OSRM piéton).

Statuts : **confirmé** / **à corriger** / **non vérifiable**.

## 1. Accès aériens

| Section | Affirmation | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| 2 | Trafic CDG 2025 | « Paris-Charles-de-Gaulle \| 72 M » | 72 M de passagers (+2,5 %) | confirmé | https://www.air-journal.fr/2026-02-20-adp-379-millions-de-passagers-en-2025-la-rentabilite-decolle-enfin-5273260.html ; https://www.deplacementspros.com/transport/trafic-2025-orly-au-dessus-de-2019-cdg-encore-en-retrait |
| 2 | Trafic Orly 2025 | « Paris-Orly \| 34,9 M » | 34,9 M (+5,5 %) | confirmé | idem |
| 2 | Total des deux aéroports parisiens | « deux aéroports internationaux totalisant près de 107 millions de passagers en 2025 » | 107 M (+3,4 %) | confirmé | idem |
| 2 | Trafic Beauvais 2025 | « Beauvais-Tillé \| 6,7 M » | environ 6,7 M (record, 9e aéroport français) | confirmé | https://www.air-journal.fr/2026-02-15-paris%E2%80%91beauvais-9e-aeroport-francais-record-de-trafic-mais-la-fiscalite-plombe-la-croissance-5273149.html |
| 2 | CDG Express | « à partir du 28 mars 2027, CDG Express Gare de l'Est en 20 min (toutes les 15 min, 25 €) » | Ouverture le 28 mars 2027, 20 min sans arrêt, un départ toutes les 15 min de 5 h à 0 h, 25 € l'aller simple (42 € l'aller-retour) | confirmé | https://www.parisaeroport.fr/fr/passagers/transports-parking/transports-publics-paris/cdgexpress/cdg ; https://cdgexpress.com/fr ; https://www.bonjour-ratp.fr/lignes-transilien/ligne-cdg-express/ |
| 2 | Navette de Beauvais | « navette vers Porte Maillot, environ 1 h 15, 17 € » | Ligne A01 vers Porte Maillot : trajet « à partir de 1 h 15 » ; 17,90 € l'aller simple en ligne, 18 € sur place (29,90 € / 35 € l'aller-retour) | à corriger : écrire « à partir de 1 h 15, 17,90 € en ligne » | https://www.aeroportparisbeauvais.com/acces-et-parking/navette-aerobus-paris-aeroport |
| 2 | Orly vers le site | « Orlyval / métro 14 puis correspondance ; environ 30 min selon l'exploitant du site » | Environ 49 min porte à porte (ligne 14 jusqu'à Gare de Lyon ou Bercy, puis RER A ou ligne 6 jusqu'à Nation, puis ligne 9 jusqu'à Robespierre). La ligne 14 dessert Orly directement depuis 2024 : Orlyval n'est plus nécessaire. | à corriger : « environ 50 min par la ligne 14 » | calculateur d'itinéraire ; https://me-deplacer.iledefrance-mobilites.fr/itineraire |
| 1 (lettre) | Temps depuis les aéroports | « à une heure au plus des aéroports de Roissy-Charles-de-Gaulle et d'Orly » | Orly : environ 50 min. CDG : environ 1 h 20 aujourd'hui (RER B, puis ligne 5 ou 4, puis ligne 9). Avec le CDG Express à partir de 2027 : environ 50 à 55 min (20 min jusqu'à Gare de l'Est, puis 26 min jusqu'au site selon l'exploitant). | à corriger pour CDG, sauf à préciser « avec le CDG Express » | calculateur d'itinéraire ; https://www.parismontreuilexpo.com/infos-pratiques (extrait indexé) |

## 2. Gares parisiennes et accès au site

| Section | Affirmation | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| 2 | Paris-Nord, voyageurs 2022 | « Paris-Nord \| 211,7 M » | 211,698 M en 2022 ; **263,2 M en 2025** (la plus récente) | confirmé (mise à jour 2025 conseillée) | https://ressources.data.sncf.com/explore/dataset/frequentation-gares/ ; https://fr.wikipedia.org/wiki/Liste_des_gares_fran%C3%A7aises_accueillant_plus_d%27un_million_de_voyageurs_par_an |
| 2 | Saint-Lazare | « Paris-Saint-Lazare \| 102,9 M » | 102,910 M en 2022 ; 111,2 M en 2025 | confirmé | idem |
| 2 | Gare de Lyon | « Paris-Lyon \| 102,0 M » | 102,024 M en 2022 ; 122,5 M en 2025, devant Saint-Lazare depuis 2025 | confirmé | idem |
| 2 | Montparnasse | « Paris-Montparnasse \| 56,9 M » | 56,862 M en 2022 ; 70,2 M en 2025 | confirmé | idem |
| 2 | Gare de l'Est | « Paris-Est \| 36,8 M » | 36,774 M en 2022 ; 43,4 M en 2025 | confirmé | idem |
| 2 | Austerlitz | « Paris-Austerlitz \| 19,5 M » | 19,515 M en 2022 ; 22,4 M en 2025 | confirmé | idem |
| 2 | Source des fréquentations | « SNCF Open Data via Wikipedia » | Le jeu de données SNCF « Fréquentation en gares » ne publie plus que 2025 (Bercy : 5,0 M) | confirmé, mais il est conseillé de passer aux chiffres 2025 tirés directement de SNCF Open Data | https://ressources.data.sncf.com/explore/dataset/frequentation-gares/ |
| 2 | Bercy et Nation | « la gare de Bercy […] est à deux stations de Nation par la ligne 6 » | Ligne 6 : Nation, Picpus, Bel-Air, Daumesnil, Dugommier, Bercy, soit **5 stations** | à corriger | https://www.bonjour-ratp.fr/lignes-metro/ligne-6/ |
| 2 | Gares TGV | « six grandes gares tête de ligne du réseau TGV » | Saint-Lazare n'a aucun TGV. Austerlitz est surtout une gare Intercités et de trains de nuit. Les têtes de ligne TGV sont Nord, Est, Lyon (et Bercy), Montparnasse. | à corriger : « six grandes gares, dont quatre têtes de ligne TGV » | https://www.sncf-connect.com/ |
| 2 | Porte de Montreuil et Nation | « La station Porte de Montreuil […] est à quatre stations de Nation (5 min) » | Ligne 9 : Porte de Montreuil, Maraîchers, Buzenval, Nation, soit **3 stations**, 4 min de trajet. C'est Robespierre qui est à 4 stations de Nation (5 à 6 min). | à corriger | https://www.bonjour-ratp.fr/lignes-metro/ligne-9/ ; calculateur d'itinéraire |
| 2 | Bus à Porte de Montreuil | « bus 57, 202, 215, 351, 501 » | RATP : 57, 202, 215, 351 et Traverse de Charonne. **La ligne 501 n'est pas listée.** | à corriger (retirer 501) | https://www.bonjour-ratp.fr/arrets-bus/porte-de-montreuil+paris-20e-75020/ |
| 2 | Bus à Robespierre et Croix de Chavaux | « bus 102, 115, 122, 127, 318 à Robespierre et Croix de Chavaux » | Arrêt Robespierre : 202 et 318 (RATP). Tourisme 93 indique 202, 318 et 122 pour le site. Le 102 passe à proximité (arrêt Sorins). 115 et 127 non vérifiés. | partiellement confirmé ; ajouter le 202 à Robespierre | https://www.bonjour-ratp.fr/arrets-bus/robespierre+montreuil-93100/ ; https://www.tourisme93.com/document.php?pagendx=745&engine_zoom=ASCIDFC930000565 |
| 2 | Vélib' | « Vélib' à 25 m et 250 m » | Square Denise-Buisson à 48 m, place de la Fraternité à 234 m | à corriger (mineur) : « à 50 m et 250 m » | https://www.tourisme93.com/document.php?pagendx=745&engine_zoom=ASCIDFC930000565 |
| 2, 10 | Gare de Lyon vers le site | « depuis la Gare de Lyon, le trajet est de 13 min par le RER A et la ligne 9 (itinéraire-métro) » ; conclusion : « à treize minutes de la Gare de Lyon » | Gare de Lyon vers la **station Porte de Montreuil** : 12 min. Gare de Lyon vers **l'entrée du site** (via Robespierre) : 18 à 20 min. L'exploitant indique 18 min. | à corriger : 13 min ne vaut que jusqu'à la station Porte de Montreuil ; pour le site, « environ 18 min » | calculateur d'itinéraire ; https://www.parismontreuilexpo.com/infos-pratiques (extrait indexé : « Gare de Lyon - 18mn ; Gare de l'est - 26mn ») |
| 1 (lettre), 2 | Temps donnés par l'exploitant | « L'exploitant du site indique 10 min depuis la Gare de Lyon et 20 min depuis la Gare du Nord (GL events) » ; lettre : « à un quart d'heure de la Gare de Lyon, à vingt minutes de la Gare du Nord » | Page officielle d'accès : Gare de Lyon 18 min, Gare de l'Est 26 min. Calculateur : Gare du Nord 27 à 29 min (ligne 5 puis ligne 9). | à corriger | https://www.parismontreuilexpo.com/infos-pratiques (extrait indexé) ; calculateur d'itinéraire |
| 1, 3, 9, 10 | Distance du métro | « Paris Montreuil Expo, à 250 m du métro » | Robespierre à 223 m (Tourisme 93), environ 200 m à pied (OSRM) | confirmé | https://www.tourisme93.com/document.php?pagendx=745&engine_zoom=ASCIDFC930000565 |
| 3 | Porte de Montreuil à pied | « à dix minutes à pied de la Porte de Montreuil » | Environ 1,2 à 1,4 km à pied, soit 15 à 19 min | à corriger : « à un quart d'heure à pied » | OSRM piéton (routing.openstreetmap.de) |
| 2, 5 | Grands Boulevards et rue Cadet | « à huit à dix minutes à pied de l'Hôtel Cadet » (sections 2 et 4) ; « à 400 m de l'Hôtel Cadet » (sections 4 et 5) ; « à 5mn du siège du GODF rue cadet » (section 3) | 442 m à pied (OSRM), environ 6 min (5 à 6 min par le calculateur) | à corriger : « 8 à 10 min » est surestimé ; harmoniser sur « environ 450 m, 6 minutes à pied » | OSRM piéton ; calculateur d'itinéraire |
| 2 | Robespierre et Grands Boulevards | « la ligne 9 la relie sans correspondance, en une vingtaine de minutes, à Grands Boulevards » | 17 à 18 min de métro | confirmé | calculateur d'itinéraire |
| 1, 6 | Siège à 20 minutes | « Le siège de l'Obédience à vingt minutes de trajet direct en métro » ; « à 20 minutes en ligne directe de métro du siège du GODF » | Métro seul : 17 à 18 min. Porte à porte (site puis 16 rue Cadet) : environ 29 min. | confirmé pour le métro seul ; préciser « environ 30 min de porte à porte » | calculateur d'itinéraire |
| 3 | Temps vers l'Hôtel Cadet relevé lors de la visite | « l'Hôtel Cadet à 28 minutes (métro direct depuis Grands Boulevards […]) » | 29 min porte à porte | confirmé | calculateur d'itinéraire |
| 5 (tableau bénévoles) | Austerlitz vers Nation | « orientation ligne 10 / RER C vers Nation » | Ni la ligne 10 ni le RER C ne desservent Nation. L'itinéraire est ligne 5 jusqu'à Bastille puis ligne 1. | à corriger | https://www.bonjour-ratp.fr/lignes-metro/ligne-5/ |

## 3. Trains Paris et Bordeaux (tableau de la section 8)

Source : fiches trajets SNCF Connect consultées le 8/12/2026. Chaque fiche donne le nombre de trajets par jour, la durée moyenne, le trajet le plus court et l'existence ou non d'un direct. Le dossier dit avoir relevé ces données le 4/11/2026 ; un écart de quelques minutes ou d'un ou deux trains par jour peut venir du changement de date. Les prix « dès » changent constamment.

| Section | Affirmation | Valeur dossier | Valeur vérifiée (moyenne ; plus court ; trains par jour ; dès) | Statut | Source URL |
|---|---|---|---|---|---|
| 8 | Lille vers Paris | « 1 h 14, 28 trains/jour, dès 10 € » | 1 h 09 ; **0 h 54** ; 25/j ; dès 16 € | à corriger | https://www.sncf-connect.com/train/trajet/lille/paris |
| 8 | Lille vers Bordeaux | « 5 h 04, 15 trains/jour, dès 19 € » | 5 h 03 ; 4 h 02 ; 16/j ; dès 19 € ; un direct existe | confirmé | https://www.sncf-connect.com/train/trajet/lille/bordeaux |
| 8 | Strasbourg vers Paris | « 2 h 14, 21/jour, dès 16 € » | 2 h 14 ; 1 h 43 ; 21/j ; dès 19 € | confirmé (prix : 19 €) | https://www.sncf-connect.com/train/trajet/strasbourg/paris |
| 8 | Strasbourg vers Bordeaux | « 5 h 46, 12/jour, dès 56 € » | 5 h 46 ; 4 h 43 ; 13/j ; dès 82 € ; un direct existe | confirmé pour la durée ; prix à corriger (82 €) | https://www.sncf-connect.com/train/trajet/strasbourg/bordeaux |
| 8 | Lyon vers Paris | « 2 h 19, 36/jour, dès 10 € » | 2 h 19 ; 1 h 43 ; 36/j ; dès 10 € | confirmé | https://www.sncf-connect.com/train/trajet/lyon/paris |
| 8 | Lyon vers Bordeaux | « 5 h 42, aucun direct, dès 32 € » | 5 h 40 ; 4 h 23 ; 14/j ; avec correspondance ; dès 35 €. **Un TGV direct Bordeaux–Lyon est annoncé pour 2027**, donc avant le Convent 2028. | confirmé pour aujourd'hui ; ajouter une réserve pour 2028 | https://www.sncf-connect.com/train/trajet/lyon/bordeaux ; https://www.connexionfrance.com/news/high-speed-bordeaux-lyon-tgv-service-to-launch-by-2027/756126 |
| 8 | Marseille vers Paris | « 3 h 52, 26/jour, dès 19 € » | **3 h 38** ; 3 h 03 ; 25/j ; dès 16 € | à corriger | https://www.sncf-connect.com/train/trajet/marseille/paris |
| 8 | Marseille vers Bordeaux | « 7 h 00, 16/jour, dès 27 € » | **7 h 26** ; 6 h 00 ; 16/j ; dès 27 € ; **des directs existent** | à corriger (durée) | https://www.sncf-connect.com/train/trajet/marseille/bordeaux |
| 8 | Nantes vers Paris | « 2 h 34, 25/jour, dès 10 € » | 2 h 35 ; 2 h 04 ; 25/j ; dès 10 € | confirmé | https://www.sncf-connect.com/train/trajet/nantes/paris |
| 8 | Nantes vers Bordeaux | « 4 h 51, 17/jour, dès 21 € » | 4 h 45 ; 4 h 10 ; 16/j ; dès 24 € ; **des directs existent** | écart mineur | https://www.sncf-connect.com/train/trajet/nantes/bordeaux |
| 8 | Rennes vers Paris | « 1 h 57, 21/jour, dès 10 € » | 1 h 58 ; 1 h 29 ; 21/j ; dès 10 € | confirmé | https://www.sncf-connect.com/train/trajet/rennes/paris |
| 8 | Rennes vers Bordeaux | « 4 h 30, 12/jour, surtout avec correspondance, dès 43 € » | 4 h 33 ; 3 h 44 ; 12/j ; avec correspondance ; dès 43 € | confirmé | https://www.sncf-connect.com/train/trajet/rennes/bordeaux |
| 8 | Toulouse vers Paris | « 5 h 44, 13/jour, dès 19 € » | **6 h 00** ; 4 h 43 ; **11/j** ; dès 18 € | à corriger | https://www.sncf-connect.com/train/trajet/toulouse/paris |
| 8 | Toulouse vers Bordeaux | « 2 h 40, 15/jour, dès 10 € » | 2 h 41 ; 2 h 25 ; **13/j** ; dès 10 € | écart mineur (13/j) | https://www.sncf-connect.com/train/trajet/toulouse/bordeaux |
| 8 | Nice vers Paris | « 6 h 17, environ 5 directs/jour, dès 19 € » (source Omio) | SNCF Connect : **6 h 58** ; 5 h 44 ; 13 trajets/j ; dès 19 € ; un direct existe | à corriger : citer SNCF Connect comme pour les autres lignes | https://www.sncf-connect.com/train/trajet/nice/paris |
| 8 | Nice vers Bordeaux | « 10 h 29, aucun direct, dès 70 € » | 10 h 31 ; 8 h 51 ; 10/j ; avec correspondance ; dès 70 € | confirmé | https://www.sncf-connect.com/train/trajet/nice/bordeaux |
| 8 | Liaisons directes de Bordeaux | « là où Bordeaux n'est reliée directement qu'à Paris, Lille, Strasbourg et Toulouse » | SNCF Connect indique aussi des directs Bordeaux–Marseille et Bordeaux–Nantes (le tableau du dossier lui-même donne 16 et 17 trains par jour) | à corriger : ajouter Marseille et Nantes (au moins) | https://www.sncf-connect.com/train/trajet/marseille/bordeaux ; https://www.sncf-connect.com/train/trajet/nantes/bordeaux |
| 8, 10 | Une à quatre heures | « toutes les grandes villes y sont reliées sans correspondance, en une à quatre heures » ; « met toutes les grandes villes à une à quatre heures de TGV sans correspondance » | Faux pour Toulouse (6 h 00 en moyenne, 4 h 43 au plus court) et Nice (6 h 58 en moyenne, 5 h 44 au plus court) | à corriger : « en une à quatre heures, six heures depuis Toulouse et Nice » | idem |
| 7 | Délégués de l'Est, du Nord et du Sud-Est | « pour qui Paris est à une à quatre heures sans changement » ; « qui subissent depuis deux ans quatre à dix heures de train et des correspondances » | Nice (Sud-Est) est à environ 6 à 7 h de Paris. Lille et Strasbourg ont des directs vers Bordeaux (4 h à 5 h 45 environ). | à nuancer | idem |
| 8 | Bassin parisien | « Reims, Rouen, Orléans, Amiens ou Lille sont à moins d'1 h 15 de Paris » | Lille vérifiée (0 h 54 au plus court). Les autres villes n'ont pas été vérifiées. | non vérifiable (partiellement vérifié) | https://www.sncf-connect.com/train/trajet/lille/paris |

## 4. Tarifs franciliens (IDFM 2026)

| Section | Affirmation | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| 7, 8, 9 | Navigo Semaine | « un Navigo Semaine toutes zones coûte 32,40 € » | 32,40 € toutes zones au 1/1/2026 | confirmé | https://www.iledefrance-mobilites.fr/titres-et-tarifs/detail/forfait-navigo-semaine ; https://presse.iledefrance-mobilites.fr/tarifs-navigo-2026-une-evolution-tarifaire-limitee-pour-accompagner-loffre-supplementaire/ |
| 9 | Navigo Jour | « un Navigo Jour toutes zones coûtant 12,30 €, soit 36,90 € pour trois jours et 49,20 € pour les quatre jours » | 12,30 € (zones 1 à 5) en 2026. Ce forfait **ne couvre pas les aéroports**. Les calculs sont justes. | confirmé ; préciser « hors aéroports » | https://www.iledefrance-mobilites.fr/tarifs-titre-de-transport-en-commun-2026 |
| 9 | Année des tarifs | « (Île-de-France Mobilités, tarifs 2026) » | Une hausse d'environ 2,8 % pour 2027 est soumise au vote du conseil d'administration d'IDFM du 9/12/2026. Les tarifs 2028 seront plus élevés. | confirmé ; ajouter une réserve pour 2028 | https://www.economiematin.fr/?p=245346 |

## 5. Paris Montreuil Expo

| Section | Affirmation | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| 3 | Adresse | « 128 rue de Paris, 93100 Montreuil » | 128 rue de Paris, 93100 Montreuil | confirmé | https://www.gl-events.com/fr/paris-montreuil-expo |
| 3 | Exploitant | « exploité depuis le 1er décembre 2022 par GL events Venues, sous convention avec la Ville de Montreuil » | Reprise officialisée le 1/12/2022 ; convention de partenariat avec la ville ; bail de 10 ans | confirmé | https://www.lesechos.fr/pme-regions/ile-de-france/montreuil-gl-events-reprend-la-gestion-du-palais-des-congres-1885649 ; https://www.tendancehotellerie.fr/articles-breves/communique-de-presse/18598-article/le-groupe-gl-events-reprend-la-gestion-du-paris-montreuil-expo |
| 3 | Surface | « 12 000 m² sur 5 niveaux (15 000 m² selon Tourisme 93) » | GL events : 12 000 m² sur 5 niveaux. Tourisme 93 : 15 000 m². | confirmé | https://www.gl-events.com/fr/paris-montreuil-expo ; https://www.tourisme93.com/document.php?pagendx=745&engine_zoom=ASCIDFC930000565 |
| 3 | Hall 2 | « 5 200 m² ; conférence 3 000-3 250 places, banquet 2 000, cocktail 4 000 » | 5 200 m² (GL). ABC Salles : 3 250 assis, 5 000 debout ou cocktail, **aucune capacité banquet indiquée**. GL : cocktail jusqu'à 4 000 sur l'ensemble du site. | à corriger : « cocktail 5 000 » ; « banquet 2 000 » n'est pas sourcé | https://www.abcsalles.com/lieu/paris-montreuil-expo ; https://www.gl-events.com/fr/paris-montreuil-expo |
| 3 | Hall 1 | « 4 000 m² ; conférence 2 000 places, banquet 1 500 » | GL : 4 000 m². ABC Salles : 4 200 m², 2 000 assis, banquet 1 500. | confirmé | idem |
| 3 | Carr'Event | « 1 400 m² ; conférence 800, banquet 800 » | 1 400 m² ; 800 assis ; banquet 800 | confirmé | idem |
| 3 | Salles de réunion | « 735 m², 4 salles en lumière du jour dont une de 250 m² ; Lounge 200-230, Loft 200, Panoramique 100-120, Showroom 80-100 » | GL : 735 m² dont un salon de 250 m². ABC Salles : Lounge 200 assis et 220 debout (230 m²), Panoramique 100 et 110 (130 m²), Showroom 80 et 100 (130 m²). **La salle « Loft » n'est pas listée.** | partiellement confirmé | idem |
| 3 | Rooftop | « 400 m² dont 100 m² extérieurs, 250 personnes » | GL : 400 m² dont 100 m² extérieurs. ABC Salles : « Salle 128 + Rooftop », 250 assis. | confirmé | idem |
| 3 | Capacité assise totale | « 5 700 (tous espaces) \| Tourisme 93 » | Absent de la page Tourisme 93 actuelle. GL : convention jusqu'à 6 000 personnes, événements jusqu'à 12 000. | non vérifiable : remplacer par « convention jusqu'à 6 000 personnes (GL events) » | https://www.gl-events.com/fr/paris-montreuil-expo |
| 3 | Stationnement | « 60 places sur place, 1 000 places à 10 min à pied » | 60 places sur place ; 1 000 places à 10 min à pied | confirmé | https://www.abcsalles.com/lieu/paris-montreuil-expo |
| 3 | Contact | « contact@parismontreuilexpo.com, 01 49 57 25 46 » | identique | confirmé | https://www.gl-events.com/fr/paris-montreuil-expo |
| 3 | Salon du livre et de la presse jeunesse (SLPJ) | « près de 400 exposants sur six jours (SLPJ) » | Environ 400 exposants sur six jours (du 26/11 au 1/12/2025 ; du 25 au 30/11/2026) | confirmé | https://slpj.fr/content/uploads/2025/09/Communique-de-presse-1-09.26.pdf ; https://www.livreshebdo.fr/article/le-salon-du-livre-et-de-la-presse-jeunesse-de-montreuil-2026-devoile-son-programme |
| 3 | Hôtels proches | « L'exploitant signale plus de 350 chambres d'hôtel à proximité immédiate » | Le site de l'exploitant est en maintenance (erreur 503 le 8/12/2026) | non vérifiable | https://www.parismontreuilexpo.com/ |

## 6. Bordeaux et Convents

| Section | Affirmation | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| 3 | Palais 2 l'Atlantique | « une plénière modulable de 1 500 à 6 000 places, 15 500 m² et 12 salles de commission (Bordeaux Tourisme) » | Plénière jusqu'à 6 000 (Agora de 7 140 m²), 15 500 m² (Bordeaux Tourisme), 12 salles de commission (BEAM). Le minimum de 1 500 places n'a pas été retrouvé. | confirmé (sauf le minimum de 1 500) | https://congress.bordeaux-tourism.co.uk/sports-and-leisure-facilities/palais-2-latlantique.html ; https://beam.fr/nos-lieux/palais-2-latlantique |
| 3 | Convent 2022 | « près de 1 400 délégués » et « près de 2 000 personnes » à Montpellier en 2022 | « près de 1400 Délégués et rassemble près de 2000 personnes » (450.fm, 25/08/2022). Montpellier est donné comme lieu du Convent 2022 dans le dossier 450.fm de juillet 2022. | confirmé | https://450.fm/2022/08/25/157e-convent-de-lan-6022-du-godf-les-24-25-26-et-27-aout-2022/ ; https://450.fm/wp-content/uploads/2022/07/Dossier-GODF-450fm.pdf |
| 3 | Convent 2025 | « 2 000 membres à Bordeaux en 2025 (Échos judiciaires) » | « en présence de 2 000 membres » | confirmé | https://www.echos-judiciaires.com/actualites/grand-orient-de-france-pierre-bertinotti-nouveau-grand-maitre-elu-a-bordeaux/ |
| 3 | Convent 2026 | « 1 800 participants annoncés pour Bordeaux 2026 (Bordeaux Convention Bureau) » | 1 800 participants, du 26 au 29 août 2026 | confirmé | https://congres.bordeaux-tourisme.com/sites/bcb/files/widgets/list/pdf/CONGR%C3%88S%20%C3%80%20BORDEAUX%20-%20MAI-AOUT%202026%20%2B300.pdf |
| 8 | Occupation des hôtels à Bordeaux | « Bordeaux était à 77,9 % d'occupation en août 2025 selon l'Insee, Gironde Tourisme » | 77,9 % pour la ville de Bordeaux en août 2025 (+4,0 points). La Gironde est à 73,4 %. | confirmé | https://www.gironde-tourisme.com/espace-pro/wp-content/uploads/sites/2/2026/03/Gironde-Bilan-touristique-2025.pdf ; https://www.insee.fr/fr/statistiques/serie/010598929 |
| 8 | Prix des hôtels à Bordeaux Métropole | « 90 € HT en 2022 (économique 74 €, milieu de gamme 110 €) » | Prix moyen par chambre 2022 : 90 € HT ; gamme économique 74 € ; milieu de gamme 110 € | confirmé | https://www.bordeaux-metropole.fr/sites/MET-BXMETRO-DRUPAL/files/2024-11/Synthe%CC%80se%20SDHT_Phases%201%20et%202%20V2.pdf |

## 7. Facteurs d'émission (section 9)

| Section | Affirmation | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| 9 | TGV | « 2,9 (Base Empreinte 2022) ; 3,0 en cycle de vie selon la SNCF » | ADEME Impact CO2 : 2,93 g. SNCF : 3 g (dont 2,1 g d'usage). | confirmé | https://impactco2.fr/outils/transport/tgv ; https://www.sncf-voyageurs.com/fr/decouvrez-notre-entreprise/rse-et-transitions/le-calcul-de-lempreinte-carbone-des-transports/ |
| 9 | Intercités et TER | « 6,1 / 23,7 (SNCF 2025) ; TER 27,7 (Base Empreinte 2022) » | SNCF : Intercités 6,1, TER 23,7. ADEME : TER 27,7 et Intercités 8,98. | confirmé (l'ADEME donne 8,98 pour l'Intercités) | idem ; https://impactco2.fr/outils/transport/ter ; https://impactco2.fr/outils/transport/intercites |
| 9 | Métro et tramway | « Métro, tramway \| 5,0 » | ADEME : métro 4,44 g, tramway 4,28 g | à corriger : « 4,4 (métro) ; 4,3 (tramway) » | https://impactco2.fr/outils/transport/metro ; https://impactco2.fr/outils/transport/tramway |
| 9 | RER et Transilien | « RER, Transilien \| 9,8 » | ADEME : 0,31 kg pour 31,3 km, soit 9,9 g | confirmé (9,9) | https://impactco2.fr/outils/transport |
| 9 | Voiture thermique | « 218 par véhicule-km, soit 109 à 1,6 occupant et 69 à 2,2 occupants (longue distance) » | Le chiffre de 218 g par véhicule-km correspond à l'infographie ADEME de mai 2025 (218 kg pour 1 000 km). Mais Impact CO2 (ADEME, modélisation 2025) donne aujourd'hui **142 g/km** pour une voiture thermique moyenne diesel. SNCF : voiture thermique 109,1 g par voyageur-km (courte et moyenne distance), sans occupation de 1,6 indiquée. Les **69,2 g de la SNCF portent sur un mélange de voitures thermiques et électriques**, pas sur des voitures thermiques. | à corriger | https://impactco2.fr/outils/transport/voiture-compact-diesel ; https://www.sncf-voyageurs.com/fr/decouvrez-notre-entreprise/rse-et-transitions/le-calcul-de-lempreinte-carbone-des-transports/ |
| 9 | Avion court-courrier | « 124,5 hors traînées, 300 traînées incluses » | SNCF : 125 g (dont 123 g d'usage). ADEME Impact CO2 : **225 g traînées incluses** (trajet de 300 à 1 000 km). | à corriger : 300 devient 225 | https://impactco2.fr/outils/transport/avion-courtcourrier ; page SNCF ci-dessus |
| 9 | Rapports entre modes | « Un trajet en TGV émet donc 25 à 40 fois moins qu'en voiture partagée et 40 à 100 fois moins qu'en avion » | Avec 2,93 g pour le TGV : voiture de 69 à 109 g, soit 24 à 37 fois plus ; avion de 125 à 225 g, soit 43 à 77 fois plus | à corriger : « 40 à 75 fois moins qu'en avion » | idem |
| 9 | Infographie ADEME relayée par M ta Terre | « pour 1 000 km aller-retour, 5,8 kg en TGV contre 218 kg en voiture thermique et 518 kg en avion (M ta Terre, mai 2025) » | Chiffres exacts, mais l'infographie porte sur un voyage **à 2 personnes** de 1 000 km aller-retour (500 km du domicile) | à corriger : ajouter « pour deux personnes » | https://mtaterre.fr/wp-content/uploads/2025/05/2025-05-06-transcription-impact-transport-voyage-4-jours.pdf |
| 9 | Émissions métro et RER | « qui viennent en métro ou en RER à 5 à 10 g par kilomètre » | 4,4 à 9,9 g | confirmé | idem |

## 8. Chantier de la Porte de Montreuil, Bolt, taxe de séjour

| Section | Affirmation | Valeur dossier | Valeur vérifiée | Statut | Source URL |
|---|---|---|---|---|---|
| 2 | Place et aménageur | « couverture partielle du périphérique par une place végétalisée de plus de 3 ha, aménageur SEMAPA » | Place de 3,5 ha ; aménageur SEMAPA | confirmé | https://www.semapa.fr/porte-de-montreuil/ |
| 2 | Livraison de la place | « La place est annoncée pour l'automne 2027 » | SEMAPA : travaux des espaces publics de mars 2026 à **début 2030**. Ville de Paris : espaces publics 2026-2030. | à corriger | https://www.semapa.fr/porte-de-montreuil/ ; https://www.paris.fr/pages/20-e-porte-de-montreuil-3329 |
| 2 | Immeubles | « les immeubles pour 2027-2029 » | Ville de Paris et mairie du 20e : 2027-2029. SEMAPA : 2028-2030. | confirmé (source Ville de Paris), mais la SEMAPA donne 2028-2030 | https://mairie20.paris.fr/pages/reamenagement-de-la-porte-de-montreuil-18497 ; https://www.semapa.fr/porte-de-montreuil/ |
| 2 | Première phase | « une première phase de travaux commencée en avril 2026 et prévue jusqu'en juin 2027 » | Démarrage en **mars 2026** (SEMAPA ; AEF : « fin mars 2026 ») ; première phase jusqu'en juin 2027 | à corriger : « fin mars 2026 » | https://www.semapa.fr/porte-de-montreuil/ ; https://mairie20.paris.fr/pages/reamenagement-de-la-porte-de-montreuil-18497 |
| 2 | Bretelles du périphérique | « maintien des bretelles du périphérique hors fermetures de nuit » | Montreuil.fr annonce une fermeture de jour comme de nuit, liée à la Porte de Montreuil, sur le périphérique extérieur du 20 octobre au 17 décembre 2026 | à nuancer | https://www.montreuil.fr/actualites/tout-savoir-sur-le-reamenagement-de-la-porte-de-montreuil |
| 2 | Situation en août 2028 | « En août 2028, la place piétonne devrait être livrée mais des immeubles seront en construction » | La place sera encore en travaux (fin des espaces publics prévue début 2030) et les immeubles seront en construction | à corriger | https://www.semapa.fr/porte-de-montreuil/ |
| 2 | Chauffeurs Bolt | « plus de 50 000 chauffeurs en France » | Aucune source publique trouvée. Le SDES compte environ 71 300 chauffeurs actifs en 2024 sur l'ensemble des plateformes de VTC. | non vérifiable | https://www.statistiques.developpement-durable.gouv.fr/les-chauffeurs-des-plateformes-de-vtc-en-2024-premiers-resultats |
| 2 | Investissement de Bolt | « plus de 100 millions d'euros d'investissement annoncés en France sur cinq ans au sommet Choose France 2024 » | Plus de 100 M€ annoncés au sommet Choose France du 13/05/2024, sur cinq ans (horizon 2030 selon certaines sources) | confirmé | https://www.automobile-propre.com/articles/bolt-investit-100-millions-deuros-pour-electrifier-sa-flotte-de-taxis/ |
| 4, 8 | Taxe de séjour à Paris en 2026 | « La taxe de séjour parisienne 2026, en hausse, s'ajoute aux prix affichés hors taxes » | Hausse au 1/1/2026 (revalorisation légale). Hôtel 3★ : 5,53 € par personne et par nuit, taxes additionnelles comprises (dont 200 % au profit d'IDFM) ; 4★ : 8,45 € ; 5★ : 11,70 €. | confirmé | https://parisjetaime.com/professionnels/article/hebergements-taxe-de-sejour-a-paris-a1192 ; https://entreprendre.service-public.gouv.fr/actualites/A17929 |

## 9. Liens utiles (partie métro et transports)

| Usage | URL | Remarque |
|---|---|---|
| Plan interactif du métro RATP | https://www.ratp.fr/plan-metro | Plan interactif et PDF. Tous les plans (RER, bus, tram) : https://www.ratp.fr/plans |
| Calculateur d'itinéraire IDFM | https://me-deplacer.iledefrance-mobilites.fr/itineraire | Calculateur officiel d'Île-de-France Mobilités. Autre possibilité : https://www.bonjour-ratp.fr/itineraires/ |
| Page d'accès officielle de Paris Montreuil Expo | https://www.parismontreuilexpo.com/infos-pratiques | **Site en maintenance (erreur 503) le 8/12/2026.** Le contenu indexé indique : métro 9 Robespierre (sortie rue Barbès) à 1 min à pied, Gare de Lyon 18 min, Gare de l'Est 26 min. Fiche de l'exploitant : https://www.gl-events.com/fr/paris-montreuil-expo |
| Ligne 9 (liste des stations) | https://www.bonjour-ratp.fr/lignes-metro/ligne-9/ | |
| CDG Express | https://www.parisaeroport.fr/fr/passagers/transports-parking/transports-publics-paris/cdgexpress/cdg | |
| Navette de Beauvais | https://www.aeroportparisbeauvais.com/acces-et-parking/navette-aerobus-paris-aeroport | |
