/* ==========================================================================
   Audit Expert Prix / Qualité & Frontière d'Efficience — Base de données v3.3
   20 catégories • 323 évaluations de marques
   ========================================================================== */

window.CATEGORY_GROUPS = [
  {
    id: "hauts",
    label: "Hauts & Mailles",
    keys: ["cachemire", "merinos", "cardigans_merinos", "chemises", "polos", "tshirts"]
  },
  {
    id: "tailoring",
    label: "Costumes & Bas",
    keys: ["costumes", "pantalons", "jeans", "shorts_sport"]
  },
  {
    id: "manteaux",
    label: "Manteaux",
    keys: ["cabans", "trenchs"]
  },
  {
    id: "accessoires",
    label: "Souliers, Acc. & Maison",
    keys: ["chaussures", "sneakers", "ceintures", "chaussettes", "echarpes", "lunettes", "valises", "bougies"]
  }
];

window.COMPARATOR_DATA = {
  cachemire: {
    label: "Cachemire",
    shortLabel: "Cachemire",
    group: "hauts",
    maxX: 1250,
    items: [
      { marque: "Monoprix", prix: 95, qualite: 4, origin: "Chine • 2 fils court", statut: "standard", detail: "Fibres courtes : bouloche très vite. À ce budget, un bon mérinos dure 3x plus longtemps." },
      { marque: "Uniqlo", prix: 110, qualite: 5, origin: "Chine/Vietnam • 2 fils", statut: "standard", detail: "Tricotage propre mais maille devenue plus fine ; bouloche en une saison sans rasoir anti-bouloches." },
      { marque: "Hircus", prix: 165, qualite: 7, origin: "Mongolie Int. • Grade A", statut: "optimal", detail: "Optimum d'accès au vrai Grade A (~15,5 µm) : maille plus dense que la fast-fashion, bon rapport prix/poids." },
      { marque: "From Future", prix: 185, qualite: 5, origin: "Chine/Mongolie • Lavé", statut: "overpriced", detail: "Toucher 'nuage' obtenu par lavage poussé qui fragilise la fibre ; boulochage rapide rapporté sur les forums." },
      { marque: "Kujten", prix: 215, qualite: 6, origin: "Mongolie • Jauge fine", statut: "overpriced", detail: "Coupe moderne et grand nuancier, mais jauge fine/légère moins durable qu'un tricot serré." },
      { marque: "Notshy", prix: 240, qualite: 5, origin: "Chine/Mongolie", statut: "overpriced", detail: "Tarif porté par le positionnement créateur/style, sans supériorité de filature face à Hircus." },
      { marque: "Asket", prix: 240, qualite: 8, origin: "Filature Cariaggi (IT)", statut: "optimal", detail: "Traçabilité réelle, filature italienne Cariaggi, 15 tailles (longueurs ajustables) : très solide sous 250 €." },
      { marque: "Falconeri", prix: 265, qualite: 6, origin: "Tunisie/Croatie/IT (Calzedonia)", statut: "overpriced", detail: "Forums (Reddit) : jamais rentable au prix fort (gamme Ultrafine très fine) ; intéressant uniquement à -40/-50 %." },
      { marque: "Bompard", prix: 280, qualite: 6, origin: "Chine/Mongolie", statut: "overpriced", detail: "Dégradation documentée depuis les rachats : maille plus lâche, boulochage précoce, prix en forte hausse." },
      { marque: "Luca Faloni", prix: 345, qualite: 8, origin: "Cariaggi • Bergame (IT)", statut: "optimal", detail: "Optimum italien D2C : fil Cariaggi durable (peu de boulochage), toucher plus sec que le sur-lavé mais QC parfois variable." },
      { marque: "Johnstons", prix: 450, qualite: 9, origin: "Écosse • Elgin (1797)", statut: "optimal", detail: "Manufacture écossaise verticale, lavage eau douce : maille dense qui s'embellit au fil des lavages." },
      { marque: "William Lockie", prix: 460, qualite: 10, origin: "Écosse • Fil Todd & Duncan", statut: "optimal", detail: "Plafond technique BIFL (Styleforum / Reddit) : tricotage ultra-serré de Hawick, durée de vie 15 à 20 ans." },
      { marque: "Cucinelli / Loro Piana", prix: 1150, qualite: 10, origin: "Italie • Baby Cashmere", statut: "overpriced", detail: "Finesse de fibre absolue (13,5 µm) et tombé royal, mais plus délicat que l'écossais et coefficient luxe x2,5." }
    ]
  },

  merinos: {
    label: "Pulls Mérinos",
    shortLabel: "Mérinos",
    group: "hauts",
    maxX: 290,
    items: [
      { marque: "Uniqlo", prix: 40, qualite: 5, origin: "Asie • 19,5 µm très fin", statut: "standard", detail: "Audit 2025/26 (Reddit) : maille devenue 'papier à cigarette', trous fréquents aux aisselles en 3-6 mois. Pour layering uniquement." },
      { marque: "Massimo Dutti", prix: 65, qualite: 4, origin: "Inditex • Mélanges", statut: "overpriced", detail: "Nombreux modèles mélangés polyamide/coton ; maille fine peu résistante à l'abrasion." },
      { marque: "Arket", prix: 79, qualite: 6, origin: "Groupe H&M • RWS", statut: "standard", detail: "100 % mérinos certifié RWS honnête et propre, mais reste dans les standards industriels du groupe H&M." },
      { marque: "COS", prix: 89, qualite: 7, origin: "Groupe H&M • Dense", statut: "standard", detail: "Supérieur à Arket sur les mailles épaisses/texturées : bons bords-côtes et tombé structuré." },
      { marque: "Hast", prix: 95, qualite: 8, origin: "Filature italienne • UE", statut: "optimal", detail: "Optimum accessible : 100 % mérinos extrafin italien, densité honnête et coutures remaillées propres." },
      { marque: "Asket", prix: 115, qualite: 8, origin: "Tollegno 1900 (IT) • PT", statut: "optimal", detail: "Très bon retour long terme (zéro boulochage notable), fin pour layering mais solide grâce au fil italien." },
      { marque: "Octobre", prix: 125, qualite: 7, origin: "Europe • Mailles épaisses", statut: "standard", detail: "Bonne épaisseur sur les pièces 100 % laine/mérinos, mais vigilance sur les modèles mélangés synthétique." },
      { marque: "Balibaris", prix: 145, qualite: 5, origin: "Europe/Asie", statut: "overpriced", detail: "Surpayé de 40-50 € à titrage et densité équivalents face à Hast, Asket ou Saint James." },
      { marque: "Saint James", prix: 165, qualite: 9, origin: "Normandie (FR) • Serré", statut: "optimal", detail: "Plébiscité r/AchatPourLaVie (durée >15 ans) : tricotage serré remaillé quasi increvable." },
      { marque: "Le Minor", prix: 185, qualite: 9, origin: "Bretagne (FR) • Guidel", statut: "optimal", detail: "Manufacture historique indépendante : poids de laine et densité mécanique au sommet du pull marin/mérinos." },
      { marque: "John Smedley", prix: 265, qualite: 10, origin: "Angleterre • Jauge 30GG", statut: "optimal", detail: "Plafond mondial de la maille fine : mérinos néo-zélandais extra-long, remaillage main à Lea Mills." }
    ]
  },

  cardigans_merinos: {
    label: "Cardigans mérinos lourd",
    shortLabel: "Cardigans",
    group: "hauts",
    maxX: 1050,
    items: [
      { marque: "Uniqlo", prix: 50, qualite: 4, origin: "Asie • Maille fine / mélanges", statut: "overpriced", detail: "Sur le gros cardigan, Uniqlo recourt souvent aux mélanges acrylique/nylon (« Souffle Yarn ») ou à un mérinos léger qui poche vite aux coudes et boutonnières." },
      { marque: "Massimo Dutti", prix: 99, qualite: 4, origin: "Inditex • Maille moyenne + poly", statut: "overpriced", detail: "Présentation soignée en boutique, mais grammage modeste, mélanges synthétiques fréquents et bords-côtes qui se détendent en une saison." },
      { marque: "COS", prix: 125, qualite: 6, origin: "Groupe H&M • Mérinos RWS dense", statut: "optimal", detail: "Optimum entrée de gamme en grosse maille : côtes anglaises épaisses 100 % mérinos bouilli/dense et belle tenue architecturale sous 130 €." },
      { marque: "Charles Tyrwhitt", prix: 139, qualite: 6, origin: "Asie • Mérinos col châle", statut: "standard", detail: "Point d'entrée pragmatique pour un gros col châle 100 % laine (surtout en promo), mais fil moins nerveux et boutons synthétiques simples." },
      { marque: "Octobre", prix: 155, qualite: 6, origin: "Europe • Grosse maille mérinos", statut: "standard", detail: "Belles palettes hivernales et coupes casual faciles, mais poids de fil inférieur à Hast ou Nitto et vigilance sur les références mélangées." },
      { marque: "Hast", prix: 165, qualite: 8, origin: "Europe • Mérinos IT ~850 g", statut: "optimal", detail: "Optimum rapport poids/prix (col châle & côtes anglaises) : ~850 g de laine mérinos italienne dense, bords-côtes nerveux et zéro marge intermédiaire." },
      { marque: "Balibaris", prix: 195, qualite: 5, origin: "Europe/Asie • Maille moyenne", statut: "overpriced", detail: "Tarif proche d'un tricotage français (Nitto) ou d'un Spier & Mackay 4 fils pour un grammage nettement plus léger et une forte prime enseigne." },
      { marque: "Spier & Mackay", prix: 205, qualite: 8, origin: "Chine • Mérinos australien 4 fils", statut: "standard", detail: "Culte Reddit / Dappered (Chunky Shawl Collar) : 4 fils de mérinos australien épais, double col châle enveloppant et boutons corne (prévoir frais d'import hors Amérique du Nord)." },
      { marque: "Nitto Knitwear", prix: 220, qualite: 9, origin: "Clamart (FR) • Mérinos foulonné", statut: "optimal", detail: "Pépite française (Verygoodlord, atelier familial depuis 1972) : cardigan Youri en grosse maille mérinos tricotée, lavée et foulonnée aux portes de Paris ; tenue exemplaire sur 10+ ans." },
      { marque: "Le Minor", prix: 235, qualite: 9, origin: "Bretagne (FR) • Guidel, serré", statut: "optimal", detail: "Manufacture bretonne historique (1922) : tricotage mécanique ultra-serré 100 % laine lourde, remaillage irréprochable, chaleur et longévité de type BIFL." },
      { marque: "BonneGueule", prix: 255, qualite: 8, origin: "Italie/UE • Mérinos extrafin", statut: "standard", detail: "Très belles filatures italiennes (Zegna Baruffa / Tollegno), montage fully-fashioned propre et boutons corne, mais tarif monté face à Nitto ou Le Minor." },
      { marque: "Asket", prix: 300, qualite: 7, origin: "Portugal • Jauge 12 (Tollegno)", statut: "overpriced", detail: "Merino Zip Cardigan très bien fini (fil Tollegno 1900, zip suisse Riri, 15 tailles), mais tricoté en jauge 12 demi-côte anglaise (fil fin 2/30 x2) : maille compacte et lisse, pas une vraie grosse épaisseur jauge 5. Cher à 300 € si tu vises le gonflant." },
      { marque: "Gran Sasso", prix: 330, qualite: 9, origin: "Italie (Abruzzes) • Jauge 5 / Geelong", statut: "standard", detail: "Grand spécialiste italien (1952) : grosse jauge 5 en mérinos / Super Geelong tricotée dans les Abruzzes, finitions impeccables et excellente tenue dans le temps." },
      { marque: "William Lockie (Windsor)", prix: 350, qualite: 10, origin: "Écosse (Hawick) • Geelong 4 fils", statut: "optimal", aliases: "Lockie", detail: "Étalon-or BIFL (Styleforum / Permanent Style) : 4 fils de Geelong (mérinos d'agneau) lavé à l'eau douce de Hawick, zéro boulochage durable, 15-20 ans d'usage." },
      { marque: "Polo Ralph Lauren", prix: 360, qualite: 6, origin: "Asie • Grosse maille col châle", statut: "overpriced", aliases: "Ralph Lauren", detail: "Coupes Ivy réussies et beaux torsadés, mais confection asiatique et laine cardée plus boulochante facturée au prix d'un William Lockie écossais." },
      { marque: "Roberto Collina", prix: 390, qualite: 9, origin: "Italie (Bologne) • Jauge 5 mérinos", statut: "standard", detail: "Grand tricoteur bolonais (fournisseur du luxe) : points texturés créatifs et fils mérinos italiens superbes, tarif légèrement au-dessus de Gran Sasso." },
      { marque: "Zanone (Chioto)", prix: 475, qualite: 9, origin: "Italie (Slowear) • Jauge 5 mérinos", statut: "standard", aliases: "Slowear Chioto", detail: "Icône absolue du cardigan col montant jauge 5 : maille mérinos vierge ultra-nerveuse qui ne se déforme jamais et remplace une veste en ville (prix neuf élevé)." },
      { marque: "Inis Meáin", prix: 585, qualite: 10, origin: "Irlande (Aran) • Mérinos jauge 5", statut: "standard", aliases: "Inis Meain", detail: "Artisanat insulaire d'exception (Pub Cardigan / Aran) : mérinos italien filé sur mesure, points Aran historiques et boutons corne/bois, tarif très exclusif." },
      { marque: "Drake's", prix: 695, qualite: 9, origin: "Écosse (Hawick) • Lambswool 4 fils", statut: "overpriced", aliases: "Drakes", detail: "Proportions du col châle et coloris superbes, mais tricoté à Hawick sur une base très proche de William Lockie facturée presque le double pour la griffe." },
      { marque: "Colhay's", prix: 980, qualite: 10, origin: "Écosse • 6 fils / Jauge 3 (~1,2 kg)", statut: "overpriced", aliases: "Colhays", detail: "Monstre absolu du col châle (Permanent Style / BonneGueule) : 1,2 kg de mérinos d'agneau Todd & Duncan 6 fils et corne italienne, mais tarif proche de 1 000 € hors frontière rationnelle." }
    ]
  },

  chemises: {
    label: "Chemises",
    shortLabel: "Chemises",
    group: "hauts",
    maxX: 520,
    items: [
      { marque: "H&M", prix: 25, qualite: 2, origin: "Fast-fashion • Fil simple", statut: "overpriced", detail: "Fil simple court, boutons plastique, thermocollage qui cloque après quelques lavages." },
      { marque: "Zara", prix: 35, qualite: 3, origin: "Inditex • Élasthanne", statut: "overpriced", detail: "Présence fréquente d'élasthanne/polyester, coutures simples qui tirent." },
      { marque: "Uniqlo", prix: 40, qualite: 7, origin: "Asie • Oxford / Popeline", statut: "optimal", detail: "Optimum budget sur l'OCBD et la popeline (vigilance sur le lin récent, devenu très fin)." },
      { marque: "Jules / Celio", prix: 45, qualite: 3, origin: "Mass-market", statut: "overpriced", detail: "Tissus génériques et entoilages rigides inconfortables." },
      { marque: "Mango", prix: 50, qualite: 4, origin: "Mass-market", statut: "overpriced", detail: "Coupes actuelles mais titrage de fil et boutons premier prix." },
      { marque: "Massimo Dutti", prix: 65, qualite: 5, origin: "Inditex", statut: "overpriced", detail: "Popeline correcte sans aucun détail de chemisier (pas de coutures anglaises ni nacre)." },
      { marque: "C. Tyrwhitt", prix: 65, qualite: 7, origin: "Multi-achat • Double retors", statut: "optimal", detail: "Uniquement en offre 3-4 chemises : coton double retors solide, baleines laiton, lin supérieur à Uniqlo." },
      { marque: "Hast", prix: 85, qualite: 8, origin: "Lituanie/PT • Tissus UE", statut: "optimal", detail: "Optimum européen (tarif 2026) : tissus lourds/structurés, coutures anglaises, boutons zampa di gallina. Col français un peu court." },
      { marque: "Café Coton", prix: 80, qualite: 5, origin: "Promo permanente", statut: "overpriced", detail: "Entoilages rigides, coupes datées et durabilité inférieure aux DNVB modernes." },
      { marque: "COS", prix: 85, qualite: 6, origin: "Groupe H&M", statut: "standard", detail: "Popelines denses et esthétique architecturale, mais montage industriel simple." },
      { marque: "Asket", prix: 105, qualite: 8, origin: "Portugal • Coton bio", statut: "standard", detail: "Confection propre et système de longueurs imbattable, mais tarif désormais au-dessus de Hast." },
      { marque: "Suitsupply", prix: 105, qualite: 8, origin: "Tisseurs IT (Albini/Mason)", statut: "standard", detail: "Excellents tissus italiens double retors et belles ouvertures de cols." },
      { marque: "Octobre", prix: 105, qualite: 7, origin: "Europe • Casual", statut: "standard", detail: "Belles matières casual texturées, mais montage chemisier plus simple que Hast/Kamakura." },
      { marque: "Figaret", prix: 120, qualite: 6, origin: "Europe • Historique", statut: "overpriced", detail: "Qualité honnête mais prix dépassé face à Hast (85 €) ou Kamakura (135 €)." },
      { marque: "Balibaris", prix: 120, qualite: 5, origin: "Europe/Asie", statut: "overpriced", detail: "Style parisien facile mais fort coefficient de marque sur des tissus standard." },
      { marque: "Ralph Lauren", prix: 135, qualite: 6, origin: "Multi-origines • OCBD", statut: "overpriced", detail: "Oxford solide mais tarif doublé par le logo face à Kamakura." },
      { marque: "Kamakura", prix: 135, qualite: 9, origin: "Japon • 8-9 pts/cm", statut: "optimal", detail: "Benchmark mondial (Styleforum) : roulé de col OCBD légendaire, nacre épaisse (attention à l'usure poignets si coupe trop serrée)." },
      { marque: "Officine Générale", prix: 195, qualite: 7, origin: "Portugal • Créateur", statut: "overpriced", detail: "Très beaux tissus lavés japonais/italiens, mais tarif créateur." },
      { marque: "Eton", prix: 195, qualite: 9, origin: "Europe • Infroissable ELS", statut: "standard", detail: "Référence business : coton extra-longues fibres infroissable haute longévité." },
      { marque: "Stenströms", prix: 195, qualite: 9, origin: "Suède/Estonie • Royal", statut: "standard", detail: "Double retors très fin et constance de confection remarquable." },
      { marque: "Hilditch & Key", prix: 210, qualite: 8, origin: "Jermyn Street", statut: "standard", detail: "Single-needle précis et motifs britanniques classiques." },
      { marque: "Turnbull & Asser", prix: 295, qualite: 9, origin: "Angleterre • Gloucester", statut: "standard", detail: "Patrimoine anglais, cols 3 boutons iconiques et nacre d'Australie." },
      { marque: "Finamore", prix: 340, qualite: 10, origin: "Naples (IT) • 7 passages main", statut: "optimal", detail: "Plafond artisanal : épaule froncée à la main, boutonnières main, confort et drapé inégalés." },
      { marque: "Charvet", prix: 490, qualite: 10, origin: "Paris • Place Vendôme", statut: "overpriced", detail: "Tissus exclusifs et perfection absolue, tarif palace hors frontière rationnelle." }
    ]
  },

  polos: {
    label: "Polos",
    shortLabel: "Polos",
    group: "hauts",
    maxX: 280,
    items: [
      { marque: "H&M", prix: 18, qualite: 2, origin: "Fast-fashion • Piqué court", statut: "overpriced", detail: "Col mou qui gondole dès le 2e lavage, piqué fin qui vrille et perd sa teinte en une saison." },
      { marque: "Uniqlo", prix: 25, qualite: 6, origin: "Asie • Piqué coton / AIRism", statut: "optimal", detail: "Optimum petit budget : coupe propre et col qui tient étonnamment bien pour 25 € (privilégier le piqué 100 % coton)." },
      { marque: "Arket", prix: 59, qualite: 6, origin: "Groupe H&M • Piqué bio", statut: "standard", detail: "Maille piquée sobre et sans logo, mais tenue du col et longueur de fibre dans la moyenne industrielle H&M." },
      { marque: "Kent Wang", prix: 70, qualite: 8, origin: "D2C • Col chemise, nacre", statut: "optimal", detail: "Secret culte Reddit / Styleforum : vrai col monté comme une chemise (ne roule jamais sous une veste) et boutons en nacre." },
      { marque: "Hast", prix: 75, qualite: 8, origin: "Portugal • Piqué coton bio dense", statut: "optimal", detail: "Optimum européen accessible : piqué dense structuré, col propre sans logo ostentatoire et boutons bien finis." },
      { marque: "Asket", prix: 85, qualite: 8, origin: "Portugal • Piqué 240g ELS", statut: "optimal", detail: "Excellent piqué longues fibres (240 g/m²), 15 tailles avec longueurs ajustables et zéro déformation après lavages." },
      { marque: "Octobre", prix: 95, qualite: 6, origin: "Europe • Piqué / Maille casual", statut: "overpriced", detail: "Belles textures (bouclette, tricot) et palettes réussies, mais piqué classique moins stable qu'Asket ou Hast à prix supérieur." },
      { marque: "Suitsupply", prix: 99, qualite: 8, origin: "Europe/Chine • Mérinos / Piqué fin", statut: "standard", detail: "Très bons polos en maille mérinos ou coton soyeux à col ouvert structuré, pensés pour glisser sous un blazer." },
      { marque: "Fred Perry", prix: 105, qualite: 6, origin: "Asie/PT (M12 UK à 135€)", statut: "overpriced", detail: "Le M3600 standard est surpayé ; seul le M12 fabriqué en Angleterre offre un piqué dense digne de l'héritage." },
      { marque: "Lacoste", prix: 115, qualite: 7, origin: "Pérou/Maroc/FR • Petit Piqué L.12.12", statut: "standard", detail: "Icône endurante (10-15 ans hors sèche-linge) : vrai petit piqué respirant et nacre, mais QC variable selon usine et prime logo." },
      { marque: "Polo Ralph Lauren", prix: 125, qualite: 5, origin: "Multi-origines • Piqué Mesh", statut: "overpriced", aliases: "Ralph Lauren", detail: "Piqué souple et nuancier géant, mais col qui s'affaisse vite, rétrécissement notable et fort coefficient logo." },
      { marque: "Sunspel (Riviera)", prix: 155, qualite: 9, origin: "Portugal/UK • Maille Q75", statut: "optimal", detail: "Référence estivale absolue (Reddit / 007) : maille nid d'abeille ultra-respirante et drapé fluide (plus délicat qu'un gros piqué)." },
      { marque: "Luca Faloni", prix: 175, qualite: 8, origin: "Italie • Col une-pièce", statut: "standard", detail: "Superbe col une-pièce qui tient droit sous une veste et finitions italiennes soignées ; tarif intermédiaire entre Sunspel et Smedley." },
      { marque: "John Smedley", prix: 235, qualite: 10, origin: "Angleterre • Coton Sea Island", statut: "optimal", detail: "Plafond mondial du polo tricoté : authentique Sea Island Cotton (ou mérinos 30GG), remaillage main à Lea Mills et éclat soyeux." },
      { marque: "Zanone (Slowear)", prix: 260, qualite: 9, origin: "Italie • IceCotton haute torsion", statut: "overpriced", detail: "Fil breveté IceCotton hyper frais, sec et anti-transpiration ; excellence textile mais forte inflation tarifaire Slowear." }
    ]
  },

  tshirts: {
    label: "T-shirts",
    shortLabel: "T-shirts",
    group: "hauts",
    maxX: 110,
    items: [
      { marque: "H&M", prix: 10, qualite: 2, origin: "Fast-fashion • Fibres courtes", statut: "overpriced", detail: "Col détruit en 3 lavages, vrillage massif des coutures latérales, boulochage immédiat." },
      { marque: "Zara", prix: 18, qualite: 3, origin: "Inditex • Fibres courtes", statut: "overpriced", detail: "Au même prix qu'Uniqlo U, la tenue du col et du jersey est nettement inférieure." },
      { marque: "Uniqlo (U / Supima)", prix: 18, qualite: 7, origin: "Asie • U 240g / Supima", statut: "optimal", detail: "Consensus YouTube (Iron Snail, Shift Fashion) : imbattable sous 20 €. Uniqlo U pour le col blindé, Supima pour la fluidité." },
      { marque: "Arket (Heavyweight)", prix: 29, qualite: 7, origin: "Groupe H&M • 230-250g", statut: "standard", detail: "Attention : gamme standard médiocre (col fragile), mais le Heavyweight 240g tient très bien la couleur et la forme." },
      { marque: "Massimo Dutti", prix: 30, qualite: 4, origin: "Inditex • Mercerisé", statut: "overpriced", detail: "Aspect lisse flatteur en magasin, perte rapide de tenue et de couleur après 10 lavages." },
      { marque: "COS", prix: 35, qualite: 7, origin: "Groupe H&M • 210-230g", statut: "standard", detail: "Jersey dense et col épais durables, bonne alternative structurée si la coupe boxy convient." },
      { marque: "Hast", prix: 40, qualite: 7, origin: "Europe • Coton bio", statut: "standard", detail: "Coton bio propre et confection UE, mais n'est pas le cœur de métier de la maison (moins technique qu'Asket)." },
      { marque: "Asket", prix: 48, qualite: 8, origin: "Portugal • Coton longues fibres", statut: "optimal", detail: "Test White Tee Lab (251h / 20 lavages) : 1,2 % retrait, 0 boulochage, coutures nettes (léger vrillage 2 cm)." },
      { marque: "Octobre", prix: 50, qualite: 6, origin: "Portugal • Coton bio", statut: "overpriced", detail: "Belles couleurs et épaisseur agréable, mais tarif supérieur à Asket sans gain de stabilité textile." },
      { marque: "Balibaris", prix: 60, qualite: 5, origin: "Portugal", statut: "overpriced", detail: "Forte prime marketing pour un jersey standard équivalent à du 30-35 €." },
      { marque: "Japonais (Whitesville)", prix: 85, qualite: 10, origin: "Japon • Tubulaire Loopwheel", statut: "optimal", detail: "Plafond technique (Iron Snail / BIFL) : tricotage tubulaire sans coutures latérales (0 vrillage) et col binder indestructible." },
      { marque: "Ralph Lauren", prix: 95, qualite: 5, origin: "Multi-origines • Jersey fin", statut: "overpriced", detail: "Jersey souple agréable mais finesse fragile et coefficient logo x3." }
    ]
  },

  costumes: {
    label: "Costumes",
    shortLabel: "Costumes",
    group: "tailoring",
    maxX: 1900,
    items: [
      { marque: "Zara", prix: 180, qualite: 2, origin: "Fast-fashion • Thermocollé poly", statut: "overpriced", detail: "100 % thermocollé rigide, tissus synthétiques qui brillent et ne respirent pas, revers étroits datés : jetable." },
      { marque: "Spier & Mackay", prix: 410, qualite: 8, origin: "D2C Canada • Semi-entoilé VBC", statut: "optimal", detail: "Benchmark r/malefashionadvice & Styleforum : vrai semi-entoilé, draps Vitale Barberis Canonico, revers généreux (prévoir frais d'import UE)." },
      { marque: "Anthony Garçon", prix: 450, qualite: 6, origin: "Europe • Semi-entoilé, 3 drops", statut: "standard", aliases: "Anthony Garcon Ugo Baldini", detail: "Bon prêt-à-porter parisien d'entrée (ex-Ugo Baldini) : 100 % laine vierge, drops 6/7/8 et retouches atelier, mais épaules parfois rigides." },
      { marque: "Octobre", prix: 485, qualite: 6, origin: "Europe • Semi-entoilé casual", statut: "standard", detail: "Belles étoffes texturées et coupes décontractées réussies, mais structure tailleur plus légère et moins de réserve de retouche que Suitsupply." },
      { marque: "Suitsupply", prix: 499, qualite: 8, origin: "Chine • Semi/Full canvas IT", statut: "optimal", detail: "Roi du rapport qualité/prix en boutique UE : drapiers italiens (VBC, Drago), vrai semi-entoilé (full canvas dès 699 €) et retouches rapides." },
      { marque: "Balibaris", prix: 595, qualite: 4, origin: "Europe • Thermocollé / Léger", statut: "overpriced", detail: "Tarif proche de Gambler ou Pini Parma pour des montages souvent thermocollés ou peu structurés et des tissus standard." },
      { marque: "Gambler", prix: 690, qualite: 8, origin: "Paris (Madeleine) • Demi-mesure", statut: "optimal", detail: "Institution parisienne depuis 40 ans : prix unique 690 € en montage semi-traditionnel sur 5 000 draps anglais/italiens. Sans RDV et délais longs en saison mariages, mais RQP redoutable." },
      { marque: "Samson", prix: 750, qualite: 6, origin: "Demi-mesure FR • Europe/Asie", statut: "overpriced", detail: "Pionnier de la demi-mesure accessible, mais constance de prise de mesures très inégale selon la boutique (forums) et facture vite alourdie par les options." },
      { marque: "Boggi Milano", prix: 790, qualite: 6, origin: "Italie/UE • Montage variable", statut: "overpriced", detail: "Allure business italienne propre, mais forte inflation et trop de vestes thermocollées ou mélangées stretch vendues au prix du semi-entoilé." },
      { marque: "Blandin & Delloye", prix: 820, qualite: 8, origin: "Demi-mesure FR • Semi/Full canvas", statut: "standard", detail: "Référence sérieuse de la demi-mesure française : vrai conseil morphologique, drapiers réputés (Scabal, Dormeuil, VBC) et entoilage propre." },
      { marque: "Pini Parma", prix: 850, qualite: 9, origin: "Italie • Semi/Full canvas, tissus IT", statut: "optimal", detail: "Optimum sartorial européen (VGL / Styleforum) : confection italienne, épaule napolitaine douce, pantalons taille haute à pinces et draps Loro Piana / VBC." },
      { marque: "De Fursac", prix: 995, qualite: 6, origin: "Europe • SMCP, tissus IT", statut: "overpriced", detail: "Belles laines italiennes (Cerruti, Marzotto), mais trop de modèles encore thermocollés ou semi-entoilés basiques frôlant 1 000 €." },
      { marque: "Husbands", prix: 1490, qualite: 10, origin: "Naples (IT) • Entoilage intégral UK", statut: "optimal", detail: "Plafond du prêt-à-porter parisien : entoilage intégral souple, draps anglais lourds (Fox Brothers, Dugdale), épaule cigarette sculpturale et finitions main." },
      { marque: "Canali", prix: 1750, qualite: 9, origin: "Italie • Entoilage intégral", statut: "standard", detail: "Confection italienne irréprochable en entoilage intégral et confort remarquable, mais tarif boutique élevé face à Husbands ou une belle petite mesure." }
    ]
  },

  pantalons: {
    label: "Pantalons",
    shortLabel: "Pantalons",
    group: "tailoring",
    maxX: 420,
    items: [
      { marque: "Uniqlo", prix: 40, qualite: 6, origin: "Asie • Coton/Synthétique", statut: "optimal", detail: "Optimum petit budget : coupes propres et tenue correcte malgré la présence de polyester." },
      { marque: "Zara / H&M", prix: 45, qualite: 2, origin: "Fast-fashion • Polyester", statut: "overpriced", detail: "Tissus synthétiques qui brillent vite et coutures qui lâchent." },
      { marque: "Massimo Dutti", prix: 75, qualite: 5, origin: "Inditex", statut: "overpriced", detail: "Présentation soignée mais doublures polyester et laines fines fragiles." },
      { marque: "COS", prix: 95, qualite: 6, origin: "Groupe H&M", statut: "standard", detail: "Volumes contemporains réussis, matières honnêtes sans construction tailleur." },
      { marque: "Dockers", prix: 110, qualite: 4, origin: "Chino industriel", statut: "overpriced", detail: "Qualité textile devenue très basique face aux spécialistes actuels." },
      { marque: "Hast", prix: 110, qualite: 8, origin: "Europe • 100 % coton/laine", statut: "optimal", detail: "Optimum accessible : chinos épais 100 % coton et pantalons 100 % laine bien construits." },
      { marque: "Asket", prix: 125, qualite: 7, origin: "Portugal • Chino 275g", statut: "standard", detail: "Nuance Reddit : belle toile 275 g/m² et tailles précises, mais retours mitigés sur quelques fils lâches." },
      { marque: "Octobre", prix: 125, qualite: 7, origin: "Europe • Casual", statut: "standard", detail: "Belles matières texturées (velours, laine), finitions intérieures simples." },
      { marque: "Balibaris", prix: 145, qualite: 5, origin: "Europe/Asie", statut: "overpriced", detail: "Montage industriel basique facturé au prix d'un vrai pantalon tailleur Suitsupply." },
      { marque: "Suitsupply", prix: 145, qualite: 8, origin: "Tisseurs IT (VBC/Drago)", statut: "optimal", detail: "Optimum laine : vrais tissus italiens, V d'aisance, ceinture montée et réserve de retouche." },
      { marque: "López Aragón", prix: 160, qualite: 9, origin: "Espagne • Sartorial", statut: "optimal", detail: "Secret bien gardé des forums : confection espagnole quasi artisanale en tissus anglais/italiens." },
      { marque: "Scavini", prix: 165, qualite: 9, origin: "France/UE • Sartorial", statut: "optimal", detail: "Optimum français : coupes taille haute/normale équilibrées, flanelles lourdes et finitions tailleur." },
      { marque: "Officine Générale", prix: 260, qualite: 7, origin: "Portugal • Créateur", statut: "overpriced", detail: "Belles matières casual lavées mais absence de montage tailleur à 260 €." },
      { marque: "Incotex", prix: 320, qualite: 9, origin: "Slowear • Italie/UE", statut: "standard", detail: "Ceinture couture et tombé légendaire, mais forte inflation tarifaire ces 5 dernières années." },
      { marque: "Rota", prix: 380, qualite: 10, origin: "Italie (Parme) • Main", statut: "optimal", detail: "Plafond sartorial mondial : confection semi-traditionnelle de Parme, équilibre parfait." }
    ]
  },

  jeans: {
    label: "Jeans",
    shortLabel: "Jeans",
    group: "tailoring",
    maxX: 420,
    items: [
      { marque: "H&M / Zara", prix: 35, qualite: 2, origin: "Fast-fashion • Stretch", statut: "overpriced", detail: "Toile fine chargée en élasthanne, délavages chimiques qui brûlent la fibre." },
      { marque: "Uniqlo Selvedge", prix: 50, qualite: 7, origin: "Toile Kaihara (Japon)", statut: "optimal", detail: "Anomalie du marché : vraie toile selvedge japonaise Kaihara (2 % stretch) intouchable sous 100 €." },
      { marque: "Levi's (Standard)", prix: 110, qualite: 4, origin: "Usines multiples", statut: "overpriced", detail: "Qualité très dégradée : toiles fines, contrôle qualité aléatoire et forte part d'élasthanne." },
      { marque: "Carhartt WIP", prix: 115, qualite: 7, origin: "100 % coton • Workwear", statut: "standard", detail: "Toile épaisse sans stretch, triple couture robuste : fiable mais sans caractère selvedge." },
      { marque: "Asket", prix: 140, qualite: 8, origin: "Italie (Candiani 13 oz)", statut: "optimal", detail: "Optimum européen : 100 % coton bio italien brut, système tour de taille/longueur précis." },
      { marque: "Octobre", prix: 145, qualite: 6, origin: "Europe • Casual", statut: "overpriced", detail: "Coupes agréables mais toiles standard sans valeur ajoutée denim face à Asket/Edwin." },
      { marque: "Edwin", prix: 150, qualite: 8, origin: "Selvedge japonais", statut: "standard", detail: "Bonne porte d'entrée vers le selvedge japonais (Kaihara/Kuroki) en soldes." },
      { marque: "Nudie", prix: 165, qualite: 8, origin: "100 % bio • Réparation à vie", statut: "standard", detail: "Coton bio propre et service de réparation gratuite à vie qui prolonge réellement la durée." },
      { marque: "A.P.C.", prix: 210, qualite: 8, origin: "Selvedge japonais brut", statut: "standard", aliases: "APC", detail: "Patine iconique mais coutures d'entrejambe réputées fragiles si porté trop ajusté." },
      { marque: "Levi's Vintage (LVC)", prix: 260, qualite: 9, origin: "Japon • Archives", statut: "standard", detail: "Excellente toile selvedge japonaise et fidélité historique, un peu cher face à Momotaro." },
      { marque: "Momotaro", prix: 275, qualite: 9, origin: "Japon (Kojima) • Zimbabwe", statut: "optimal", detail: "Optimum japonais : coton du Zimbabwe extra-longues fibres, teinture indigo profonde, montage irréprochable." },
      { marque: "Acne Studios", prix: 290, qualite: 5, origin: "Créateur • Toile standard", statut: "overpriced", detail: "On paie uniquement le patronage mode ; toile et montage très inférieurs à du denim japonais." },
      { marque: "OrSlow", prix: 295, qualite: 9, origin: "Japon • Métiers anciens", statut: "optimal", detail: "Référence absolue des forums (Styleforum) : toile tissée lentement, grain organique unique." },
      { marque: "Iron Heart", prix: 380, qualite: 10, origin: "Japon • 21-25 oz", statut: "optimal", detail: "Plafond technique BIFL : toiles ultra-lourdes respirantes et coutures poly-core indestructibles." }
    ]
  },

  shorts_sport: {
    label: "Shorts de sport",
    shortLabel: "Shorts sport",
    group: "tailoring",
    maxX: 230,
    items: [
      { marque: "Decathlon (Kiprun)", prix: 20, qualite: 7, origin: "Asie • Run 500/900 + poches", statut: "optimal", detail: "Anomalie absolue sous 25 € : gammes Kiprun très respirantes avec vraie poche smartphone anti-rebond et coutures endurantes." },
      { marque: "H&M Move", prix: 22, qualite: 3, origin: "Fast-fashion • Poly basique", statut: "overpriced", detail: "Tissu qui retient les odeurs, poches qui ballottent en courant et élastique de taille qui se détend rapidement." },
      { marque: "Under Armour", prix: 35, qualite: 5, origin: "Asie • Polyester standard", statut: "standard", detail: "Correct pour la salle, mais coupes amples datées et tissus basiques qui peluchent aux frottements de barre." },
      { marque: "Adidas (Own The Run)", prix: 40, qualite: 6, origin: "Asie • Poly recyclé Aeroready", statut: "standard", detail: "Polyvalent et fiable en running loisir, mais doublure slip parfois irritante sur sorties >15 km et rangements limités." },
      { marque: "Gymshark", prix: 45, qualite: 4, origin: "Asie • Poly-élasthanne fitness", statut: "overpriced", detail: "Marketing efficace et coupe flatteuse, mais coutures et logos thermocollés qui s'usent vite après une vingtaine de lavages." },
      { marque: "Nike (Challenger / Stride)", prix: 48, qualite: 6, origin: "Asie • Dri-FIT léger", statut: "standard", detail: "Bon maintien et poche arrière zippée pratique, mais durabilité de l'élastique et finitions inférieures à Patagonia/Janji." },
      { marque: "Path Projects (Sykes)", prix: 58, qualite: 8, origin: "D2C USA • Toray Primeflex", statut: "optimal", detail: "Plébiscité r/running : tissu japonais Toray 4-way stretch ultra-léger, 3 poches zippées zéro rebond, sans doublure (durée de vie doublée)." },
      { marque: "Janji (AFO Middle)", prix: 68, qualite: 9, origin: "Asie • Tissu AFO 88g", statut: "optimal", detail: "Référence sorties longues (OutdoorGearLab / Treeline) : sensation seconde peau zéro frottement même sous 35 °C et séchage éclair." },
      { marque: "Vuori (Kore / Banks)", prix: 72, qualite: 8, origin: "Asie • Doublure boxer douce", statut: "standard", detail: "Roi du confort polyvalent (salle + quotidien) grâce à sa doublure boxer anti-frottement, mais moins résistant à l'abrasion que Ten Thousand." },
      { marque: "Lululemon (Pace Breaker)", prix: 78, qualite: 9, origin: "Asie • Tissu Swift 4-way", statut: "optimal", detail: "Benchmark polyvalent muscu + running : tissu Swift quasi inusable, zéro boulochage après des années (ou License to Train pour barres)." },
      { marque: "Patagonia (Strider Pro)", prix: 80, qualite: 9, origin: "Vietnam • Ripstop + 5 poches", statut: "optimal", detail: "N°1 mondial trail & longue distance (iRunFar) : 96 g seulement, 5 poches ceinture ultra-stables pour gels/téléphone et garantie Ironclad à vie." },
      { marque: "Ten Thousand (Interval)", prix: 82, qualite: 9, origin: "Asie • Haute abrasion + ions Ag", statut: "optimal", detail: "N°1 mondial training / CrossFit (GarageGymReviews) : résiste aux frottements de barres olympiques, doublure compression anti-odeurs et ceinture indéformable." },
      { marque: "Tracksmith (Session)", prix: 88, qualite: 8, origin: "Asie/UE • Tissu italien Veloce", statut: "standard", detail: "Toucher luxueux, esthétique rétro-athletic superbe et doublure très douce, mais rangements plus minimalistes que Patagonia/Janji." },
      { marque: "Soar Running", prix: 125, qualite: 10, origin: "Europe • Micro-tissé IT laser", statut: "optimal", detail: "Plafond technique performance (220 Triathlon) : tissu italien micro-perforé, ourlets thermocollés laser zéro couture et ventilation de compétition." },
      { marque: "Satisfy Running", prix: 210, qualite: 8, origin: "Europe • Ripstop japonais Justice", statut: "overpriced", detail: "Matières japonaises superbes et esthétique mode-running culte, mais tarif créateur x2,5 face à Patagonia/Soar sans gain fonctionnel proportionnel." }
    ]
  },

  cabans: {
    label: "Cabans",
    shortLabel: "Cabans",
    group: "manteaux",
    maxX: 1200,
    items: [
      { marque: "Zara", prix: 120, qualite: 2, origin: "Fast-fashion • 40-60 % poly", statut: "overpriced", detail: "Drap fin majoritairement synthétique qui bouloche en un hiver et ne coupe pas le vent : coupe mode mais jetable." },
      { marque: "Uniqlo", prix: 150, qualite: 5, origin: "Asie • Laine/nylon ~600g", statut: "optimal", detail: "Optimum budget urbain : coupe propre et finitions honnêtes sous 160 €, mais grammage moyen insuffisant par grand froid." },
      { marque: "Massimo Dutti", prix: 250, qualite: 5, origin: "Inditex • Drap ~500g + poly", statut: "overpriced", detail: "Look chic en magasin mais drap trop léger et doublures synthétiques peu durables." },
      { marque: "Octobre", prix: 360, qualite: 6, origin: "Europe • Drap laine 75-80 %", statut: "standard", detail: "Belles teintes et coupe moderne facile à porter, mais drap plus souple/léger que les spécialistes maritimes." },
      { marque: "Balibaris", prix: 395, qualite: 5, origin: "Europe • Mélange polyamide", statut: "overpriced", detail: "Tarif identique à Dalmard Marine ou Armor-Lux pour un drap nettement moins dense et sans savoir-faire maritime." },
      { marque: "Suitsupply", prix: 399, qualite: 7, origin: "Chine • 100 % laine (Longda)", statut: "standard", detail: "Meilleur caban « tailleur » sous 400 € (nettement au-dessus de Balibaris/Octobre) : 100 % pure laine, patte tempête, épaules structurées et coupe citadine flatteuse. Mais drap chinois Longda plus urbain que le Melton marin 800-900g d'Armor-Lux Héritage/Le Glazik/Schott (version laine-cachemire italienne Botto Giuseppe à 549 €)." },
      { marque: "Schott NYC (740)", prix: 410, qualite: 8, origin: "USA • Melton 32 oz (80/20)", statut: "optimal", detail: "Légende utilitaire (US Navy) : blindage 32 oz (~900 g/m²) quasi indestructible et doublure matelassée très chaude. Coupe boxy et 20 % nylon mécanique." },
      { marque: "Armor-Lux (Héritage)", prix: 420, qualite: 8, origin: "Bretagne/UE • 100 % laine ~740g", statut: "optimal", detail: "Valeur sûre bretonne : privilégier impérativement la gamme « Héritage » 100 % laine (éviter les versions d'entrée en 70/30)." },
      { marque: "Le Glazik", prix: 435, qualite: 8, origin: "Quimper (FR) • Drap 800g", statut: "optimal", detail: "Maison bretonne historique (1928) saluée sur r/AchatPourLaVie : drap lourd 100 % laine ultra-serré, boutons ancre solides et coupe intemporelle." },
      { marque: "Saint James (Galion)", prix: 470, qualite: 8, origin: "Normandie/UE • Drap 780g", statut: "standard", detail: "Coupe plus citadine et ajustée que Schott, belle tenue du col officier ; vérifier la composition (certains modèles mélangés 80/20)." },
      { marque: "Dalmard Marine (Oslo)", prix: 495, qualite: 9, origin: "Paimpol (FR) • Laine EPV imperméable", statut: "optimal", detail: "Étalon-or du caban français (r/AchatPourLaVie) : drap 100 % laine français tissé par une Entreprise du Patrimoine Vivant, déperlant naturellement, durée >20 ans." },
      { marque: "Gloverall (Admiralty)", prix: 540, qualite: 8, origin: "Angleterre • Melton >700g", statut: "standard", detail: "Confection britannique authentique et beau col structuré, légèrement moins lourd que Dalmard Oslo ou Pike Brothers à prix comparable." },
      { marque: "Pike Brothers (1938)", prix: 560, qualite: 9, origin: "Europe • Melton 100 % laine 850g", statut: "optimal", detail: "Reproduction militaire fidèle : drap massif 850 g/m², poches chauffe-mains en velours côtelé et boutons ultra-robustes." },
      { marque: "Le Mont Saint-Michel", prix: 590, qualite: 7, origin: "Europe • Drap ~650g", statut: "overpriced", detail: "Beau style workwear-chic et jolies finitions, mais grammage inférieur aux vrais cabans marins Dalmard/Pike Brothers." },
      { marque: "Billy Reid (Bond)", prix: 795, qualite: 8, origin: "Italie • Melton 80/20, col cuir", statut: "standard", detail: "Célèbre caban de Skyfall : coupe cintrée redoutablement flatteuse, détails cuir sous le col et boutons en corne, mais laine 80/20 plus légère." },
      { marque: "Private White V.C.", prix: 995, qualite: 10, origin: "Manchester (UK) • Melton 900g", statut: "optimal", detail: "Plafond européen BIFL (Styleforum / Reddit) : confection artisanale à Manchester, drap Melton anglais massif, boutons corne véritable, finitions militaires d'exception." },
      { marque: "Buzz Rickson's", prix: 1050, qualite: 10, origin: "Japon • Melton 36 oz 100 % laine", statut: "optimal", detail: "Graal absolu des puristes (repro US Navy 1910s) : drap Melton 36 oz tissé au Japon, poches doublées velours, densité unique au monde." },
      { marque: "Celine / Saint Laurent", prix: 1150, qualite: 6, origin: "Italie/UE • Drap fin créateur", statut: "overpriced", detail: "Silhouette couture affûtée, mais drap nettement plus léger qu'un caban militaire anglais/japonais et fort coefficient maison de luxe." }
    ]
  },

  trenchs: {
    label: "Trenchs",
    shortLabel: "Trenchs",
    group: "manteaux",
    maxX: 2600,
    items: [
      { marque: "Zara", prix: 99, qualite: 2, origin: "Fast-fashion • Poly-coton fin", statut: "overpriced", detail: "Toile mince non déperlante, ceinture molle et boutons plastique qui lâchent rapidement." },
      { marque: "Uniqlo", prix: 119, qualite: 6, origin: "Asie • Gabardine déperlante", statut: "optimal", detail: "Optimum budget : coupe raglan réussie (notamment gammes U / JW Anderson), traitement déperlant efficace et finitions propres sous 120 €." },
      { marque: "Massimo Dutti", prix: 230, qualite: 5, origin: "Inditex • Coton/Polyamide", statut: "overpriced", detail: "Esthétique sobre mais toile légère peu coupe-vent et doublure polyester moyenne." },
      { marque: "London Fog", prix: 240, qualite: 6, origin: "Asie • Poly-coton doublé", statut: "standard", detail: "Classique américain pragmatique et bon bouclier pluie grâce à la doublure amovible, mais tissus synthétiques peu nobles (préférer le vintage USA)." },
      { marque: "COS", prix: 250, qualite: 6, origin: "Groupe H&M • Gabardine coton", statut: "standard", detail: "Volumes contemporains architecturaux et coton serré honnête, mais détails de trench simplifiés." },
      { marque: "Octobre", prix: 335, qualite: 6, origin: "Europe • Gabardine déperlante", statut: "standard", detail: "Belle coupe citadine et gabardine correcte, sans atteindre la densité technique des spécialistes britanniques ou italiens." },
      { marque: "Sandro / The Kooples", prix: 560, qualite: 4, origin: "Europe/Asie • Coton mode", statut: "overpriced", detail: "Coupe cintrée mode mais toile fine, doublure synthétique et détails décoratifs facturés au prix d'un spécialiste." },
      { marque: "A.P.C.", prix: 790, qualite: 6, origin: "Europe • Gabardine coton", statut: "overpriced", aliases: "APC", detail: "Ligne minimaliste parisienne très propre (Trench / Mac), mais à 790 € avec boutons imitation corne et gabardine standard, on paie surtout la griffe face à Grenfell ou Sealup." },
      { marque: "Sealup", prix: 1050, qualite: 9, origin: "Italie (Milan, 1935) • Thermosoudé", statut: "optimal", detail: "Spécialiste milanais historique (fournisseur du luxe) : gabardine ultra-dense, coutures étanchées et élégance italienne parfaite sur costume." },
      { marque: "Aquascutum", prix: 1150, qualite: 8, origin: "UK / Europe • Gabardine Aqua 5", statut: "standard", detail: "Co-inventeur historique du trench (1851), gabardine imperméable réputée ; vérifier l'étiquette (privilégier les pièces Made in England)." },
      { marque: "Grenfell", prix: 1190, qualite: 9, origin: "Londres (UK) • Grenfell Cloth 600", statut: "optimal", detail: "Optimum britannique puriste : tissage exclusif ultra-serré (600 fils/pouce) naturellement coupe-vent et déperlant, monté à Londres à moitié prix de Burberry." },
      { marque: "Lemaire", prix: 1190, qualite: 7, origin: "Europe • Gabardine sèche", statut: "overpriced", detail: "Drapé créateur exceptionnel et patronage unique, mais prix créateur élevé face à la technicité pure de Grenfell ou Private White." },
      { marque: "Mackintosh", prix: 1250, qualite: 9, origin: "Écosse (1823) • Coton caoutchouté", statut: "optimal", detail: "Savoir-faire unique : coutures collées main 100 % étanches (gamme caoutchoutée) ou superbe gabardine britannique." },
      { marque: "Private White V.C.", prix: 1290, qualite: 9, origin: "Manchester (UK) • Ventile L24", statut: "optimal", detail: "Benchmark Styleforum & Permanent Style : coton Ventile 100 % imperméable sans membrane plastique, boucles cuivre/corne et confection BIFL." },
      { marque: "Sanyo (100-Year Coat)", prix: 1350, qualite: 9, origin: "Japon • Gabardine coton Giza", statut: "standard", detail: "Ex-licencié japonais de Burberry : confection maniaque, gabardine ultra-serrée et doublure laine amovible pensée pour plusieurs décennies." },
      { marque: "Cohérence", prix: 1850, qualite: 10, origin: "Japon • Gabardine exclusive", statut: "optimal", aliases: "Coherence", detail: "Plafond mondial absolu (Permanent Style / Styleforum) : tissus exclusifs développés au Japon, manches raglan une-pièce au drapé sculptural inégalé." },
      { marque: "Burberry (Heritage)", prix: 2450, qualite: 9, origin: "Angleterre (Castleford) • Gabardine", statut: "overpriced", detail: "Icône absolue (Kensington / Westminster) toujours tissée et montée en Angleterre, mais tarif passé au-delà de 2 400 € (x2 face à Grenfell/Private White)." }
    ]
  },

  chaussures: {
    label: "Chaussures habillées",
    shortLabel: "Chaussures",
    group: "accessoires",
    maxX: 1580,
    items: [
      { marque: "Rudy's", prix: 129, qualite: 4, origin: "Portugal • Cousu Blake, cuir fin", statut: "standard", aliases: "Rudys", detail: "Entrée de gamme urbaine en vrai cousu Blake sous 130 €, mais cuir fin/corrigé qui marque vite et semelle peu endurante." },
      { marque: "Bexley", prix: 159, qualite: 4, origin: "Portugal/Inde • Blake (ex-GYW)", statut: "overpriced", detail: "A basculé majoritairement du Goodyear au Blake pour tenir ses prix ; cuirs secs/rigides à patine pauvre (pertinent uniquement en offre 2 paires)." },
      { marque: "Loding", prix: 220, qualite: 6, origin: "Portugal • Goodyear prix unique", statut: "standard", detail: "Vrai cousu Goodyear au prix fixe autour de 220 € ; formes françaises honnêtes, mais peausseries d'entrée un peu raides." },
      { marque: "Meermin", prix: 225, qualite: 7, origin: "Chine (design Majorque) • GYW", statut: "optimal", detail: "Optimum budget mondial (r/goodyearwelt) : tanneries européennes (Annonay/Weinheimer) et vrai Goodyear. Contreparties : rodage brutal, QC aléatoire et gamme « Flex » à éviter." },
      { marque: "Berwick 1707", prix: 240, qualite: 7, origin: "Espagne (Almansa) • Goodyear", statut: "standard", detail: "Alternative européenne à Meermin : cuir un peu rigide et finition rainette simple, mais fabrication 100 % Espagne plus constante." },
      { marque: "Septième Largeur", prix: 295, qualite: 7, origin: "Espagne • GYW, veau Annonay", statut: "standard", aliases: "7L Septieme Largeur", detail: "Belles formes parisiennes, peausseries françaises du Puy/Annonay et patines maison propres ; un cran sous TLB sur le contrefort/cambrion." },
      { marque: "Bowen", prix: 365, qualite: 6, origin: "Manfield • Goodyear (UK/UE)", statut: "overpriced", detail: "Formes classiques héritées de Michel Delaunay et vrai Goodyear, mais tarif monté à ~365 € avec des cuirs inférieurs à Carlos Santos ou TLB." },
      { marque: "Carlos Santos", prix: 375, qualite: 8, origin: "Portugal (Zarco) • GYW Handgrade", statut: "optimal", detail: "Optimum intermédiaire : les lignes Goodyear sous gravure (Handgrade) rivalisent avec Carmina sur les patines et peaux pour 100 € de moins (éviter la ligne Blake)." },
      { marque: "Doucal's", prix: 430, qualite: 5, origin: "Italie (Marches) • Majorité Blake", statut: "overpriced", aliases: "Ducals Doucals", detail: "Confort immédiat et souplesse italienne, mais montages majoritairement Blake/collés sur semelles gomme facturés au prix d'un grand Goodyear espagnol." },
      { marque: "TLB Mallorca (Artista)", prix: 445, qualite: 9, origin: "Espagne (Inca) • GYW taille fine", statut: "optimal", detail: "Consensus r/goodyearwelt & Sartorialisme : taille de guêpe (beveled waist), contrefort cuir véritable, veau Annonay/Stead. Imbattable sous 500 €." },
      { marque: "Carmina", prix: 495, qualite: 9, origin: "Espagne (Majorque) • Goodyear", statut: "optimal", detail: "Référence familiale Albaladejo : parc de formes exceptionnel, finitions irréprochables, semelles sous gravure et box-calf / cordovan premier choix." },
      { marque: "Crockett & Jones", prix: 640, qualite: 9, origin: "Northampton (UK) • GYW Mainline", statut: "standard", aliases: "C&J Crockett Jones", detail: "Institution britannique (1879) ultra-constante et durable ; inflation tarifaire récente qui rend Carmina/TLB plus rationnels (gamme Handgrade ~830 € au sommet)." },
      { marque: "Santoni", prix: 790, qualite: 6, origin: "Italie (Corridonia) • Gammes opaques", statut: "overpriced", detail: "Grand écart périlleux (Styleforum / Parisian Gentleman) : du Blake banal au cousu main sublime. Prix neuf très gonflé ; pertinent uniquement en gamme Goodyear soldée." },
      { marque: "J.M. Weston", prix: 890, qualite: 9, origin: "Limoges (FR) • Semelles Bastin", statut: "standard", aliases: "Weston JM Weston", detail: "Dernier bastion français (180, Golf, Chasse), tannerie de semelles à tannage végétal Bastin et multi-largeurs : solidité BIFL mais forte inflation tarifaire." },
      { marque: "Church's", prix: 1050, qualite: 6, origin: "Northampton • Groupe Prada", statut: "overpriced", aliases: "Churchs", detail: "Sanction unanime des forums : cuirs corrigés (Bookbinder) sur de nombreux modèles, baisse de qualité post-rachat Prada et prix x2,5 en 15 ans." },
      { marque: "Edward Green", prix: 1450, qualite: 10, origin: "Northampton (UK) • GYW / Main", statut: "optimal", detail: "Plafond absolu du prêt-à-porter anglais : sélection de peaux drastique, formes légendaires (202, 82), couture main sur l'empeigne et finitions horlogères." }
    ]
  },

  sneakers: {
    label: "Sneakers blanches",
    shortLabel: "Sneakers",
    group: "accessoires",
    maxX: 630,
    items: [
      { marque: "Reebok Club C 85", prix: 95, qualite: 7, origin: "Asie • Cuir souple + cupsole cousue", statut: "optimal", aliases: "Reebok", detail: "Optimum sous 100 € : une des dernières baskets rétro encore en vrai cuir souple (surtout en version Vintage) avec doublure éponge confortable et semelle cousue." },
      { marque: "Adidas Stan Smith", prix: 110, qualite: 3, origin: "Asie • PU synthétique recyclé", statut: "overpriced", detail: "Teardown Rose Anvil : passée au synthétique sur la version standard ; craquelle au lieu de se patiner (seule la version « Lux » en vrai cuir sauve la mise)." },
      { marque: "Nike Air Force 1", prix: 120, qualite: 4, origin: "Asie • Cuir enduit PU épais", statut: "overpriced", detail: "Teardown Rose Anvil : cuir fortement poncé et plastifié qui marque vite aux plis ; peu respirante et doublure talon fragile." },
      { marque: "Thursday Premier Low", prix: 145, qualite: 8, origin: "Mexique • Pleine fleur + doublure cuir", statut: "optimal", detail: "Teardown Rose Anvil : rapport matériaux/prix redoutable sous 150 € (cuir pleine fleur, doublure vachette, semelle cousue) ; forme légèrement plus massive." },
      { marque: "Veja Campo", prix: 150, qualite: 6, origin: "Brésil • Cuir ChromeFree épais", statut: "standard", detail: "Bon cuir épais traçable et semelle caoutchouc solide, mais languette rigide au rodage et doublure textile synthétique au talon." },
      { marque: "Jak Royal", prix: 195, qualite: 8, origin: "Portugal • Pleine fleur, doublure cuir", statut: "optimal", detail: "Optimum européen minimaliste : confection portugaise soignée, cuir pleine fleur souple sans surcouche plastique et semelle cousue sans logo." },
      { marque: "National Standard", prix: 220, qualite: 7, origin: "Portugal • Cuir Nappa cousu", statut: "standard", detail: "Proportions parisiennes très équilibrées et beau cuir italien assemblé au Portugal, mais hausse de prix récente face à Jak." },
      { marque: "Oliver Cabell Low 1", prix: 235, qualite: 6, origin: "Italie • Margom + pleine fleur", statut: "overpriced", detail: "Bonne base Margom italienne, mais retours forums fréquents sur un QC irrégulier, des retours payants et un marketing « transparence » exagéré." },
      { marque: "Axel Arigato Clean 90", prix: 255, qualite: 6, origin: "Portugal • Cuir IT + cupsole", statut: "overpriced", detail: "Silhouette épurée tendance, mais doublure et finitions internes plus légères que Zespa ou Koio au-delà de 250 €." },
      { marque: "Zespa ZSP4", prix: 265, qualite: 8, origin: "Portugal • Nappa pleine fleur", statut: "standard", detail: "Référence française (Aix-en-Provence) : cuir pleine fleur épais, doublure veau intégrale, semelle cousue latéralement très propre et excellente tenue." },
      { marque: "Koio Capri", prix: 295, qualite: 8, origin: "Italie (Marches) • Margom + plein cuir", statut: "optimal", detail: "Consensus Reddit : meilleure alternative italienne directe aux Common Projects, avec cuir pleine fleur épais non corrigé, doublure cuir et vraie semelle Margom." },
      { marque: "Goral Mellor II", prix: 335, qualite: 9, origin: "Angleterre (Sheffield) • Blake", statut: "optimal", detail: "Teardown Rose Anvil : vrai montage Blake permettant un ressemelage complet, intercalaire cuir et cuirs épais Horween/italiens." },
      { marque: "Common Projects Achilles", prix: 440, qualite: 7, origin: "Italie (Marches) • Margom", statut: "overpriced", detail: "Silhouette iconique au chaussant parfait, mais démontée par Rose Anvil : cuir nappa légèrement enduit et construction identique à des paires à 250 € (+180 € de prime statut)." },
      { marque: "Crown Northampton", prix: 480, qualite: 10, origin: "Northampton (UK) • Bottier main", statut: "optimal", detail: "Plafond absolu BIFL (Rose Anvil) : confection de bottier anglais (Overstone/Harlestone), semelle intérieure cuir végétal épais, contrefort cuir, ressemelage usine à vie." },
      { marque: "Maison Margiela Replica", prix: 590, qualite: 7, origin: "Italie • Veau souple + suède", statut: "overpriced", detail: "Design GAT mythique et cuir très doux dès le premier port, mais semelle fine qui s'use vite et coefficient luxe massif." }
    ]
  },

  ceintures: {
    label: "Ceintures en cuir",
    shortLabel: "Ceintures",
    group: "accessoires",
    maxX: 840,
    items: [
      { marque: "H&M", prix: 15, qualite: 2, origin: "Fast-fashion • PU / Croûte refendue", statut: "overpriced", detail: "Cuir refendu ou synthétique collé sur carton : craquelle autour du trou d'ardillon et se délamine en quelques mois." },
      { marque: "Zara", prix: 26, qualite: 3, origin: "Inditex • Croûte enduite / Zamak", statut: "overpriced", detail: "Présentation correcte en rayon mais cuir mince fortement pigmenté, tranches peintes qui s'écaillent et boucle légère." },
      { marque: "Uniqlo", prix: 30, qualite: 6, origin: "Tannerie Volpi (IT) • Pleine fleur", statut: "optimal", detail: "Anomalie budget (r/BuyItForLife) : vrai cuir pleine fleur italien tanné végétal, mono-épaisseur sans carton. Tranches brutes simples mais imbattable sous 35 €." },
      { marque: "Bexley", prix: 45, qualite: 5, origin: "Europe • Veau lisse doublé", statut: "standard", detail: "Honnête pour une première ceinture habillée assortie à ses souliers (surtout en lot), mais cuir plus sec et boucle basique face à Meermin/Hast." },
      { marque: "Meermin", prix: 60, qualite: 7, origin: "Chine (cuirs UE) • Veau / Suède", statut: "optimal", detail: "Optimum habillé accessible : mêmes peausseries européennes (Annonay / Charles F. Stead) que leurs souliers, doublure cuir et coutures régulières." },
      { marque: "Atelier Particulier", prix: 75, qualite: 8, origin: "France / IT • Pleine fleur végétal", statut: "optimal", detail: "Référence DNVB française : collet/croupon pleine fleur au tannage végétal, boucle en laiton massif et zéro marge intermédiaire." },
      { marque: "Hast", prix: 75, qualite: 7, origin: "Italie / Espagne • Cuir lisse / tressé", statut: "standard", detail: "Cuirs européens propres et boucles discrètes bien proportionnées ; très cohérent pour un vestiaire formel ou casual-chic sans surcoût." },
      { marque: "Octobre", prix: 85, qualite: 6, origin: "Europe • Cuir lisse / Suédé casual", statut: "standard", detail: "Style décontracté réussi et belles teintes marron/camel, mais épaisseur de cuir et tenue de boucle un cran sous Atelier Particulier ou Red Wing." },
      { marque: "Red Wing", prix: 90, qualite: 9, origin: "USA • Cuir Pioneer 4 mm (SB Foot)", statut: "optimal", detail: "Quasi indestructible (BIFL workwear/jean) : sangle épaisse issue de leur propre tannerie SB Foot, bords brunis main et boucle laiton massif (trop rustique sur costume)." },
      { marque: "Balibaris", prix: 95, qualite: 5, origin: "Europe • Cuir standard", statut: "overpriced", detail: "Tarif proche de Red Wing ou Laperruque pour un cuir plus fin, doublure collée moyenne et forte prime enseigne." },
      { marque: "Laperruque", prix: 115, qualite: 9, origin: "France / Suède • Veau pleine fleur", statut: "optimal", detail: "Optimum polyvalent costume/jean (VGL) : veau pleine fleur tanné végétal, tranches peintes et cirées main à la cire d'abeille, boucle laiton fine." },
      { marque: "Bleu de Chauffe", prix: 120, qualite: 9, origin: "Aveyron (FR) • Croupon végétal 4 mm", statut: "standard", detail: "Confection artisanale en Aveyron : cuir pleine fleur tanné végétal sans chrome très épais, boucle laiton ou manille, patine superbe sur 15+ ans." },
      { marque: "Tanner Goods", prix: 135, qualite: 9, origin: "USA (Portland) • Bridle 10-11 oz", statut: "standard", detail: "Légende workwear américaine : cuir bridle pleine fleur épais, tranches polies main, vis Chicago pour changer la boucle ; increvable." },
      { marque: "Carmina", prix: 145, qualite: 9, origin: "Espagne (Majorque) • Box-calf", statut: "optimal", detail: "Référence absolue pour assortir un richelieu habillé : box-calf premier choix, doublure veau pleine fleur cousue et finitions de bottier irréprochables." },
      { marque: "Anderson's", prix: 155, qualite: 8, origin: "Italie (Parme) • Atelier familial", statut: "standard", detail: "Spécialiste historique de Parme (renommé pour ses tressées et suédées) : belle souplesse et régularité, tarif un peu monté en boutique." },
      { marque: "Maison Boinet", prix: 165, qualite: 9, origin: "France (1858) • EPV Château-Renault", statut: "standard", detail: "Manufacture française Entreprise du Patrimoine Vivant (sous-traitant du luxe) : coupes nettes, belles peaux européennes et finitions sellier très élégantes." },
      { marque: "Crockett & Jones", prix: 195, qualite: 9, origin: "Angleterre • Veau / Suède assorti", statut: "standard", aliases: "C&J Crockett Jones", detail: "Parfaite correspondance de teinte avec leurs souliers de Northampton, cuir de haute tenue et boucle laiton solide ; un peu chère face à Carmina." },
      { marque: "Sympa Bonnard", prix: 210, qualite: 10, origin: "Suisse • Croupon chêne / Sellier main", statut: "optimal", detail: "Plafond artisanal puriste (VGL / Reddit) : cuir tanné lentement en fosse de chêne, filetage et astiquage des tranches main, couture sellier fil de lin poissé." },
      { marque: "J.M. Weston", prix: 320, qualite: 9, origin: "France (Limoges) • Box-calf / Bastin", statut: "standard", aliases: "Weston JM Weston", detail: "Très belle maroquinerie française assortie aux 180/Golf avec cuir de tanneries françaises de premier plan, mais forte prime maison." },
      { marque: "Celine", prix: 490, qualite: 6, origin: "Italie • Veau lisse + boucle Triomphe", statut: "overpriced", aliases: "Céline", detail: "Belle finition de surface et boucle Triomphe iconique, mais cuir fin doublé et construction mode vendue x4 pour la signature LVMH." },
      { marque: "Hermès", prix: 780, qualite: 10, origin: "France • Box / Togo / Epsom sellier", statut: "overpriced", aliases: "Hermes", detail: "Finition sellier-maroquinier au sommet mondial (cuirs exceptionnels, tranches cirées à chaud, boucle H ou Étrivière), mais tarif luxe x3,5 face à un artisan sellier." }
    ]
  },

  chaussettes: {
    label: "Chaussettes de ville",
    shortLabel: "Chaussettes",
    group: "accessoires",
    maxX: 42,
    items: [
      { marque: "Uniqlo", prix: 5, qualite: 5, origin: "Asie • Coton peigné + nylon", statut: "optimal", detail: "Optimum ultra-budget : les côtelées tiennent étonnamment bien pour 4-5 € la paire, mais trop courtes pour un port formel en costume." },
      { marque: "H&M / Celio", prix: 5, qualite: 2, origin: "Fast-fashion • Coton court", statut: "overpriced", detail: "Élastique qui lâche en 5 lavages, boulochage immédiat et trous au talon en quelques semaines." },
      { marque: "Calzedonia", prix: 7, qualite: 4, origin: "Europe/Asie • Fil d'Écosse fin", statut: "overpriced", detail: "Fil d'Écosse basique qui s'affine très vite sous le talon et glisse sur le mollet au fil de la journée." },
      { marque: "Archiduchesse", prix: 9, qualite: 6, origin: "France (Limousin) • Broussaud", statut: "standard", detail: "Belle palette de couleurs et fabrication française sérieuse, mais maille casual un peu épaisse pour des richelieus fins." },
      { marque: "Perrin", prix: 12, qualite: 7, origin: "France (Bourgogne) • Fil d'Écosse", statut: "optimal", detail: "Manufacture bourguignonne historique (1924) : vrai fil d'Écosse solide, remaillage propre et excellent rapport qualité/prix Made in France." },
      { marque: "Bleuforêt", prix: 14, qualite: 8, origin: "France (Vosges) • Fil d'Écosse", statut: "optimal", aliases: "Bleuforet", detail: "Valeur sûre française (usine de Vagney) : très bonne tenue dans le temps, bord-côte sans compression et beau fil d'Écosse accessible." },
      { marque: "Falke (Airport / Tiago)", prix: 18, qualite: 8, origin: "Allemagne/UE • Mérinos-coton", statut: "optimal", detail: "Référence européenne d'ingénierie textile : coupe anatomique pied G/D, gamme Airport (mérinos extérieur, coton intérieur) ultra-confortable et endurante." },
      { marque: "Royalties", prix: 20, qualite: 6, origin: "France • Coton peigné motifs", statut: "overpriced", detail: "Dessins parisiens originaux et fabrication française propre, mais tarif de spécialistes italiens pour un coton standard moins fin." },
      { marque: "Gammarelli", prix: 22, qualite: 9, origin: "Italie • Mi-bas Fil d'Écosse", statut: "optimal", detail: "Tailleur du Vatican (Mes Chaussettes Rouges) : mi-bas en fil d'Écosse ultra-fins et résistants, tenue parfaite sous le genou sans glisser." },
      { marque: "Mazarin", prix: 24, qualite: 9, origin: "Italie • Mi-bas renforcé", statut: "optimal", detail: "Benchmark parisien (Mes Chaussettes Rouges) : renfort talon/pointe remarquable, palette sartoriale immense et longévité plébiscitée." },
      { marque: "Doré Doré", prix: 24, qualite: 7, origin: "Italie (ex-FR) • Fil d'Écosse fin", statut: "standard", aliases: "Dore Dore", detail: "Maison historique au toucher très fin et élégant, mais fragilité plus marquée aux orteils depuis la délocalisation face à Mazarin/Bresciani." },
      { marque: "Pantherella", prix: 26, qualite: 8, origin: "Angleterre (Leicester) • Main", statut: "standard", detail: "Référence britannique historique (Sea Island / fil d'Écosse) : pointe remaillée main imperceptible, légèrement plus fines que Bresciani." },
      { marque: "Marcoliani", prix: 28, qualite: 8, origin: "Italie (Milan) • Fil d'Écosse", statut: "standard", detail: "Belle maison milanaise aux côtes soyeuses et motifs élégants, tenue très fiable dans le temps." },
      { marque: "Gallo", prix: 32, qualite: 7, origin: "Italie • Coton fin rayures", statut: "overpriced", detail: "Rayures multicolores iconiques et belle douceur, mais prix élevé et durabilité inférieure à Bresciani sur les talons." },
      { marque: "Bresciani", prix: 36, qualite: 10, origin: "Italie (Bergame) • 240 aiguilles", statut: "optimal", detail: "Plafond sartorial mondial (Styleforum / Permanent Style) : tricotage 240 aiguilles, fil d'Écosse longues fibres ou laine-soie, remaillage main parfait." }
    ]
  },

  echarpes: {
    label: "Écharpes cachemire",
    shortLabel: "Écharpes",
    group: "accessoires",
    maxX: 850,
    items: [
      { marque: "Monoprix", prix: 55, qualite: 4, origin: "Chine • Fibres courtes", statut: "standard", detail: "Douce à l'achat mais fibres courtes qui boulochent et s'affinent vite ; préférer un bon lambswool écossais à ce budget." },
      { marque: "Uniqlo", prix: 60, qualite: 5, origin: "Chine/Vietnam • Maille 100 %", statut: "optimal", detail: "Optimum petit budget : tricotage honnête à 60 €, mais format un peu court et boulochage au bout d'un hiver." },
      { marque: "COS", prix: 95, qualite: 5, origin: "Groupe H&M • Cachemire standard", statut: "overpriced", detail: "Belles proportions minimalistes mais qualité de fibre équivalente à Uniqlo vendue 35 € plus cher." },
      { marque: "Hircus", prix: 105, qualite: 7, origin: "Mongolie Int. • Grade A", statut: "optimal", detail: "Optimum d'accès au vrai Grade A : bonne densité (140-180 g), toucher propre et tenue nettement au-dessus de la fast-fashion." },
      { marque: "From Future", prix: 115, qualite: 5, origin: "Chine/Mongolie • Sur-lavé", statut: "overpriced", detail: "Coloris pop et toucher mousseux immédiat, mais sur-lavage qui accélère le boulochage sur les frottements du manteau." },
      { marque: "Asket", prix: 120, qualite: 8, origin: "Italie • Cachemire tracé", statut: "optimal", detail: "Traçabilité complète, tissage italien dense et format généreux (200×35 cm) très solide sous 130 €." },
      { marque: "Kujten", prix: 135, qualite: 6, origin: "Mongolie • Format léger", statut: "overpriced", detail: "Très joli nuancier et coupes modernes (bandanas/écharpes), mais grammage léger face à Hircus ou Johnstons." },
      { marque: "Bompard", prix: 155, qualite: 6, origin: "Chine/Mongolie • 2/4 fils", statut: "overpriced", detail: "Maison historique devenue chère pour des écharpes moins denses qu'autrefois ; à considérer surtout en soldes (-30/-40 %)." },
      { marque: "Falconeri", prix: 165, qualite: 6, origin: "Italie/UE (Calzedonia)", statut: "overpriced", detail: "Toucher agréable en boutique mais tissage souvent léger ; rentable uniquement en promotion saisonnière." },
      { marque: "Luca Faloni", prix: 175, qualite: 8, origin: "Italie (Biella) • Fil Cariaggi", statut: "optimal", detail: "Optimum italien D2C : cachemire Cariaggi dense, franges propres et chaleur réelle sans surcoût boutique." },
      { marque: "Brora", prix: 185, qualite: 8, origin: "Écosse (Hawick) • Maille", statut: "standard", detail: "Tricotage écossais authentique et belles côtes épaisses, bonne alternative britannique à Johnstons." },
      { marque: "Johnstons of Elgin", prix: 195, qualite: 9, origin: "Écosse (Elgin, 1797) • Vertical", statut: "optimal", detail: "Benchmark mondial incontesté : manufacture verticale complète, lavage eau douce écossaise, ondulation « ripple » inimitable, dure 20 ans." },
      { marque: "William Lockie", prix: 210, qualite: 9, origin: "Écosse (Hawick) • Todd & Duncan", statut: "optimal", detail: "Référence absolue en écharpe tricotée (côtes anglaises denses) : fil Todd & Duncan, zéro boulochage notable, chaleur BIFL." },
      { marque: "Drumohr", prix: 240, qualite: 8, origin: "Italie • Cachemire peigné", statut: "standard", detail: "Belle maison d'origine écossaise produite en Italie : tissage fin et élégant, légèrement moins compétitive que Johnstons." },
      { marque: "Joshua Ellis", prix: 285, qualite: 10, origin: "Angleterre (Yorkshire, 1767)", statut: "optimal", detail: "Plafond technique des écharpes tissées (Les Indispensables / Styleforum) : brossage aux chardons, lustre profond et poids magistral." },
      { marque: "Begg x Co (Arran)", prix: 320, qualite: 10, origin: "Écosse (Ayr, 1866) • Chardon", statut: "optimal", detail: "Sommet écossais (fournisseur du luxe) : gamme Arran au toucher ondulé incomparable, finition aux chardons naturels, quasiment éternelle." },
      { marque: "Colombo", prix: 450, qualite: 9, origin: "Italie (Borgosesia) • Vertical", statut: "standard", detail: "Grand drapier italien historique de cachemire : finesse de fibre exceptionnelle et brillance soyeuse, tarif luxe mais qualité irréprochable." },
      { marque: "Burberry", prix: 520, qualite: 8, origin: "Écosse (Elgin) • Motif Check", statut: "overpriced", detail: "Excellente écharpe fabriquée en Écosse (historiquement chez Johnstons/Begg), mais facturée x2,5 pour le motif Check et le logo." },
      { marque: "Hermès", prix: 650, qualite: 9, origin: "Écosse / Népal • Tissage luxe", statut: "overpriced", aliases: "Hermes", detail: "Finitions impeccables et nuances superbes (souvent tissées en Écosse), mais tarif maison de luxe hors frontière rationnelle." },
      { marque: "Loro Piana", prix: 790, qualite: 10, origin: "Italie • Grande Unita / Baby", statut: "overpriced", detail: "Douceur absolue et finition « frisson » iconique, mais coefficient luxe x2,5 face à Begg x Co ou Joshua Ellis." }
    ]
  },

  lunettes: {
    label: "Lunettes",
    shortLabel: "Lunettes",
    group: "accessoires",
    maxX: 920,
    items: [
      { marque: "Izipizi", prix: 45, qualite: 3, origin: "Plastique injecté", statut: "standard", detail: "Monture injectée jetable, verres polycarbonate sans antireflet : dépannage uniquement." },
      { marque: "Hawkers", prix: 50, qualite: 2, origin: "Injecté basique", statut: "overpriced", detail: "Marge marketing pure sur des montures plastiques premier prix." },
      { marque: "Polaroid", prix: 70, qualite: 6, origin: "Safilo • Polarisé", statut: "optimal", detail: "Optimum petit budget : vrais verres polarisés fonctionnels à prix imbattable." },
      { marque: "Jimmy Fairly", prix: 135, qualite: 5, origin: "Acétate standard", statut: "overpriced", detail: "Esthétique efficace mais verres solaires organiques basiques sans antireflet interne performant." },
      { marque: "Ray-Ban", prix: 165, qualite: 5, origin: "EssilorLuxottica", statut: "overpriced", detail: "Verre minéral G-15 correct sur classiques, mais montures industrialisées et charnières fragiles." },
      { marque: "Talla", prix: 225, qualite: 8, origin: "Design IT (G. Gualandi)", statut: "optimal", detail: "Optimum indépendant : acétate fleur de coton haute densité / titane, vraies tailles morphologiques, finition opticien." },
      { marque: "Persol", prix: 260, qualite: 7, origin: "EssilorLuxottica • Verre minéral", statut: "overpriced", detail: "Excellents verres minéraux Barberini, mais alignement des charnières Meflecto dégradé sous Luxottica." },
      { marque: "Maui Jim", prix: 280, qualite: 8, origin: "Kering • Optique 10 / Monture 6", statut: "standard", detail: "Nuance forums 2024-26 : optique polarisée au sommet, MAIS montures fines fragiles et baisse QC post-rachat Kering." },
      { marque: "Vuarnet", prix: 290, qualite: 9, origin: "France • Verre minéral", statut: "optimal", detail: "Optimum optique + solidité : véritables verres minéraux teintés dans la masse (Meaux), montures robustes." },
      { marque: "Randolph", prix: 310, qualite: 9, origin: "USA • Norme militaire", statut: "optimal", detail: "Optimum métal BIFL : fabriqué au Massachusetts, soudures haute résistance, verres minéraux SkyTec." },
      { marque: "Moscot", prix: 340, qualite: 6, origin: "Fabriqué en Chine", statut: "overpriced", detail: "Sanction forums : acétate solide et design iconique, mais fabrication 100 % Chine facturée au prix du Made in Japan/Italy." },
      { marque: "Garrett Leight", prix: 380, qualite: 7, origin: "Chine (majorité) / Japon", statut: "overpriced", detail: "Charnières légèrement meilleures que Moscot, mais majorité produite en Chine à tarif créateur (préférer Mr. Leight)." },
      { marque: "Oliver Peoples", prix: 390, qualite: 7, origin: "Luxottica (IT / Japon)", statut: "overpriced", detail: "Reste fabriqué en Italie/Japon (mieux que Moscot), mais tarif gonflé par l'étiquette Luxottica." },
      { marque: "Cutler & Gross", prix: 470, qualite: 9, origin: "Italie (Cadore) • Artisanal", statut: "standard", detail: "Acétate épais vieilli et poli à la main sans logo ostentatoire, charnières 5-7 charnons rivetées." },
      { marque: "Matsuda / Eyevan", prix: 620, qualite: 10, origin: "Japon (Sabae) • Titane", statut: "optimal", detail: "Plafond horloger : jusqu'à 250 étapes à Sabae, titane gravé, tolérances mécaniques parfaites." },
      { marque: "J.M. Mage", prix: 850, qualite: 9, origin: "Japon • Acétate 10 mm", statut: "overpriced", detail: "Acétate Takiron 10 mm sculptural spectaculaire, mais surcoût massif lié à la rareté marketing." }
    ]
  },

  valises: {
    label: "Valises",
    shortLabel: "Valises",
    group: "accessoires",
    maxX: 1750,
    items: [
      { marque: "Générique ABS", prix: 70, qualite: 2, origin: "Coque ABS fragile", statut: "overpriced", detail: "Coque ABS qui fissure au premier choc, roues bruyantes non réparables." },
      { marque: "Am. Tourister", prix: 140, qualite: 5, origin: "Samsonite • Polypropylène", statut: "standard", detail: "Polypropylène honnête pour 2-3 voyages par an, poignées et roues basiques." },
      { marque: "Eastpak", prix: 175, qualite: 7, origin: "Toile souple • 2 roues", statut: "standard", detail: "Toile quasi indéchirable et bonne garantie, mais 2 roues moins maniables en aéroport." },
      { marque: "Muji", prix: 180, qualite: 8, origin: "Japon • Polycarbonate", statut: "optimal", detail: "Optimum budget : polycarbonate souple fiable, bloqueur de roues intégré très utile dans les transports." },
      { marque: "Delsey", prix: 240, qualite: 5, origin: "Polycarbonate • Zip double", statut: "overpriced", detail: "Zip Securitech apprécié, mais roues fragiles et SAV très critiqué sur les forums voyageurs." },
      { marque: "Away", prix: 295, qualite: 6, origin: "DNVB • Polycarbonate", statut: "overpriced", detail: "Beau marketing et rangement propre, mais qualité mécanique inférieure à Samsonite/Travelpro." },
      { marque: "Samsonite Proxis", prix: 380, qualite: 8, origin: "Europe • Roxkin / Curv", statut: "optimal", detail: "Optimum poids plume : coque Curv/Roxkin (1,7-2,1 kg) qui absorbe les chocs sans fissurer." },
      { marque: "Travelpro Platinum", prix: 390, qualite: 8, origin: "Nylon balistique • Équipages", statut: "optimal", detail: "Standard des pilotes (attention : éviter la gamme Maxlite, prendre impérativement Platinum Elite)." },
      { marque: "Victorinox", prix: 420, qualite: 9, origin: "Polycarbonate vierge • Hinomoto", statut: "standard", detail: "Excellentes roues Hinomoto silencieuses et poignée rigide très bien construite." },
      { marque: "Briggs & Riley", prix: 690, qualite: 10, origin: "Nylon 1680D • Garantie absolue", statut: "optimal", detail: "Roi absolu BIFL (20 ans d'usage) : garantie à vie couvrant même les dégâts compagnies (seul bémol : roues moins douces sur moquette que Rimowa)." },
      { marque: "Rimowa Essential", prix: 750, qualite: 8, origin: "LVMH • Makrolon", statut: "standard", detail: "Meilleur roulement Multiwheel du marché ('flotte au sol') et SAV efficace, mais forte prime LVMH." },
      { marque: "Tumi", prix: 820, qualite: 7, origin: "Samsonite • Nylon FXT", statut: "overpriced", detail: "Très robuste mais SAV et garantie nettement dégradés depuis le rachat par Samsonite." },
      { marque: "Rimowa Alu", prix: 1190, qualite: 8, origin: "LVMH • Aluminium (4,3 kg)", statut: "overpriced", detail: "Objet iconique et haute valeur de revente, mais lourd, non extensible et cabosse en soute." },
      { marque: "Globe-Trotter", prix: 1650, qualite: 6, origin: "Angleterre • Fibre vulcanisée", statut: "overpriced", detail: "Patrimoine artisanal magnifique, mais lourd et peu ergonomique pour le voyage aérien intensif." }
    ]
  },

  bougies: {
    label: "Bougies (€/kg)",
    shortLabel: "Bougies",
    group: "accessoires",
    unitSuffix: "€/kg",
    xAxisTitle: "PRIX AU KILO (€/KG)",
    priceKpiLabel: "Prix au kilo",
    maxX: 620,
    items: [
      { marque: "Zara Home XXL (2 kg)", prix: 35, qualite: 5, origin: "2 kg (70 €) • Multi-mèches végétale", statut: "optimal", aliases: "Zarahome", detail: "Imbattable au kilo (35 €/kg) et vrai objet déco, mais complexité olfactive et finesse de cire restant dans les standards Inditex." },
      { marque: "Zara Home (620 g)", prix: 58, qualite: 5, origin: "620 g (36 €) • 3 mèches végétale", statut: "standard", aliases: "Zarahome", detail: "Le meilleur format courant chez Zara Home : 3 mèches qui évitent le tunneling et diffusent nettement mieux que le 200 g pour 35 % de moins au kilo." },
      { marque: "Rituals XL (1 kg)", prix: 75, qualite: 7, origin: "1 kg (75 €) • 3 mèches, 70 % colza, ~70 h", statut: "optimal", detail: "Sweet-spot au kilo chez Rituals : 3 mèches qui parfument vite un grand séjour (Sakura, Precious Amber) pour moins cher au kilo que la Classique 290 g." },
      { marque: "Rituals Classique (290 g)", prix: 86, qualite: 6, origin: "290 g (25 €) • 70 % colza, ~50 h", statut: "standard", detail: "Bon rapport prix/kg sous 90 €/kg : combustion régulière et bonne diffusion à chaud, mais accords spa un peu linéaires/sucrés." },
      { marque: "Zara Home (200 g)", prix: 90, qualite: 4, origin: "200 g (18 €) • 1 mèche, ~35 h", statut: "overpriced", aliases: "Zarahome", detail: "Format d'accès agréable à froid (Dark Amber, Light Cotton), mais combustion rapide, tendance à creuser et projection faible en grand salon." },
      { marque: "Rituals Private (360 g)", prix: 108, qualite: 7, origin: "360 g (39 €) • Colza, ~60 h", statut: "standard", detail: "Meilleur équilibre olfactif Rituals (Black Oudh, Savage Garden, Suede Vanilla) dans un verre cannelé propre, mais plus cher au kilo que la XL 1 kg." },
      { marque: "Baobab Max 24 (2,2 kg)", prix: 120, qualite: 8, origin: "2,2 kg (265 €) • 5 mèches, paraffine, ~400 h", statut: "optimal", detail: "Tarif au kilo très compétitif pour du luxe décoratif (verre soufflé bouche Pologne, jusqu'à 400 h) ; exige des sessions longues (3-4 h) pour ne pas creuser." },
      { marque: "P.F. Candle Large (354 g)", prix: 124, qualite: 8, origin: "354 g / 12.5 oz (44 €) • 100 % soja USA, 65 h", statut: "optimal", aliases: "PF Candle Co", detail: "Optimum cire propre naturelle (coulée main à Los Angeles, 100 % soja sans phtalates) : ~18 % moins cher au kilo que le format 204 g et meilleure diffusion." },
      { marque: "Baobab Max 16 (1 kg)", prix: 145, qualite: 8, origin: "1 kg (145 €) • 4 mèches, paraffine, ~150 h", statut: "standard", detail: "Format emblématique Baobab : pièce décorative forte et diffusion puissante en grand volume, mais cire minérale (paraffine raffinée) moins noble que Trudon." },
      { marque: "P.F. Candle (204 g)", prix: 152, qualite: 7, origin: "204 g / 7.2 oz (31 €) • 100 % soja, 45 h", statut: "standard", aliases: "PF Candle Co", detail: "Cire 100 % soja zéro suie et accords boisés naturels réussis (Teakwood & Tobacco), mais projection douce (bureau/chambre) et prix import UE élevé." },
      { marque: "Baobab Max 10 (500 g)", prix: 190, qualite: 7, origin: "500 g (95 €) • 4 mèches, paraffine, ~60 h", statut: "overpriced", detail: "Joli verre soufflé mais 190 €/kg pour une base paraffine minérale et seulement ~60 h : quasi le prix/kg d'une Trudon Grande 2,8 kg." },
      { marque: "Trudon Grande (2,8 kg)", prix: 200, qualite: 10, origin: "2,8 kg (560 €) • 5 mèches, 100 % végétale, >200 h", statut: "optimal", detail: "Révélation au kilo en haute cirerie (200 €/kg) : cire 100 % végétale sans suie (Normandie), verre soufflé Toscane et parfumerie de Grasse hors concours." },
      { marque: "Diptyque XXL (1,5 kg)", prix: 227, qualite: 9, origin: "1,5 kg (340 €) • 5 mèches, grès émaillé, ~150 h", statut: "standard", aliases: "Dyptique", detail: "Format le plus rationnel chez Diptyque (-34 % au kilo vs 190 g) : pot en grès artisanal réutilisable et diffusion spectaculaire dedans/dehors." },
      { marque: "Diptyque 3 Mèches (600 g)", prix: 317, qualite: 9, origin: "600 g (190 €) • 3 mèches, porcelaine, ~90 h", statut: "standard", aliases: "Dyptique", detail: "Combustion bien plus homogène et projection supérieure à la 190 g, mais tarif au kilo nettement au-dessus de la Diptyque 1,5 kg ou Trudon 2,8 kg." },
      { marque: "Trudon Intermède (800 g)", prix: 331, qualite: 10, origin: "800 g (265 €) • 3 mèches, 100 % végétale, 115 h", statut: "standard", detail: "Diffusion magistrale (Ernesto, Abd el Kader, Gabriel) et combustion 100 % végétale irréprochable ; prix/kg proche de la 270 g." },
      { marque: "Diptyque Classique (190 g)", prix: 342, qualite: 8, origin: "190 g (65 €) • Cire hybride, 1 mèche, ~55 h", statut: "overpriced", aliases: "Dyptique", detail: "Parfumerie parisienne iconique (Figuier, Baies, Feu de Bois), mais 342 €/kg pour une base majoritairement paraffine qui creuse vite sans entretien strict." },
      { marque: "Trudon Classique (270 g)", prix: 352, qualite: 9, origin: "270 g (95 €) • 100 % végétale, verre Toscane, 60 h", statut: "standard", detail: "Plafond olfactif en format classique : cire 100 % végétale ultra-propre et complexité de haute parfumerie, mais prix/kg élevé sur le petit pot." },
      { marque: "Diptyque Mini (70 g)", prix: 571, qualite: 7, origin: "70 g (40 €) • 1 mèche, ~20 h", statut: "overpriced", aliases: "Dyptique", detail: "Pire ratio au kilo (571 €/kg, presque 3× le prix/kg d'une Trudon 2,8 kg) : pertinent uniquement pour tester une senteur ou en voyage." }
    ]
  }
};
