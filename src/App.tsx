import {useState,useEffect,useMemo} from "react"

// ===================== FANAMPIANA =====================
const today=()=>new Date().toISOString().slice(0,10)
const addDays=(d:string,n:number)=>{const x=new Date(d+"T00:00:00");x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)}
const fmt=(n:number)=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g," ")
const PRIX_PAR_VACHE=3000
const SUPPLEMENT_PRO=5000
const MVOLA_NUM="0342528412"
const MVOLA_NOM="Rado Lalaina RAMIADAMANANA - ONILAIT"

// ===================== DIKSIONERA MALAGASY / FRANTSAY =====================
const TR:any={
mg:{
nav_famintinana:"🏠 Famintinana",nav_mpiompy:"👨‍🌾 Mpiompy",nav_omby:"🐄 Omby",nav_ronono:"🥛 Ronono",nav_paiement:"💳 Famandrihana",nav_sante:"🩺 Fahasalamana / Véto",nav_repro:"🐄 Fananahana",nav_alim:"🌾 Sakafo",nav_params:"⚙️ Fikirana",nav_comptes:"👥 Kaonty",
header_eleveur:"👨‍🌾 Mpiompy voafidy (kaonty)",header_payer:"💳 Aloavy",header_par_mois:"Ar / volana",header_ronono:"+ Ronono",header_compte:"👤 Kaontiko",header_logout:"🚪 Hivoaka",header_online:"● Mifandray",
dash_mpiompy:"Mpiompy",dash_omby:"Omby",dash_lait_jour:"Ronono androany (L)",dash_taux_refus:"Taha fandavana",dash_argent:"Vola aloha",dash_abonnement:"Famandrihana",dash_analyse:"📊 Famakafakana ronono herinandro (7 andro)",dash_alertes:"⚠️ Fampitandremana",dash_taches:"📋 Asa androany",dash_rapport:"📝 Tatitra fivoriana ONILAIT",dash_copier:"Adikao ny soratra",dash_whatsapp:"Alefaso amin'ny WhatsApp",dash_aucune_alerte:"Tsy misy fampitandremana.",dash_aucune_tache:"Tsy misy asa atao.",
btn_ajouter_mpiompy:"+ Mpiompy",btn_ajouter_vache:"+ Omby",btn_ajouter_lait:"+ Ronono",btn_ajouter_soin:"+ Fitsaboana / Vaksiny",btn_ajouter_repro:"+ Hetsika fananahana",btn_ajouter_alim:"+ Sakafo",btn_ajouter_acte:"+ Asa",btn_enregistrer:"Raketo",btn_supprimer:"Fafao",btn_modifier:"Ovay",btn_annuler:"Afoy",btn_fait:"✅ Vita",btn_report1:"⏩ Ahemotra +1 andro",btn_report7:"⏩ Ahemotra +7 andro",btn_sync:"Ampitaina",btn_payer:"Aloavy",btn_creer_programme:"Mamorona fandaharana",
titre_mpiompy:"👨‍🌾 Mpiompy",titre_omby:"🐄 Omby",titre_lait:"🥛 Ronono",titre_paiement:"💳 Famandrihana ONILAIT",titre_sante:"🩺 Fahasalamana / Véto",titre_repro:"🐄 Hetsika fananahana",titre_taches:"📋 Asa atao",titre_alim:"🌾 Sakafo",titre_params:"⚙️ Fikirana",titre_comptes:"👥 Fitantanana kaonty",
search_mpiompy:"Karohy kaody ELV-xxx, anarana, tanàna...",search_omby:"Karohy kaody VAC-xxx, anarana, mpiompy...",
login_titre:"ONILAIT - Fitantanana Fiompiana Ombivavy beronono",login_soustitre:"Midira amin'ny kaontinao mba hampiasa ny fampiharana.",login_code:"Kaody mpiompy (ohatra ELV-005) na ADMIN",login_mdp:"Tenimiafina",login_btn:"Midira",login_erreur:"⚠️ Kaody na tenimiafina diso.",login_creer:"Mamorona kaonty vaovao",login_pas_compte:"Tsy manana kaonty ?",login_demo:"Kaonty fitsapana :",login_nom:"Anarana feno",login_tel:"Finday",login_role:"Anjara",login_inscrire:"Mamorona ny kaontiko",login_retour:"Miverina amin'ny fidirana",login_succes:"✅ Kaonty voaforona. Miandry fampahavitrihana ataon'ny admin (fitsapana 15 andro).",login_choisir_prod:"Safidio ny mpiompy (kaody)",
compte_titre:"👥 Fitantanana kaonty (Admin ihany)",compte_nouveau:"+ Kaonty vaovao",compte_code:"Kaody",compte_nom:"Anarana",compte_role:"Anjara",compte_statut:"Sata",compte_essai_fin:"Faran'ny fitsapana",compte_paye_jusqua:"Voaloa hatramin'ny",compte_jours:"andro tavela",compte_demande:"⚠️ Mangataka fampahavitrihana",compte_activer_essai:"▶️ Ampiharo fitsapana 15 andro",compte_valider:"✅ Hamarino fandoavam-bola (+30 andro)",compte_suspendre:"⛔ Ajanona",compte_reactiver:"🔄 Avereno",compte_supprimer:"Fafao",compte_paiements_attente:"💰 Fandoavam-bola miandry fanamarinana",compte_aucun:"Tsy misy kaonty.",compte_mdp:"Tenimiafina",compte_prod:"Mpiompy mifandray",compte_creer_titre:"Kaonty vaovao",compte_admin_only:"Admin ihany no mahazo miditra eto.",
statut_attente:"Miandry",statut_essai:"Fitsapana",statut_actif:"Mavita",statut_suspendu:"Ajanona",statut_admin:"Admin",
bloque_titre:"⛔ Tsy afaka miditra",bloque_essai:"Vita ny fitsapana maimaim-poana 15 andro.",bloque_attente:"Mbola miandry fampahavitrihana ataon'ny admin ny kaontinao.",bloque_suspendu:"Ajanon'ny admin ny kaontinao.",bloque_payer:"Aloavy ny famandrihana, dia hamarinin'ny admin ny fidiranao.",bloque_demande:"📩 Mangataka fampahavitrihana",bloque_demande_ok:"✅ Fangatahana voarakitra. Miandry admin.",bloque_jai_paye:"✅ Nandoa aho - Miandry fanamarinana admin",bloque_logout:"Hivoaka",
pay_titre:"Famandrihana ONILAIT",pay_montant:"Famandrihana :",pay_comment:"Ahoana ny fandoavana :",pay_operateur:"1️⃣ Mpandraharaha Mobile Money",pay_tel:"2️⃣ Laharana finday Mobile Money (izay nandoa)",pay_code:"3️⃣ Kaody / fanondroana ny fandoavam-bola",pay_btn:"✅ Nandoa aho - Miandry fanamarinana admin",pay_note:"Hojerena ny tantara Mobile Money. Raha kaody diso, mety hajanona ny fidirana.",
profil_titre:"Kaontiko",profil_nom:"Anarana feno",profil_tel:"Finday",profil_role:"Anjara",profil_mdp:"Tenimiafina vaovao (tsy voatery)",profil_enregistrer:"Raketo ny kaontiko",
nav_finances:"💰 Fitantanam-bola",titre_finances:"💰 Fitantanam-bola anatiny - tombom-barotra",fin_recettes:"Vola miditra (Recettes)",fin_depenses:"Vola mivoaka (Dépenses)",fin_benefice:"Tombom-barotra / EBE",fin_ajouter:"+ Hetsika ara-bola",fin_type:"Karazana",fin_recette:"Vola miditra",fin_depense:"Vola mivoaka",fin_categorie:"Sokajy",fin_designation:"Anarana / fanazavana",fin_date:"Daty",fin_quantite:"Habe",fin_unite:"Venty",fin_prix_unitaire:"Vidy / venty (Ar)",fin_montant:"Vola totaly (Ar)",fin_aucune:"Tsy misy hetsika ara-bola.",fin_courbe:"📈 Famokarana sy fivarotana ronono - 14 andro (tsipika)",fin_barres:"📊 Vola miditra, vola mivoaka, tombom-barotra - 6 volana (tsorakazo)",fin_courbe_note:"Famokarana = ronono voangona (L) • Fivarotana = ronono namidy (L, avy amin'ny fitantanam-bola anatiny)",fin_production:"Famokarana (L)",fin_vente:"Fivarotana (L)",fin_rentable:"Mahazo tombony",fin_deficit:"Tsy mahazo tombony",pay_seulement_abonnement:"Ny fandoavam-bola ronono amin'ny ONILAIT dia tsy tafiditra eto. Eto dia famandrihana fampiharana ihany.",fin_cat_lait:"Fivarotana ronono",fin_cat_veau:"Fivarotana zanak'omby / velle",fin_cat_fumier:"Fivarotana zezika",fin_cat_autre_recette:"Vola miditra hafa",fin_cat_aliments:"Fividianana sakafo",fin_cat_fourrages:"Fourrages",fin_cat_provendes:"Provendes / Concentrés",fin_cat_veto:"Véto",fin_cat_insemination:"Fampanarahana / Taureau",fin_cat_intrants:"Intrants",fin_cat_autre_depense:"Vola mivoaka hafa"
},
fr:{
nav_famintinana:"🏠 Tableau de bord",nav_mpiompy:"👨‍🌾 Éleveurs",nav_omby:"🐄 Vaches",nav_ronono:"🥛 Lait",nav_paiement:"💳 Abonnement",nav_sante:"🩺 Santé / Véto",nav_repro:"🐄 Reproduction",nav_alim:"🌾 Aliments",nav_params:"⚙️ Paramètres",nav_comptes:"👥 Comptes",
header_eleveur:"👨‍🌾 Éleveur sélectionné (compte)",header_payer:"💳 Payer",header_par_mois:"Ar / mois",header_ronono:"+ Lait",header_compte:"👤 Mon compte",header_logout:"🚪 Déconnexion",header_online:"● En ligne",
dash_mpiompy:"Éleveurs",dash_omby:"Vaches",dash_lait_jour:"Lait aujourd'hui (L)",dash_taux_refus:"Taux de refus",dash_argent:"Montant à payer",dash_abonnement:"Abonnement",dash_analyse:"📊 Analyse lait 7 jours",dash_alertes:"⚠️ Alertes",dash_taches:"📋 Tâches aujourd'hui",dash_rapport:"📝 Compte-rendu réunion ONILAIT",dash_copier:"Copier le texte",dash_whatsapp:"Envoyer sur WhatsApp",dash_aucune_alerte:"Aucune alerte.",dash_aucune_tache:"Aucune tâche.",
btn_ajouter_mpiompy:"+ Éleveur",btn_ajouter_vache:"+ Vache",btn_ajouter_lait:"+ Lait",btn_ajouter_soin:"+ Soin / Vaccin",btn_ajouter_repro:"+ Événement repro",btn_ajouter_alim:"+ Aliment",btn_ajouter_acte:"+ Tâche",btn_enregistrer:"Enregistrer",btn_supprimer:"Supprimer",btn_modifier:"Modifier",btn_annuler:"Annuler",btn_fait:"✅ Fait",btn_report1:"⏩ Reporter +1 jour",btn_report7:"⏩ Reporter +7 jours",btn_sync:"Synchroniser",btn_payer:"Payer",btn_creer_programme:"Créer le programme",
titre_mpiompy:"👨‍🌾 Éleveurs",titre_omby:"🐄 Vaches",titre_lait:"🥛 Lait",titre_paiement:"💳 Abonnement ONILAIT",titre_sante:"🩺 Santé / Véto",titre_repro:"🐄 Événements reproduction",titre_taches:"📋 Tâches à faire",titre_alim:"🌾 Aliments",titre_params:"⚙️ Paramètres",titre_comptes:"👥 Gestion des comptes",
search_mpiompy:"Rechercher code ELV-xxx, nom, village...",search_omby:"Rechercher code VAC-xxx, nom, éleveur...",
login_titre:"ONILAIT - Gestion de l'Élevage laitier",login_soustitre:"Connectez-vous à votre compte pour utiliser l'application.",login_code:"Code éleveur (ex. ELV-005) ou ADMIN",login_mdp:"Mot de passe",login_btn:"Se connecter",login_erreur:"⚠️ Code ou mot de passe incorrect.",login_creer:"Créer un nouveau compte",login_pas_compte:"Pas encore de compte ?",login_demo:"Comptes démo :",login_nom:"Nom complet",login_tel:"Téléphone",login_role:"Rôle",login_inscrire:"Créer mon compte",login_retour:"Retour à la connexion",login_succes:"✅ Compte créé. En attente d'activation par l'admin (essai 15 jours).",login_choisir_prod:"Choisir l'éleveur (code)",
compte_titre:"👥 Gestion des comptes (Admin uniquement)",compte_nouveau:"+ Nouveau compte",compte_code:"Code",compte_nom:"Nom",compte_role:"Rôle",compte_statut:"Statut",compte_essai_fin:"Fin d'essai",compte_paye_jusqua:"Payé jusqu'au",compte_jours:"jours restants",compte_demande:"⚠️ Demande d'activation",compte_activer_essai:"▶️ Activer essai 15 jours",compte_valider:"✅ Valider paiement (+30 jours)",compte_suspendre:"⛔ Suspendre",compte_reactiver:"🔄 Réactiver",compte_supprimer:"Supprimer",compte_paiements_attente:"💰 Paiements en attente de validation",compte_aucun:"Aucun compte.",compte_mdp:"Mot de passe",compte_prod:"Éleveur lié",compte_creer_titre:"Nouveau compte",compte_admin_only:"Admin uniquement.",
statut_attente:"En attente",statut_essai:"Essai",statut_actif:"Actif",statut_suspendu:"Suspendu",statut_admin:"Admin",
bloque_titre:"⛔ Accès refusé",bloque_essai:"Votre essai gratuit de 15 jours est terminé.",bloque_attente:"Votre compte est en attente d'activation par l'admin.",bloque_suspendu:"Votre compte a été suspendu par l'admin.",bloque_payer:"Payez l'abonnement, l'admin validera ensuite votre accès.",bloque_demande:"📩 Demander l'activation",bloque_demande_ok:"✅ Demande enregistrée. En attente de l'admin.",bloque_jai_paye:"✅ J'ai payé - En attente de validation admin",bloque_logout:"Déconnexion",
pay_titre:"Abonnement ONILAIT",pay_montant:"Abonnement :",pay_comment:"Comment payer :",pay_operateur:"1️⃣ Opérateur Mobile Money",pay_tel:"2️⃣ Numéro Mobile Money (celui qui a payé)",pay_code:"3️⃣ Code / référence du paiement",pay_btn:"✅ J'ai payé - En attente de validation admin",pay_note:"L'historique Mobile Money sera vérifié. Un code incorrect peut entraîner la suspension de l'accès.",
profil_titre:"Mon compte",profil_nom:"Nom complet",profil_tel:"Téléphone",profil_role:"Rôle",profil_mdp:"Nouveau mot de passe (optionnel)",profil_enregistrer:"Enregistrer mon compte",
nav_finances:"💰 Finances",titre_finances:"💰 Finance interne - rentabilité",fin_recettes:"Recettes",fin_depenses:"Dépenses",fin_benefice:"Bénéfice / EBE",fin_ajouter:"+ Opération financière",fin_type:"Type",fin_recette:"Recette",fin_depense:"Dépense",fin_categorie:"Catégorie",fin_designation:"Désignation",fin_date:"Date",fin_quantite:"Quantité",fin_unite:"Unité",fin_prix_unitaire:"Prix unitaire (Ar)",fin_montant:"Montant total (Ar)",fin_aucune:"Aucune opération financière.",fin_courbe:"📈 Production et vente de lait - 14 jours (courbe)",fin_barres:"📊 Recettes, dépenses, bénéfice - 6 mois (barres)",fin_courbe_note:"Production = lait collecté (L) • Vente = lait vendu (L, depuis la finance interne)",fin_production:"Production (L)",fin_vente:"Vente (L)",fin_rentable:"Rentable",fin_deficit:"Déficit",pay_seulement_abonnement:"Le paiement du lait à ONILAIT n'est pas géré ici. Ici, uniquement l'abonnement à l'application.",fin_cat_lait:"Vente de lait",fin_cat_veau:"Vente de veau / velle",fin_cat_fumier:"Vente de fumier",fin_cat_autre_recette:"Autre recette",fin_cat_aliments:"Achat d'aliments",fin_cat_fourrages:"Fourrages",fin_cat_provendes:"Provendes / Concentrés",fin_cat_veto:"Véto",fin_cat_insemination:"Insémination / Taureau",fin_cat_intrants:"Intrants",fin_cat_autre_depense:"Autre dépense"
}
}

// ===================== ANGONA VOALOHANY =====================
const SEED:any={
producteurs:[
{id:"p1",code:"ELV-001",nom:"Rakoto Jean",village:"Antranoroa",tel:"034 00 000 00",coop:"ONILAIT",nbVaches:3,distance:2,adhesion:"2023-01-15",lat:-18.9137,lng:47.5364},
{id:"p2",code:"ELV-002",nom:"Rasoa Marie",village:"Antsimondrano",tel:"033 00 000 00",coop:"ONILAIT",nbVaches:2,distance:4,adhesion:"2024-03-10",lat:-18.95,lng:47.50},
{id:"p3",code:"ELV-003",nom:"Andry Hery",village:"Maevatanana",tel:"032 00 000 00",coop:"Partenaire",nbVaches:5,distance:6,adhesion:"2022-06-01",lat:-16.95,lng:46.83},
{id:"p5",code:"ELV-005",nom:"MAVO",village:"Ambositra",tel:"034 00 000 00",coop:"ONILAIT",nbVaches:2,distance:5,adhesion:"2026-11-20",lat:-20.53,lng:47.24}],
vaches:[
{id:"v1",code:"VAC-001",producteurId:"p1",nom:"Mamy",race:"Holstein",naissance:"2020-03-10",statut:"Mamokatra",prod:12,dernierVeto:addDays(today(),-45),photo:"",remarque:"Fiable",genealogie:"",sortieDate:"",sortieRaison:"",nec:3,poids:520,parite:3,joursPostpartum:90,fourrageJour:25,concentreJour:6,typeConcentre:"Concentré vache laitière",proteine:16,rapportFourrageConcentre:"60/40",dernieresChaleurs:addDays(today(),-30),intensiteChaleurs:"Forte",derniereIA:addDays(today(),-5),taureau:"Holstein",diagGestation:"",diagResultat:"Miandry",dernierVelage:addDays(today(),-90),difficulteVelage:"Normale",sexeVeau:"F",poidsVeau:30,tarissementPrevu:"",ccs:120000,derniereMaladie:"",traitement:"",tempsAttente:0,picLactation:18,lait305:4500,tauxGras:3.8,tauxProteine:3.2},
{id:"v2",code:"VAC-002",producteurId:"p2",nom:"Faly",race:"Métisse",naissance:"2021-06-15",statut:"Mamokatra",prod:8,dernierVeto:addDays(today(),-60),photo:"",remarque:"",genealogie:"",sortieDate:"",sortieRaison:"",nec:2.75,poids:420,parite:2,joursPostpartum:45,fourrageJour:20,concentreJour:4,typeConcentre:"Concentré local",proteine:14,rapportFourrageConcentre:"65/35",dernieresChaleurs:addDays(today(),-2),intensiteChaleurs:"Moyenne",derniereIA:"",taureau:"",diagGestation:"",diagResultat:"Miandry",dernierVelage:addDays(today(),-45),difficulteVelage:"Normale",sexeVeau:"M",poidsVeau:28,tarissementPrevu:"",ccs:140000,derniereMaladie:"Mammite légère",traitement:"Antibiotique + repos",tempsAttente:3,picLactation:12,lait305:2800,tauxGras:4.1,tauxProteine:3.4},
{id:"v3",code:"VAC-003",producteurId:"p3",nom:"Tiana",race:"Holstein",naissance:"2019-11-02",statut:"Marary",prod:6,dernierVeto:addDays(today(),-11),photo:"",remarque:"À visiter",genealogie:"",sortieDate:"",sortieRaison:"",nec:2.5,poids:480,parite:4,joursPostpartum:120,fourrageJour:18,concentreJour:5,typeConcentre:"Concentré vache laitière",proteine:15,rapportFourrageConcentre:"60/40",dernieresChaleurs:addDays(today(),-20),intensiteChaleurs:"Faible",derniereIA:addDays(today(),-25),taureau:"Holstein",diagGestation:"",diagResultat:"Miandry",dernierVelage:addDays(today(),-120),difficulteVelage:"Normale",sexeVeau:"F",poidsVeau:30,tarissementPrevu:"",ccs:90000,derniereMaladie:"Boiterie",traitement:"Parage + anti-inflammatoire",tempsAttente:0,picLactation:16,lait305:4200,tauxGras:3.6,tauxProteine:3.1},
{id:"v4",code:"VAC-004",producteurId:"p3",nom:"Soa",race:"Pie Noire",naissance:"2020-06-20",statut:"Mamokatra",prod:9,dernierVeto:addDays(today(),-16),photo:"",remarque:"",genealogie:"",sortieDate:"",sortieRaison:"",nec:3,poids:500,parite:3,joursPostpartum:75,fourrageJour:22,concentreJour:5,typeConcentre:"Concentré vache laitière",proteine:16,rapportFourrageConcentre:"60/40",dernieresChaleurs:addDays(today(),-8),intensiteChaleurs:"Forte",derniereIA:"",taureau:"",diagGestation:"",diagResultat:"Miandry",dernierVelage:addDays(today(),-75),difficulteVelage:"Normale",sexeVeau:"M",poidsVeau:31,tarissementPrevu:"",ccs:130000,derniereMaladie:"",traitement:"",tempsAttente:0,picLactation:15,lait305:4000,tauxGras:3.7,tauxProteine:3.3},
{id:"v5",code:"VAC-005",producteurId:"p5",nom:"OMBY",race:"Holstein",naissance:"2021-02-10",statut:"Mamokatra",prod:10,dernierVeto:addDays(today(),-6),photo:"",remarque:"MAVO - vache 1",genealogie:"",sortieDate:"",sortieRaison:"",nec:3,poids:500,parite:2,joursPostpartum:60,fourrageJour:25,concentreJour:6,typeConcentre:"Concentré vache laitière",proteine:16,rapportFourrageConcentre:"60/40",dernieresChaleurs:addDays(today(),-16),intensiteChaleurs:"Moyenne",derniereIA:"",taureau:"",diagGestation:"",diagResultat:"Miandry",dernierVelage:addDays(today(),-90),difficulteVelage:"Normale",sexeVeau:"F",poidsVeau:32,tarissementPrevu:"",ccs:120000,derniereMaladie:"",traitement:"",tempsAttente:0,picLactation:16,lait305:4200,tauxGras:3.8,tauxProteine:3.2},
{id:"v6",code:"VAC-006",producteurId:"p5",nom:"MEVA",race:"PRN",naissance:"2022-05-14",statut:"Mamokatra",prod:9,dernierVeto:addDays(today(),-20),photo:"",remarque:"MAVO - vache 2",genealogie:"",sortieDate:"",sortieRaison:"",nec:3,poids:480,parite:1,joursPostpartum:40,fourrageJour:22,concentreJour:5,typeConcentre:"Concentré vache laitière",proteine:16,rapportFourrageConcentre:"60/40",dernieresChaleurs:addDays(today(),-12),intensiteChaleurs:"Moyenne",derniereIA:"",taureau:"",diagGestation:"",diagResultat:"Miandry",dernierVelage:"",difficulteVelage:"Normale",sexeVeau:"",poidsVeau:0,tarissementPrevu:"",ccs:110000,derniereMaladie:"",traitement:"",tempsAttente:0,picLactation:15,lait305:3800,tauxGras:3.7,tauxProteine:3.1}],
collectes:[
{id:"c1",date:today(),producteurId:"p1",matin:12,soir:10,heure:"07:15",qualite:"Tsara",accepte:"Eny",raison:"",prix:1200,commentaire:"",pending:false},
{id:"c2",date:today(),producteurId:"p2",matin:8,soir:7,heure:"08:05",qualite:"Tsara",accepte:"Eny",raison:"",prix:1200,commentaire:"Tardive",pending:false},
{id:"c3",date:today(),producteurId:"p3",matin:10,soir:9,heure:"07:40",qualite:"Tsara",accepte:"Eny",raison:"",prix:1200,commentaire:"",pending:false},
{id:"c4",date:today(),producteurId:"p5",matin:11,soir:9,heure:"07:20",qualite:"Tsara",accepte:"Eny",raison:"",prix:1200,commentaire:"",pending:false},
{id:"c5",date:addDays(today(),-1),producteurId:"p1",matin:12,soir:10,heure:"07:15",qualite:"Tsara",accepte:"Eny",raison:"",prix:1200,commentaire:"",pending:false},
{id:"c6",date:addDays(today(),-1),producteurId:"p5",matin:10,soir:8,heure:"07:25",qualite:"Tsara",accepte:"Eny",raison:"",prix:1200,commentaire:"",pending:true}],
soins:[
{id:"s1",vacheId:"v1",date:addDays(today(),-30),type:"Biccharcoli",produit:"Biccharcoli",veto:"Dr Ravo",rappel:addDays(today(),335),cout:15000,statut:"Vita",remarque:"Fatra isan-taona"},
{id:"s2",vacheId:"v5",date:addDays(today(),-10),type:"Biccharcoli",produit:"Biccharcoli",veto:"Dr Ravo",rappel:addDays(today(),20),cout:15000,statut:"Atao",remarque:"Fatra isan-taona MAVO"}],
repros:[
{id:"r1",vacheId:"v1",date:addDays(today(),-5),type:"IA",detail:"IA - Semence Holstein",veto:"",velagePrevu:addDays(today(),275),velageReel:"",veauNom:"",veauSexe:"",statut:"Bevohoka"},
{id:"r2",vacheId:"v2",date:addDays(today(),-2),type:"Hafanana",detail:"Hafanana hita",veto:"",velagePrevu:"",velageReel:"",veauNom:"",veauSexe:"",statut:"Hafanana"}],
actes:[
{id:"a1",vacheId:"v1",date:addDays(today(),-2),type:"IA",libelle:"IA vita - Semence Holstein",categorie:"Fananahana",note:"",statut:"Vita",dateFait:addDays(today(),-2),datePrevue:addDays(today(),-2),fenetreFin:addDays(today(),-2)},
{id:"a2",vacheId:"v5",date:addDays(today(),5),type:"Biccharcoli",libelle:"Vaksiny Biccharcoli - fatra isan-taona",categorie:"Vaksiny",note:"Madagascar : vaksiny tokana. Indray mandeha isan-taona.",statut:"Atao",dateFait:"",datePrevue:addDays(today(),5),fenetreFin:addDays(today(),5)},
{id:"a3",vacheId:"v3",date:addDays(today(),2),type:"Tarissement",libelle:"Tarissement - ajanona fampinonoana 60 andro mialoha fiterahana",categorie:"Tarissement / Fiterahana",note:"Jereo Biccharcoli isan-taona.",statut:"Atao",dateFait:"",datePrevue:addDays(today(),2),fenetreFin:addDays(today(),2)},
{id:"a4",vacheId:"v2",date:addDays(today(),1),type:"Hafanana",libelle:"Fanaraha-maso hafanana",categorie:"Fananahana",note:"",statut:"Atao",dateFait:"",datePrevue:addDays(today(),1),fenetreFin:addDays(today(),1)}],
aliments:[
{id:"al1",nom:"Concentré vache laitière",type:"Concentré",stock:120,minimum:50,prix:2500},
{id:"al2",nom:"Fourrage",type:"Fourrage",stock:800,minimum:200,prix:300},
{id:"al3",nom:"Minéraux",type:"Minéral",stock:20,minimum:10,prix:8000}],
prixLitre:1200,
paiements:[],
finances:[
{id:"f1",eleveurId:"p5",date:today(),type:"Recette",categorie:"lait",designation:"Vente lait - 20 L",quantite:20,unite:"L",prixUnitaire:1500,montant:30000},
{id:"f2",eleveurId:"p5",date:today(),type:"Depense",categorie:"provendes",designation:"Concentré vache laitière - 25 kg",quantite:25,unite:"kg",prixUnitaire:2500,montant:62500},
{id:"f3",eleveurId:"p5",date:addDays(today(),-1),type:"Recette",categorie:"lait",designation:"Vente lait - 18 L",quantite:18,unite:"L",prixUnitaire:1500,montant:27000},
{id:"f4",eleveurId:"p1",date:today(),type:"Recette",categorie:"veau",designation:"Vente veau",quantite:1,unite:"tête",prixUnitaire:350000,montant:350000},
{id:"f5",eleveurId:"p1",date:addDays(today(),-2),type:"Depense",categorie:"veto",designation:"Visite véto + Biccharcoli",quantite:1,unite:"unité",prixUnitaire:45000,montant:45000},
{id:"f6",eleveurId:"p2",date:today(),type:"Recette",categorie:"fumier",designation:"Fumier - 10 sacs",quantite:10,unite:"sac",prixUnitaire:5000,montant:50000}]
}
const SEED_COMPTES:any=[
{id:"acc-admin",code:"ADMIN",nom:"Ekipa ONILAIT",tel:"0342528412",motDePasse:"admin123",role:"Admin",producteurId:"TOUS",statut:"Mavita",essaiFin:"",payeJusqua:"2099-12-31",demande:false,dateCreation:today()},
{id:"acc-mavo",code:"ELV-005",nom:"MAVO",tel:"034 00 000 00",motDePasse:"mavo123",role:"Mpiompy",producteurId:"p5",statut:"Fitsapana",essaiFin:addDays(today(),15),payeJusqua:"",demande:false,dateCreation:today()},
{id:"acc-rakoto",code:"ELV-001",nom:"Rakoto Jean",tel:"034 00 000 00",motDePasse:"rakoto123",role:"Mpiompy",producteurId:"p1",statut:"Mavita",essaiFin:"",payeJusqua:addDays(today(),20),demande:false,dateCreation:today()},
{id:"acc-rasoa",code:"ELV-002",nom:"Rasoa Marie",tel:"033 00 000 00",motDePasse:"rasoa123",role:"Mpiompy",producteurId:"p2",statut:"Andrasana",essaiFin:"",payeJusqua:"",demande:true,dateCreation:today()},
{id:"acc-andry",code:"ELV-003",nom:"Andry Hery",tel:"032 00 000 00",motDePasse:"andry123",role:"Mpiompy",producteurId:"p3",statut:"Tapaka",essaiFin:"",payeJusqua:"",demande:false,dateCreation:today()}]

// ===================== FANADIOVANA ANGONA TALOHA =====================
const MAP_STATUT_VACHE:any={"En production":"Mamokatra","Gestante":"Bevohoka","Tarissement":"Tarissement","Malade":"Marary","Réformée":"Niala","Morte":"Maty","En chaleur":"Hafanana","À faire":"Atao","Fait":"Vita","En attente":"Miandry"}
const MAP_TYPE_ACTE:any={"Saillie / Insémination":"IA","Chaleurs":"Hafanana","Vêlage":"Fiterahana","Diagnostic de gestation":"DG","Tarissement":"Tarissement","Vaccination":"Vaksiny","Vaccin":"Biccharcoli","Vermifuge":"Déparasitage"}
const ACTES_NOFANA=["Préparation vêlage","Surveillance vêlage","Parage","Déparasitage","Contrôle croissance","Pré-IA","Vermifuge"]
function migrate(raw:any){
  const base=JSON.parse(JSON.stringify(SEED))
  if(!raw||typeof raw!=="object") return base
  const out:any={...base}
  const arr=(k:string)=>Array.isArray(raw[k])?raw[k]:base[k]
  out.producteurs=arr("producteurs")
  out.vaches=arr("vaches").map((v:any)=>({...v,statut:MAP_STATUT_VACHE[v.statut]||v.statut||"Mamokatra"}))
  out.collectes=arr("collectes").map((c:any)=>({...c,accepte:c.accepte==="Oui"?"Eny":c.accepte==="Non"?"Tsia":c.accepte||"Eny"}))
  out.soins=arr("soins").filter((s:any)=>{
    if(s.statut==="À venir"&&/antibiotique/i.test(s.produit||"")) return false
    if(["Vermifuge","Déparasitage"].includes(s.type)) return false
    return true
  }).map((s:any)=>({...s,statut:MAP_STATUT_VACHE[s.statut]||s.statut||"Atao",type:s.type==="Vaccin"?"Biccharcoli":s.type}))
  out.repros=arr("repros").map((r:any)=>({...r,type:MAP_TYPE_ACTE[r.type]||r.type,statut:MAP_STATUT_VACHE[r.statut]||r.statut||"Hafanana"}))
  out.actes=arr("actes").filter((a:any)=>{
    if(ACTES_NOFANA.includes(a.type)) return false
    if(a.categorie==="Déparasitage"||a.categorie==="Zootechnique") return false
    if(a.categorie==="Vaccination"&&!String(a.type||"").includes("Biccharcoli")) return false
    return true
  }).map((a:any)=>({...a,type:MAP_TYPE_ACTE[a.type]||a.type,statut:MAP_STATUT_VACHE[a.statut]||a.statut||"Atao",categorie:a.categorie==="Vaccination"?"Vaksiny":a.categorie==="Tarissement / Vêlage"?"Tarissement / Fiterahana":a.categorie||"Fananahana"}))
  out.aliments=arr("aliments")
  out.paiements=arr("paiements").filter((x:any)=>x.compteId)
  out.finances=arr("finances")
  out.prixLitre=typeof raw.prixLitre==="number"?raw.prixLitre:base.prixLitre
  return out
}
function loadDb(){
  try{const r=localStorage.getItem("onilait_db_v2");if(r) return migrate(JSON.parse(r))}catch{}
  return JSON.parse(JSON.stringify(SEED))
}
function loadComptes(){
  try{const r=localStorage.getItem("onilait_comptes_v1");if(r) return JSON.parse(r)}catch{}
  return JSON.parse(JSON.stringify(SEED_COMPTES))
}
function loadSession(){
  try{const r=localStorage.getItem("onilait_session_v1");if(r) return JSON.parse(r)}catch{}
  return null
}

// ===================== SINGA KELY =====================
const Card=({label,val,sub}:any)=>(<div className="bg-white rounded-xl shadow p-4"><p className="text-sm text-gray-500">{label}</p><p className="text-2xl font-bold text-[#1B4332]">{val}</p>{sub&&<p className="text-xs text-gray-500">{sub}</p>}</div>)
const Btn=({children,onClick,color}:any)=>(<button onClick={onClick} className={`${color||"bg-[#1B4332] text-white"} px-4 py-2 rounded-full font-bold text-sm`}>{children}</button>)
const LineChart=({series,labels}:any)=>{
  const W=640,H=220,padL=45,padB=28,padT=12,padR=10
  const maxV=Math.max(1,...series.flatMap((s:any)=>s.data))
  const x=(i:number)=>padL+i*(W-padL-padR)/Math.max(1,labels.length-1)
  const y=(v:number)=>padT+(H-padT-padB)*(1-v/maxV)
  return (<div><svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto"><g>{[0,0.25,0.5,0.75,1].map((f:number)=>(<g key={f}><line x1={padL} x2={W-padR} y1={y(maxV*f)} y2={y(maxV*f)} stroke="#eee"/><text x={padL-5} y={y(maxV*f)+4} fontSize="10" textAnchor="end">{Math.round(maxV*f)}</text></g>))}</g>{labels.map((l:string,i:number)=>(<text key={l} x={x(i)} y={H-8} fontSize="10" textAnchor="middle">{l.slice(5)}</text>))}{series.map((s:any)=>(<g key={s.label}><polyline points={s.data.map((v:number,i:number)=>`${x(i)},${y(v)}`).join(" ")} fill="none" stroke={s.color} strokeWidth="2.5"/>{s.data.map((v:number,i:number)=>(<circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill={s.color}><title>{labels[i]} : {v}</title></circle>))}</g>))}</svg><div className="flex gap-4 mt-1 flex-wrap">{series.map((s:any)=>(<span key={s.label} className="text-xs"><span style={{color:s.color}}>●</span> {s.label}</span>))}</div></div>)
}
const BarChart=({groups}:any)=>{
  const W=640,H=230,padL=45,padB=28,padT=12,padR=10
  const maxV=Math.max(1,...groups.flatMap((g:any)=>[g.recettes,g.depenses,Math.max(0,g.benefice)]))
  const bw=(W-padL-padR)/Math.max(1,groups.length)
  const y=(v:number)=>padT+(H-padT-padB)*(1-v/maxV)
  const cols=[["recettes","#1B4332"],["depenses","#D90429"],["benefice","#E9C46A"]]
  return (<div><svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto"><g>{[0,0.25,0.5,0.75,1].map((f:number)=>(<g key={f}><line x1={padL} x2={W-padR} y1={y(maxV*f)} y2={y(maxV*f)} stroke="#eee"/><text x={padL-5} y={y(maxV*f)+4} fontSize="10" textAnchor="end">{fmt(maxV*f)}</text></g>))}</g>{groups.map((g:any,gi:number)=>cols.map(([k,c]:any,i:number)=>{const v=k==="benefice"?Math.max(0,g[k]):g[k];const bh=H-padB-y(v);return (<g key={k}><rect x={padL+gi*bw+i*(bw/3)+3} y={y(v)} width={bw/3-6} height={Math.max(0,bh)} fill={c}><title>{g.label} - {k} : {fmt(v)} Ar</title></rect></g>)}) )}{groups.map((g:any,gi:number)=>(<text key={g.label} x={padL+gi*bw+bw/2} y={H-8} fontSize="10" textAnchor="middle">{g.label}</text>))}</svg><div className="flex gap-4 mt-1 flex-wrap"><span className="text-xs"><span style={{color:"#1B4332"}}>●</span> Recettes</span><span className="text-xs"><span style={{color:"#D90429"}}>●</span> Dépenses</span><span className="text-xs"><span style={{color:"#E9C46A"}}>●</span> Bénéfice / EBE</span></div></div>)
}

const Input=({label,value,onChange,type,live}:any)=>{const [local,setLocal]=useState(value??"");useEffect(()=>{setLocal(value??"")},[value]);const commit=(v:any)=>{if(String(v)!==String(value??""))onChange&&onChange(v)};return (<label className="block mb-2"><span className="text-sm font-bold">{label}</span><input type={type||"text"} value={local} onChange={(e:any)=>{const v=e.target.value;setLocal(v);if(live)commit(v)}} onBlur={()=>commit(local)} className="w-full border rounded-lg px-3 py-2 mt-1"/></label>)}
const SelectStable=({label,value,onChange,options}:any)=>(<label className="block mb-2"><span className="text-sm font-bold">{label}</span><select value={value} onChange={(e:any)=>onChange(e.target.value)} className="w-full bg-white text-gray-900 border-2 border-gray-300 rounded-lg px-3 py-2 mt-1 font-bold">{options.map((o:any)=>(<option key={o.value} value={o.value} className="bg-white text-gray-900">{o.label}</option>))}</select></label>)
const Modal=({title,children,onClose}:any)=>(<div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50" onClick={()=>onClose()}><div className="bg-white w-full md:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl md:rounded-2xl p-4" onClick={(e:any)=>e.stopPropagation()}><h3 className="font-bold text-lg mb-3">{title}</h3>{children}</div></div>)
const Ligne=(props:any)=>(<div className="bg-white rounded-xl shadow p-3 mb-2 flex justify-between gap-2"><div>{props.children}</div>{props.actions}</div>)
const LangSwitch=({lang,setLang}:any)=>(<div className="flex bg-white/20 rounded-full p-0.5"><button onClick={()=>setLang("mg")} className={`px-3 py-1 rounded-full text-sm font-bold ${lang==="mg"?"bg-white text-[#1B4332]":"text-white"}`}>MG</button><button onClick={()=>setLang("fr")} className={`px-3 py-1 rounded-full text-sm font-bold ${lang==="fr"?"bg-white text-[#1B4332]":"text-white"}`}>FR</button></div>)

const ALIMENTS_REF=[
{nom:"Chloris gayana",cat:"fourrage",ms:22,ufl:0.70,pdi:70,ca:4,p:2.5},
{nom:"Brachiaria",cat:"fourrage",ms:22,ufl:0.72,pdi:75,ca:4,p:2.8},
{nom:"Avoine fourragère",cat:"fourrage",ms:20,ufl:0.80,pdi:90,ca:5,p:3.5},
{nom:"Paille de riz",cat:"fourrage",ms:90,ufl:0.55,pdi:25,ca:3,p:1},
{nom:"Raygrass",cat:"fourrage",ms:18,ufl:0.85,pdi:110,ca:5,p:3.5},
{nom:"Fourrage sauvage",cat:"fourrage",ms:25,ufl:0.60,pdi:50,ca:4,p:2},
{nom:"Juncao",cat:"fourrage",ms:18,ufl:0.80,pdi:105,ca:5,p:3},
{nom:"Stylosanthes",cat:"fourrage",ms:22,ufl:0.75,pdi:140,ca:12,p:2.5},
{nom:"Kisozi",cat:"fourrage",ms:20,ufl:0.78,pdi:95,ca:5,p:3},
{nom:"Relaza",cat:"fourrage",ms:22,ufl:0.65,pdi:60,ca:4,p:2.5},
{nom:"Maïs fourrager",cat:"fourrage",ms:25,ufl:0.85,pdi:70,ca:4,p:2.5},
{nom:"Ensilage de maïs",cat:"fourrage",ms:30,ufl:0.90,pdi:70,ca:4,p:2.5},
{nom:"Foin sauvage",cat:"fourrage",ms:88,ufl:0.55,pdi:40,ca:5,p:2},
{nom:"Foin de raygrass",cat:"fourrage",ms:88,ufl:0.75,pdi:85,ca:6,p:3},
{nom:"Foin d'avoine",cat:"fourrage",ms:88,ufl:0.72,pdi:70,ca:5,p:3},
{nom:"Foin de brachiaria",cat:"fourrage",ms:88,ufl:0.65,pdi:60,ca:4,p:2.5},
{nom:"Foin de chloris",cat:"fourrage",ms:88,ufl:0.62,pdi:55,ca:4,p:2.5},
{nom:"Bora (patate douce à chair orange)",cat:"fourrage",ms:12,ufl:0.85,pdi:110,ca:10,p:2.5},
{nom:"Panicum maximum (Herbe de Guinée)",cat:"fourrage",ms:22,ufl:0.72,pdi:75,ca:4,p:2.5},
{nom:"Desmodium",cat:"fourrage",ms:22,ufl:0.72,pdi:130,ca:11,p:2.5},
{nom:"Maïs grain",cat:"concentre",ms:88,ufl:1.15,pdi:75,ca:0.5,p:3},
{nom:"Tourteau d'arachide",cat:"concentre",ms:90,ufl:1.05,pdi:280,ca:2,p:6},
{nom:"Tourteau de coprah",cat:"concentre",ms:90,ufl:1.0,pdi:170,ca:2,p:5},
{nom:"Manioc sec (cossettes)",cat:"concentre",ms:88,ufl:1.10,pdi:30,ca:1.5,p:1},
{nom:"Tourteau de soja",cat:"concentre",ms:90,ufl:1.05,pdi:380,ca:3,p:6},
{nom:"Son de blé",cat:"concentre",ms:90,ufl:0.95,pdi:115,ca:1.5,p:10},
{nom:"Poudre de coquilles (calcaire)",cat:"concentre",ms:98,ufl:0,pdi:0,ca:350,p:0},
{nom:"CMV / sel minéral",cat:"concentre",ms:98,ufl:0,pdi:0,ca:180,p:90},
{nom:"Os calciné",cat:"concentre",ms:98,ufl:0,pdi:0,ca:350,p:150},
{nom:"Son de maïs",cat:"concentre",ms:88,ufl:1.05,pdi:85,ca:0.5,p:6},
{nom:"Son de riz N°1",cat:"concentre",ms:90,ufl:1.0,pdi:110,ca:1,p:14},
{nom:"Son de riz N°2",cat:"concentre",ms:90,ufl:0.95,pdi:85,ca:1,p:12},
{nom:"Tourteau de coton",cat:"concentre",ms:90,ufl:1.0,pdi:260,ca:2,p:7},
{nom:"Tourteau de palmiste",cat:"concentre",ms:90,ufl:0.95,pdi:130,ca:2,p:5},
{nom:"Drêche de brasserie",cat:"concentre",ms:90,ufl:0.95,pdi:200,ca:3,p:6},
{nom:"Farine de poisson",cat:"concentre",ms:90,ufl:1.05,pdi:500,ca:40,p:25},
{nom:"Son de manioc",cat:"concentre",ms:88,ufl:1.0,pdi:40,ca:1.5,p:1.5},
{nom:"Phosphate bicalcique",cat:"concentre",ms:98,ufl:0,pdi:0,ca:230,p:180},
{nom:"Bloc minéral",cat:"concentre",ms:98,ufl:0,pdi:0,ca:100,p:20},
{nom:"Graines de soja",cat:"concentre",ms:90,ufl:1.15,pdi:300,ca:3,p:6},
]
const PRIX_DEFAUT:any={"Chloris gayana":150,"Brachiaria":150,"Avoine fourragère":250,"Paille de riz":80,"Raygrass":200,"Fourrage sauvage":100,"Juncao":200,"Stylosanthes":250,"Kisozi":180,"Relaza":120,"Maïs fourrager":200,"Ensilage de maïs":250,"Foin sauvage":400,"Foin de raygrass":600,"Foin d'avoine":600,"Foin de brachiaria":500,"Foin de chloris":500,"Bora (patate douce à chair orange)":200,"Panicum maximum (Herbe de Guinée)":150,"Desmodium":250,"Maïs grain":1500,"Tourteau d'arachide":2500,"Tourteau de coprah":2000,"Manioc sec (cossettes)":900,"Tourteau de soja":3500,"Son de blé":1200,"Poudre de coquilles (calcaire)":3000,"CMV / sel minéral":8000,"Os calciné":4000,"Son de maïs":1000,"Son de riz N°1":900,"Son de riz N°2":700,"Tourteau de coton":2200,"Tourteau de palmiste":1800,"Drêche de brasserie":1500,"Farine de poisson":5000,"Son de manioc":800,"Phosphate bicalcique":6000,"Bloc minéral":5000,"Graines de soja":2800}
const blend=(arr:any[])=>{const n=arr.length||1;const s=(k:string)=>arr.reduce((a:any,x:any)=>a+(Number(x[k])||0),0)/n;return {ms:s("ms"),ufl:s("ufl"),pdi:s("pdi"),ca:s("ca"),p:s("p"),prix:s("prix")}}
const solveLP=(c:any[],A:any[][],b:any[],types:string[])=>{
  const n=c.length,m=A.length,EPS=1e-9
  let aCount=0;const isArt:boolean[]=[]
  for(let i=0;i<m;i++){isArt.push(types[i]===">=");if(types[i]===">=")aCount++}
  const N=n+m+aCount
  const T:any[]=[];const basis:number[]=[]
  let aIdx=0
  for(let i=0;i<m;i++){
    const row=new Array(N+1).fill(0)
    for(let j=0;j<n;j++)row[j]=A[i][j]
    row[n+i]=(types[i]==="<=")?1:-1
    if(isArt[i]){row[n+m+aIdx]=1;basis.push(n+m+aIdx);aIdx++}
    else basis.push(n+i)
    row[N]=b[i]
    T.push(row)
  }
  T.push(new Array(N+1).fill(0))
  const pivot=(r:number,col:number)=>{
    const prow=T[r],piv=prow[col]
    for(let j=0;j<=N;j++)prow[j]/=piv
    const objRow=T.length-1
    for(let i=0;i<T.length;i++){if(i===r)continue;const f=T[i][col];if(Math.abs(f)>EPS){for(let j=0;j<N;j++)T[i][j]-=f*prow[j];if(i===objRow)T[i][N]+=f*prow[N];else T[i][N]-=f*prow[N]}}
    basis[r]=col
  }
  const simplex=(skip:any)=>{
    const mm=T.length-1
    for(let iter=0;iter<10000;iter++){
      let col=-1
      for(let j=0;j<N;j++){if(!skip.has(j)&&T[mm][j]>EPS){col=j;break}}
      if(col<0)return true
      let r=-1,best=Infinity
      for(let i=0;i<mm;i++){const a=T[i][col];if(a>EPS){const ratio=T[i][N]/a;if(ratio<best-EPS||(Math.abs(ratio-best)<=EPS&&basis[i]<basis[r])){best=ratio;r=i}}}
      if(r<0)return false
      pivot(r,col)
    }
    return false
  }
  const mm0=T.length-1
  for(let i=0;i<m;i++){if(isArt[i]){for(let j=0;j<n;j++)T[mm0][j]+=A[i][j];T[mm0][n+i]-=1;T[mm0][N]-=b[i]}}
  if(!simplex(new Set()))return null
  if(T[T.length-1][N]<-1e-7)return null
  for(let i=T.length-2;i>=0;i--){
    if(basis[i]>=n+m){
      let col=-1
      for(let j=0;j<n+m;j++){if(Math.abs(T[i][j])>EPS){col=j;break}}
      if(col>=0)pivot(i,col)
      else{T.splice(i,1);basis.splice(i,1)}
    }
  }
  const mm1=T.length-1
  const obj2=new Array(N+1).fill(0)
  for(let j=0;j<n;j++)obj2[j]=-c[j]
  T[mm1]=obj2
  for(let i=0;i<mm1;i++){const bc=basis[i]<n?c[basis[i]]:0;if(bc!==0){for(let j=0;j<=N;j++)T[mm1][j]+=bc*T[i][j]}}
  T[mm1][N]=-T[mm1][N]
  const skip=new Set<number>()
  for(let j=n+m;j<N;j++){skip.add(j);T[mm1][j]=-1e9}
  if(!simplex(skip))return null
  const x=new Array(n).fill(0)
  for(let i=0;i<T.length-1;i++){if(basis[i]<n)x[basis[i]]=Math.max(0,T[i][N])}
  return {x,cost:c.reduce((s:number,v:number,j:number)=>s+v*x[j],0)}
}


const calculerRation=(poids:number,lait:number,stade:string,repas:number,fourrages:any[],concentres:any[],nec:any,lactation:any)=>{
  const NEC=Number(nec)||0;const LAC=Number(lactation)||0
  const ent={ufl:3.2+0.006*poids+(stade==="tarissement"?-0.5:0),pdi:260+0.45*poids,ca:25+0.03*poids,p:18+0.02*poids}
  const laitB={ufl:0.44*lait,pdi:48*lait,ca:3.2*lait,p:1.8*lait}
  let cro={ufl:0,pdi:0,ca:0,p:0}
  if(stade==="genisse"){cro={ufl:0.8,pdi:80,ca:8,p:4}}
  else if(LAC===1){cro={ufl:0.7,pdi:60,ca:5,p:3}}
  else if(LAC===2){cro={ufl:0.35,pdi:30,ca:3,p:2}}
  let necB={ufl:0,pdi:0,ca:0,p:0}
  if(stade==="lactation"&&NEC>0){
    if(NEC<2.5){necB={ufl:0.8,pdi:40,ca:0,p:0}}
    else if(NEC<3){necB={ufl:0.4,pdi:20,ca:0,p:0}}
    else if(NEC>3.5){necB={ufl:-0.3,pdi:0,ca:0,p:0}}
  }
  const uflBesoin=ent.ufl+laitB.ufl+cro.ufl+necB.ufl
  const pdiBesoin=ent.pdi+laitB.pdi+cro.pdi+necB.pdi
  const caBesoin=ent.ca+laitB.ca+cro.ca+necB.ca
  const pBesoin=ent.p+laitB.p+cro.p+necB.p
  const msiMax=poids*0.028
  const feeds=[...(fourrages.length?fourrages:[{nom:"Kisozi",ms:20,ufl:0.78,pdi:95,ca:5,p:3,prix:180}]).map((f:any)=>({...f,cat:"fourrage"})),...(concentres.length?concentres:[{nom:"Son de riz N°1",ms:90,ufl:1.0,pdi:110,ca:1,p:14,prix:900}]).map((f:any)=>({...f,cat:"concentre"}))]
  const besoins={ufl:uflBesoin,pdi:pdiBesoin,ca:caBesoin,p:pBesoin}
  const optimiser=(avecMineraux:boolean,msCap:number)=>{
    const n=feeds.length;if(!n)return null
    const c=feeds.map((f:any)=>(Number(f.prix)||0)/((Number(f.ms)||1)/100))
    const A:any[]=[],b:any[]=[],ty:any[]=[]
    const push=(row:any[],bb:number,t:string)=>{A.push(row);b.push(bb);ty.push(t)}
    push(feeds.map((f:any)=>Number(f.ufl)||0),besoins.ufl,">=")
    push(feeds.map((f:any)=>Number(f.pdi)||0),besoins.pdi,">=")
    if(avecMineraux){
      push(feeds.map((f:any)=>Number(f.ca)||0),besoins.ca,">=")
      push(feeds.map((f:any)=>Number(f.p)||0),besoins.p,">=")
    }
    push(feeds.map(()=>1),msCap,"<=")
    const nbF=feeds.filter((f:any)=>f.cat==="fourrage").length,nbC=feeds.filter((f:any)=>f.cat==="concentre").length
    if(nbF>0&&nbC>0){
      push(feeds.map((f:any)=>f.cat==="fourrage"?0.7:-0.3),0,">=")
      push(feeds.map((f:any)=>f.cat==="fourrage"?0.2:-0.8),0,"<=")
    }
    const defMin=Math.min(0.1,(msCap*0.5)/n)
    feeds.forEach((f:any,i:number)=>{
      const nb=f.cat==="fourrage"?nbF:nbC
      const cap=(nb<=1?0.95:(f.cat==="fourrage"?0.65:0.45))*msCap
      const msF=(Number(f.ms)||1)/100
      const rowCap=new Array(n).fill(0);rowCap[i]=1
      push(rowCap,cap,"<=")
      let mn=(f.qmin!==""&&f.qmin!=null&&!isNaN(Number(f.qmin)))?Number(f.qmin)*msF:defMin
      mn=Math.max(0,Math.min(mn,cap,msCap))
      const rowMin=new Array(n).fill(0);rowMin[i]=1
      push(rowMin,mn,">=")
      if(f.qmax!==""&&f.qmax!=null&&!isNaN(Number(f.qmax))){
        const mx=Math.max(Number(f.qmax)*msF,mn)
        const rowMax=new Array(n).fill(0);rowMax[i]=1
        push(rowMax,mx,"<=")
      }
    })
    const sol=solveLP(c,A,b,ty)
    if(!sol)return null
    return sol.x.map((v:number)=>v<0.02?0:v)
  }
  let xs=optimiser(true,msiMax);if(!xs)xs=optimiser(false,msiMax*1.15)
  if(xs){
    const kgFrais=feeds.map((f:any,i:number)=>xs[i]/((Number(f.ms)||1)/100))
    const compoF:any[]=[],compoC:any[]=[]
    let kgF=0,kgC=0,coutTotal=0,msiUtilisee=0
    const apports={ufl:0,pdi:0,ca:0,p:0}
    feeds.forEach((f:any,i:number)=>{
      const kg=kgFrais[i];if(kg<0.05)return
      const item={nom:f.nom,kg,prix:Number(f.prix)||0}
      if(f.cat==="fourrage"){compoF.push(item);kgF+=kg}else{compoC.push(item);kgC+=kg}
      coutTotal+=kg*(Number(f.prix)||0)
      apports.ufl+=xs[i]*(Number(f.ufl)||0);apports.pdi+=xs[i]*(Number(f.pdi)||0);apports.ca+=xs[i]*(Number(f.ca)||0);apports.p+=xs[i]*(Number(f.p)||0)
      msiUtilisee+=xs[i]
    })
    return {kgF,kgC,coutTotal,besoins,apports,detail:{ent,lait:laitB,cro,nec:necB},msiMax,msiUtilisee,compoF,compoC}
  }
  const fb=blend(fourrages.length?fourrages:[{ms:22,ufl:0.70,pdi:70,ca:4,p:2.5,prix:150}])
  const cb=blend(concentres.length?concentres:[{ms:88,ufl:1.0,pdi:110,ca:1,p:5,prix:900}])
  const kgF_MS=Math.min(uflBesoin*0.65/(fb.ufl||0.7),msiMax*0.7)
  const kgF=kgF_MS/((fb.ms||22)/100)
  const uflF=kgF_MS*(fb.ufl||0.7);const pdiF=kgF_MS*(fb.pdi||70);const caF=kgF_MS*(fb.ca||4);const pF=kgF_MS*(fb.p||2.5)
  const resteUFL=Math.max(0,uflBesoin-uflF)
  const kgC_MS_UFL=resteUFL/(cb.ufl||1.0)
  const kgC_MS_PDI=Math.max(0,(pdiBesoin-pdiF)/(cb.pdi||110))
  const kgC_MS=Math.max(kgC_MS_UFL,kgC_MS_PDI)
  const kgC=kgC_MS/((cb.ms||88)/100)
  const uflC=kgC_MS*(cb.ufl||1.0);const pdiC=kgC_MS*(cb.pdi||110);const caC=kgC_MS*(cb.ca||1);const pC=kgC_MS*(cb.p||5)
  const coutTotal=kgF*(fb.prix||0)+kgC*(cb.prix||0)
  const compoF=(fourrages.length?fourrages:[{nom:"Kisozi",prix:150}]).map((f:any)=>({nom:f.nom,kg:kgF/(fourrages.length||1),prix:f.prix||0}))
  const compoC=(concentres.length?concentres:[{nom:"Son de riz N°1",prix:900}]).map((c:any)=>({nom:c.nom,kg:kgC/(concentres.length||1),prix:c.prix||0}))
  return {kgF,kgC,coutTotal,besoins:{ufl:uflBesoin,pdi:pdiBesoin,ca:caBesoin,p:pBesoin},apports:{ufl:uflF+uflC,pdi:pdiF+pdiC,ca:caF+caC,p:pF+pC},detail:{ent,lait:laitB,cro,nec:necB},msiMax,msiUtilisee:kgF_MS+kgC_MS,compoF,compoC}
}

// ===================== FAMPIHARANA =====================
export default function App(){
const [db,setDb]=useState<any>(()=>loadDb())
const [comptes,setComptes]=useState<any>(()=>loadComptes())
const [session,setSession]=useState<any>(()=>loadSession())
const [lang,setLang]=useState(()=>{try{return localStorage.getItem("onilait_lang")||"mg"}catch{return "mg"}})
const tr=(k:string)=>(TR[lang]&&TR[lang][k])||TR.mg[k]||k
const [page,setPage]=useState("famintinana")
const [eleveurActif,setEleveurActif]=useState("TOUS")
const [showForm,setShowForm]=useState<any>(null)
const [saveMsg,setSaveMsg]=useState("")
const [copied,setCopied]=useState("")
const [search,setSearch]=useState("")
const [prodForm,setProdForm]=useState<any>({})
const [vacheForm,setVacheForm]=useState<any>({})
const [collecteForm,setCollecteForm]=useState<any>({date:today(),producteurId:"p1",matin:0,soir:0,heure:"07:00",qualite:"Tsara",accepte:"Eny",raison:"",commentaire:""})
const [soinForm,setSoinForm]=useState<any>({})
const [reproForm,setReproForm]=useState<any>({})
const [alimForm,setAlimForm]=useState<any>({})
const [acteForm,setActeForm]=useState<any>({})
const [payForm,setPayForm]=useState<any>({operateur:"MVola",tel:"",code:"",montant:0})
const [finForm,setFinForm]=useState<any>({})
const [finFiltre,setFinFiltre]=useState("Toutes")
const [profilForm,setProfilForm]=useState<any>({})
const [progForm,setProgForm]=useState<any>({vacheId:"v1",dateRef:today()})
const [rationForm,setRationForm]=useState<any>({vacheId:"v1",poids:450,lait:10,stade:"lactation",nec:3,lactation:3,fourrages:["Kisozi"],concentres:["Son de riz N°1"],prix:{},qmin:{},qmax:{}})
const [acteAFaire,setActeAFaire]=useState<any>(null)
const [acteRetour,setActeRetour]=useState<any>(null)
const [loginForm,setLoginForm]=useState<any>({code:"",mdp:""})
const [loginMode,setLoginMode]=useState("login")
const [loginErr,setLoginErr]=useState("")
const [regForm,setRegForm]=useState<any>({producteurId:"p1",nom:"",tel:"",mdp:""})
const [compteForm,setCompteForm]=useState<any>({})
useEffect(()=>{try{localStorage.setItem("onilait_db_v2",JSON.stringify(db))}catch{}},[db])
useEffect(()=>{try{localStorage.setItem("onilait_comptes_v1",JSON.stringify(comptes))}catch{}},[comptes])
useEffect(()=>{try{localStorage.setItem("onilait_session_v1",JSON.stringify(session))}catch{}},[session])
useEffect(()=>{try{localStorage.setItem("onilait_lang",lang)}catch{}},[lang])

const flash=(m:string)=>{setSaveMsg(m);setTimeout(()=>setSaveMsg(""),4000)}
const codeEleveur=(id:string)=>(db.producteurs.find((x:any)=>x.id===id)?.code||"—")
const nomEleveur=(id:string)=>(db.producteurs.find((x:any)=>x.id===id)?.nom||"Mpiompy voafafa")
const nomVache=(id:string)=>{const v=db.vaches.find((x:any)=>x.id===id);return v?`${v.code} - ${v.nom}`:"Omby voafafa"}
const nextCode=(pref:string,list:string[])=>{let n=1;while(list.includes(pref+"-"+String(n).padStart(3,"0")))n++;return pref+"-"+String(n).padStart(3,"0")}

// ---------- KAONTY SY FIDIRANA ----------
const compteActuel=session?comptes.find((c:any)=>c.id===session.compteId):null
const nomCompteAffiche=compteActuel?.code==="ADMIN"?(lang==="mg"?"Ekipa ONILAIT":"Equipe ONILAIT"):compteActuel?.nom
const isAdmin=compteActuel?.role==="Admin"
const eleveurEffectif=compteActuel?.role==="Mpiompy"?compteActuel.producteurId:eleveurActif
const accesOK=!!compteActuel&&(isAdmin||(compteActuel.statut==="Mavita"&&compteActuel.payeJusqua&&today()<=compteActuel.payeJusqua)||(compteActuel.statut==="Fitsapana"&&compteActuel.essaiFin&&today()<=compteActuel.essaiFin))
const joursRestCompte=compteActuel?(compteActuel.statut==="Mavita"&&compteActuel.payeJusqua?Math.max(0,Math.ceil((new Date(compteActuel.payeJusqua).getTime()-new Date(today()).getTime())/86400000)):compteActuel.statut==="Fitsapana"&&compteActuel.essaiFin?Math.max(0,Math.ceil((new Date(compteActuel.essaiFin).getTime()-new Date(today()).getTime())/86400000)):0):0
const statutLabel=!compteActuel?"":isAdmin?`✅ ${tr("statut_admin")} ONILAIT`:compteActuel.statut==="Mavita"?`✅ ${tr("statut_actif")} - ${joursRestCompte} ${tr("compte_jours")}`:compteActuel.statut==="Fitsapana"?`🆓 ${tr("statut_essai")} : ${compteActuel.essaiFin}`:compteActuel.statut==="Tapaka"?`⛔ ${tr("statut_suspendu")}`:`⏳ ${tr("statut_attente")}`
const statutCompte=(s:string)=>s==="Andrasana"?tr("statut_attente"):s==="Fitsapana"?tr("statut_essai"):s==="Mavita"?tr("statut_actif"):s==="Tapaka"?tr("statut_suspendu"):s

const doLogin=()=>{
  const c=comptes.find((x:any)=>String(x.code||"").toLowerCase()===String(loginForm.code||"").trim().toLowerCase()&&x.motDePasse===loginForm.mdp)
  if(!c){setLoginErr(tr("login_erreur"));return}
  setSession({compteId:c.id});setLoginErr("");setPage("famintinana");flash(`✅ ${tr("login_btn")} : ${c.nom}`)
}
const doLogout=()=>{setSession(null);setPage("famintinana");setLoginForm({code:"",mdp:""})}
const doRegister=()=>{
  if(!regForm.nom?.trim()||!regForm.mdp?.trim()){setLoginErr(tr("login_nom")+" / "+tr("login_mdp"));return}
  const pr=db.producteurs.find((x:any)=>x.id===regForm.producteurId);if(!pr){setLoginErr(tr("login_choisir_prod"));return}
  if(comptes.some((x:any)=>x.code===pr.code)){setLoginErr(pr.code+" - efa misy kaonty / compte déjà existant");return}
  const nv:any={id:"acc"+Date.now(),code:pr.code,nom:regForm.nom,tel:regForm.tel||"",motDePasse:regForm.mdp,role:"Mpiompy",producteurId:pr.id,statut:"Andrasana",offre:"basique",essaiFin:"",payeJusqua:"",demande:true,dateCreation:today()}
  setComptes([...comptes,nv]);setLoginMode("login");setLoginErr("");flash(tr("login_succes"))
}
const demanderActivation=()=>{
  if(!compteActuel)return
  setComptes(comptes.map((x:any)=>x.id===compteActuel.id?{...x,demande:true}:x));flash(tr("bloque_demande_ok"))
}
const adminActiverEssai=(c:any)=>{setComptes(comptes.map((x:any)=>x.id===c.id?{...x,statut:"Fitsapana",essaiFin:addDays(today(),15),demande:false}:x));flash(`✅ ${c.nom} - ${tr("statut_essai")} 15 andro / jours`)}
const adminValiderPaiement=(c:any)=>{setComptes(comptes.map((x:any)=>x.id===c.id?{...x,statut:"Mavita",payeJusqua:addDays(today(),30),demande:false}:x));flash(`✅ ${c.nom} - ${tr("statut_actif")} +30 andro / jours`)}
const adminSuspendre=(c:any)=>{if(c.code==="ADMIN"){flash("⚠️ ADMIN : tsy azo ajanona / ne peut pas être suspendu");return}setComptes(comptes.map((x:any)=>x.id===c.id?{...x,statut:"Tapaka"}:x));flash(`⛔ ${c.nom} - ${tr("statut_suspendu")}`)}
const adminReactiver=(c:any)=>{
  let s="Andrasana";if(c.payeJusqua&&today()<=c.payeJusqua)s="Mavita";else if(c.essaiFin&&today()<=c.essaiFin)s="Fitsapana"
  setComptes(comptes.map((x:any)=>x.id===c.id?{...x,statut:s,demande:false}:x));flash(`🔄 ${c.nom} - ${statutCompte(s)}`)
}
const adminSupprimerCompte=(c:any)=>{
  if(c.code==="ADMIN"){flash("⚠️ ADMIN : tsy azo fafana / ne peut pas être supprimé");return}
  if(!confirm(tr("compte_supprimer")+" : "+c.nom+" ?"))return
  setComptes(comptes.filter((x:any)=>x.id!==c.id));flash(`✅ ${c.nom} - ${tr("btn_supprimer")}`)
}
const adminValiderPaiementRec=(pay:any)=>{
  setDb({...db,paiements:db.paiements.map((x:any)=>x.id===pay.id?{...x,statut:"Voamarina"}:x)})
  setComptes(comptes.map((x:any)=>x.id===pay.compteId?{...x,statut:"Mavita",payeJusqua:addDays(today(),30),demande:false}:x))
  flash(`✅ ${tr("compte_valider")} : ${nomEleveur(pay.eleveurId)}`)
}
const addCompteAdmin=()=>{
  if(!compteForm.nom?.trim()||!compteForm.motDePasse?.trim()||!compteForm.code?.trim()){flash("⚠️ "+tr("compte_code")+" / "+tr("compte_nom")+" / "+tr("compte_mdp"));return}
  if(comptes.some((x:any)=>x.code===compteForm.code)){flash("⚠️ "+compteForm.code+" - efa misy / déjà existant");return}
  const nv:any={id:"acc"+Date.now(),code:compteForm.code,nom:compteForm.nom,tel:compteForm.tel||"",motDePasse:compteForm.motDePasse,role:compteForm.role||"Mpiompy",producteurId:compteForm.role==="Admin"?"TOUS":(compteForm.producteurId||"p1"),statut:compteForm.role==="Admin"?"Mavita":"Andrasana",offre:"basique",essaiFin:"",payeJusqua:compteForm.role==="Admin"?"2099-12-31":"",demande:false,dateCreation:today()}
  setComptes([...comptes,nv]);flash(`✅ ${tr("compte_nouveau")} : ${nv.nom}`);setShowForm(null)
}

// ---------- SIVANA ARAKA NY MPIOMPY VOAFIDY ----------
const producteursVisibles=eleveurEffectif==="TOUS"?db.producteurs:db.producteurs.filter((x:any)=>x.id===eleveurEffectif)
const vachesVisibles=eleveurEffectif==="TOUS"?db.vaches:db.vaches.filter((v:any)=>v.producteurId===eleveurEffectif)
const vachesIdsVisibles=new Set(vachesVisibles.map((v:any)=>v.id))
const collectesVisibles=eleveurEffectif==="TOUS"?db.collectes:db.collectes.filter((c:any)=>c.producteurId===eleveurEffectif)
const compteEleveur=eleveurEffectif!=="TOUS"?(comptes.find((c:any)=>c.producteurId===eleveurEffectif)||compteActuel):compteActuel
const montantAbonnement=vachesVisibles.length*PRIX_PAR_VACHE+(compteEleveur?.offre==="pro"?SUPPLEMENT_PRO:0)
  const getFeeds=(noms:any[])=>(noms||[]).map((n:string)=>{const r:any=ALIMENTS_REF.find((x:any)=>x.nom===n);return {...r,prix:rationForm.prix?.[n]??PRIX_DEFAUT[n]??500,qmin:rationForm.qmin?.[n]??"",qmax:rationForm.qmax?.[n]??""}})
  const vacheRation=db.vaches.find((x:any)=>x.id===rationForm.vacheId)||vachesVisibles[0]
  const rRation=calculerRation(vacheRation?.poids||rationForm.poids||450,rationForm.lait??vacheRation?.prod??0,rationForm.stade||"lactation",2,getFeeds(rationForm.fourrages),getFeeds(rationForm.concentres),rationForm.nec,rationForm.lactation)
const totalJour=collectesVisibles.filter((c:any)=>c.date===today()).reduce((s:any,c:any)=>s+Number(c.matin||0)+Number(c.soir||0),0)
const totalSemaine=collectesVisibles.reduce((s:any,c:any)=>s+Number(c.matin||0)+Number(c.soir||0),0)
const montantTotal=collectesVisibles.reduce((s:any,c:any)=>s+(Number(c.matin||0)+Number(c.soir||0))*Number(c.prix||db.prixLitre||1200),0)
const financesVisibles=eleveurEffectif==="TOUS"?db.finances:db.finances.filter((f:any)=>f.eleveurId===eleveurEffectif)
const finRecettes=financesVisibles.filter((f:any)=>f.type==="Recette").reduce((s:any,f:any)=>s+Number(f.montant||0),0)
const finDepenses=financesVisibles.filter((f:any)=>f.type==="Depense").reduce((s:any,f:any)=>s+Number(f.montant||0),0)
const finBenefice=finRecettes-finDepenses
const finMois=()=>{const out:any[]=[];for(let i=5;i>=0;i--){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;const fs=financesVisibles.filter((f:any)=>String(f.date||"").slice(0,7)===key);const rec=fs.filter((f:any)=>f.type==="Recette").reduce((s:any,f:any)=>s+Number(f.montant||0),0);const dep=fs.filter((f:any)=>f.type==="Depense").reduce((s:any,f:any)=>s+Number(f.montant||0),0);out.push({label:key.slice(5)+"/"+key.slice(2,4),recettes:rec,depenses:dep,benefice:rec-dep})}return out}
const courbeJours=()=>{const out:any[]=[];for(let i=13;i>=0;i--){const d=addDays(today(),-i);const prod=collectesVisibles.filter((c:any)=>c.date===d).reduce((s:any,c:any)=>s+Number(c.matin||0)+Number(c.soir||0),0);const vente=financesVisibles.filter((f:any)=>f.date===d&&f.type==="Recette"&&f.categorie==="lait").reduce((s:any,f:any)=>s+Number(f.quantite||0),0);out.push({date:d,prod,vente})}return out}
const refus=collectesVisibles.filter((c:any)=>c.accepte==="Tsia").length
const taux=collectesVisibles.length?Math.round(refus/collectesVisibles.length*100):0
const pending=collectesVisibles.filter((c:any)=>c.pending).length
const alertesSante=db.soins.filter((s:any)=>s.statut==="Atao"&&s.rappel<=addDays(today(),7)&&vachesIdsVisibles.has(s.vacheId))
const alertesRepro=db.repros.filter((r:any)=>r.velagePrevu&&r.velagePrevu<=addDays(today(),14)&&r.statut==="Bevohoka"&&vachesIdsVisibles.has(r.vacheId))
const alertesCCS=vachesVisibles.filter((v:any)=>(v.ccs||0)>150000)
const alertesNEC=vachesVisibles.filter((v:any)=>(v.nec||3)<2.5)
const alertesTarissement=vachesVisibles.filter((v:any)=>v.tarissementPrevu&&v.tarissementPrevu<=addDays(today(),14))
const actesAFaire=db.actes.filter((a:any)=>a.statut==="Atao"&&vachesIdsVisibles.has(a.vacheId)).sort((a:any,b:any)=>String(a.datePrevue||a.date).localeCompare(String(b.datePrevue||b.date)))
const actesAujourdhui=actesAFaire.filter((a:any)=>(a.datePrevue||a.date)===today())
const actes7j=actesAFaire.filter((a:any)=>(a.datePrevue||a.date)<=addDays(today(),7))
const alimentsAlerte=db.aliments.filter((a:any)=>Number(a.stock||0)<=Number(a.minimum||0))
const producteurOptions=[{value:"TOUS",label:"DAHOLO (Admin ONILAIT)"},...db.producteurs.map((x:any)=>({value:x.id,label:`${x.code} - ${x.nom} (${x.village})`}))]
const vacheOptions=vachesVisibles.map((v:any)=>({value:v.id,label:`${v.code} - ${v.nom} [${codeEleveur(v.producteurId)} ${nomEleveur(v.producteurId)}]`}))
const eleveurOptions=db.producteurs.map((x:any)=>({value:x.id,label:`${x.code} - ${x.nom} (${x.village})`}))

// ---------- FANDRAKETANA ----------
const addProd=()=>{if(!prodForm.nom?.trim()){flash("⚠️ Ampidiro anarana mpiompy");return}
  const nv:any={id:"p"+Date.now(),code:prodForm.code||nextCode("ELV",db.producteurs.map((x:any)=>x.code)),...prodForm,nbVaches:Number(prodForm.nbVaches||1),distance:Number(prodForm.distance||1),lat:Number(prodForm.lat||-18.9137),lng:Number(prodForm.lng||47.5364)}
  setDb({...db,producteurs:[...db.producteurs,nv]});flash("✅ Mpiompy voarakitra");setShowForm(null)}
const delProd=(id:string)=>{if(!confirm("Fafana ity mpiompy ity ?"))return;setDb({...db,producteurs:db.producteurs.filter((x:any)=>x.id!==id)});flash("✅ Mpiompy voafafa")}
const emptyVache:any={nom:"",race:"Holstein",naissance:today(),statut:"Mamokatra",prod:0,dernierVeto:today(),photo:"",remarque:"",genealogie:"",sortieDate:"",sortieRaison:"",nec:3,poids:450,parite:1,joursPostpartum:0,fourrageJour:20,concentreJour:5,typeConcentre:"Concentré vache laitière",proteine:16,rapportFourrageConcentre:"60/40",dernieresChaleurs:"",intensiteChaleurs:"Moyenne",derniereIA:"",taureau:"",diagGestation:"",diagResultat:"Miandry",dernierVelage:"",difficulteVelage:"Normale",sexeVeau:"",poidsVeau:0,tarissementPrevu:"",ccs:120000,derniereMaladie:"",traitement:"",tempsAttente:0,picLactation:15,lait305:4000,tauxGras:3.7,tauxProteine:3.2}
const addVache=()=>{if(!vacheForm.nom?.trim()){flash("⚠️ Ampidiro anarana omby");return}
  if(!vacheForm.producteurId){flash("⚠️ Safidio mpiompy");return}
  const nv:any={id:"v"+Date.now(),code:vacheForm.code||nextCode("VAC",db.vaches.map((x:any)=>x.code)),...emptyVache,...vacheForm,prod:Number(vacheForm.prod||0),nec:Number(vacheForm.nec||3),poids:Number(vacheForm.poids||0)}
  setDb({...db,vaches:[...db.vaches,nv]});flash("✅ Omby voarakitra");setShowForm(null)}
const delVache=(id:string)=>{if(!confirm("Fafana ity omby ity ?"))return;setDb({...db,vaches:db.vaches.filter((x:any)=>x.id!==id)});flash("✅ Omby voafafa")}
const saveCollecte=()=>{const c:any={id:"c"+Date.now(),...collecteForm,matin:Number(collecteForm.matin||0),soir:Number(collecteForm.soir||0),prix:db.prixLitre,pending:true,commentaire:collecteForm.commentaire||""}
  setDb({...db,collectes:[...db.collectes,c]});flash(`✅ Ronono voarakitra : ${nomEleveur(c.producteurId)} - ${c.matin+c.soir} L`);setShowForm(null);setCollecteForm({...collecteForm,matin:0,soir:0})}
const delCollecte=(id:string)=>{if(!confirm("Fafana ity ronono ity ?"))return;setDb({...db,collectes:db.collectes.filter((x:any)=>x.id!==id)});flash("✅ Ronono voafafa")}
const sync=()=>{setDb({...db,collectes:db.collectes.map((c:any)=>({...c,pending:false}))});flash("✅ Ronono rehetra efa nampitaina")}
const saveSoin=()=>{if(!soinForm.vacheId){flash("⚠️ Safidio omby");return}
  const nv:any={id:"s"+Date.now(),...soinForm,cout:Number(soinForm.cout||0)}
  setDb({...db,soins:[...db.soins,nv]});flash("✅ Fitsaboana voarakitra");setShowForm(null)}
const saveRepro=()=>{if(!reproForm.vacheId){flash("⚠️ Safidio omby");return}
  const nv:any={id:"r"+Date.now(),...reproForm}
  if(nv.type==="IA"&&nv.date&&!nv.velagePrevu) nv.velagePrevu=addDays(nv.date,280)
  setDb({...db,repros:[...db.repros,nv]});flash("✅ Hetsika fananahana voarakitra");setShowForm(null)}
const saveAlim=()=>{if(!alimForm.nom?.trim()){flash("⚠️ Ampidiro anarana sakafo");return}
  const nv:any={...alimForm,stock:Number(alimForm.stock||0),minimum:Number(alimForm.minimum||0),prix:Number(alimForm.prix||0)}
  if(alimForm.id){setDb({...db,aliments:db.aliments.map((a:any)=>a.id===alimForm.id?nv:a)});flash("✅ Sakafo novaina")}else{setDb({...db,aliments:[...db.aliments,{...nv,id:"al"+Date.now()}]});flash("✅ Sakafo voarakitra")}setShowForm(null)}
  const delAlim=(id:string)=>{setDb({...db,aliments:db.aliments.filter((a:any)=>a.id!==id)});flash("🗑️ Sakafo voafafa")}
  const delAlimType=(type:string)=>{const txt=type==="TOUS"?(lang==="mg"?"Hafafana tokoa ve ny sakafo REHETRA ?":"Effacer TOUS les aliments ?"):(lang==="mg"?`Hafafana tokoa ve ny ${type} rehetra ?`:`Effacer tous les ${type} ?`);if(!confirm(txt))return;setDb({...db,aliments:type==="TOUS"?[]:db.aliments.filter((a:any)=>a.type!==type)});flash("🗑️ Voafafa")}
const saveActe=()=>{if(!acteForm.vacheId){flash("⚠️ Safidio omby");return}
  const nv:any={id:"a"+Date.now(),...acteForm,statut:"Atao",dateFait:""}
  setDb({...db,actes:[...db.actes,nv]});flash("✅ Asa voarakitra");setShowForm(null)}
const saveFinance=()=>{if(!finForm.designation?.trim()){flash("⚠️ "+tr("fin_designation"));return}
  const q=Number(finForm.quantite||0),pu=Number(finForm.prixUnitaire||0)
  const nv:any={id:"f"+Date.now(),eleveurId:eleveurEffectif==="TOUS"?(finForm.eleveurId||"p1"):eleveurEffectif,date:finForm.date||today(),type:finForm.type||"Recette",categorie:finForm.categorie||"lait",designation:finForm.designation,quantite:q,unite:finForm.unite||"L",prixUnitaire:pu,montant:q*pu}
  setDb({...db,finances:[...db.finances,nv]});flash("✅ "+tr("fin_ajouter"));setShowForm(null)}
const delFinance=(id:string)=>{if(!confirm(tr("btn_supprimer")+" ?"))return;setDb({...db,finances:db.finances.filter((x:any)=>x.id!==id)});flash("✅ "+tr("btn_supprimer"))}

// ---------- ASA (ACTES) ----------
const faireActe=(a:any,retourChaleur:any=null)=>{
  const fait:any={...a,statut:"Vita",dateFait:today()}
  let repros=db.repros, actes=db.actes.map((x:any)=>x.id===a.id?fait:x)
  if(a.type==="IA"){
    if(retourChaleur==="Eny"){
      actes.push({id:"a"+Date.now()+"n",vacheId:a.vacheId,date:today(),type:"IA",libelle:"IA / Fampanarahana vaovao atao - fiverenana hafanana aoriana IA teo aloha",categorie:"Fananahana",note:"",statut:"Atao",dateFait:"",datePrevue:today(),fenetreFin:today()})
      flash("✅ Fiverenana hafanana : ENY - IA vaovao fandaharana.")
    } else if(retourChaleur==="Tsia"){
      actes.push({id:"a"+Date.now()+"d",vacheId:a.vacheId,date:addDays(today(),35),type:"DG",libelle:"Fitsirihana bevohoka J+35-45",categorie:"Fananahana",note:"Tohizo fandaharana fisorohana.",statut:"Atao",dateFait:"",datePrevue:addDays(today(),35),fenetreFin:addDays(today(),45)})
      flash("✅ Fiverenana hafanana : TSIA - tohizo fandaharana. Asa manaraka : Fitsirihana bevohoka J+35-45.")
    } else flash("✅ Asa vita")
  } else flash("✅ Asa vita")
  setDb({...db,actes,repros});setActeAFaire(null);setActeRetour(null)
}
const reporterActe=(a:any,jours:number)=>{setDb({...db,actes:db.actes.map((x:any)=>x.id===a.id?{...x,datePrevue:addDays(x.datePrevue||x.date,jours),fenetreFin:addDays(x.fenetreFin||x.datePrevue||x.date,jours),date:addDays(x.date,jours)}:x)});flash(`✅ Asa nahemotra +${jours} andro`)}
const genererProgramme=()=>{
  const v=db.vaches.find((x:any)=>x.id===progForm.vacheId);if(!v){flash("⚠️ Safidio omby");return}
  const dateIA=progForm.dateRef||today()
  const velage=addDays(dateIA,280)
  const nouveaux:any=[
    {id:"a"+Date.now()+"1",vacheId:v.id,date:dateIA,type:"IA",libelle:`IA / Fampanarahana vita ny ${dateIA}`,categorie:"Fananahana",note:"",statut:"Vita",dateFait:dateIA,datePrevue:dateIA,fenetreFin:dateIA},
    {id:"a"+Date.now()+"2",vacheId:v.id,date:addDays(dateIA,35),type:"DG",libelle:"Fitsirihana bevohoka (DG) J+35-45",categorie:"Fananahana",note:"Raha ENY - fiverenana hafanana - IA vaovao. Raha TSIA - tohizo fandaharana.",statut:"Atao",dateFait:"",datePrevue:addDays(dateIA,35),fenetreFin:addDays(dateIA,45)},
    {id:"a"+Date.now()+"3",vacheId:v.id,date:addDays(velage,-60),type:"Tarissement",libelle:`Tarissement - ajanona fampinonoana 60 andro mialoha fiterahana (${velage}) + déparasitage tarissement + jereo Biccharcoli isan-taona`,categorie:"Tarissement / Fiterahana",note:"Madagascar : vaksiny tokana - Biccharcoli, indray mandeha isan-taona + rappel 1 volana aoriana.",statut:"Atao",dateFait:"",datePrevue:addDays(velage,-60),fenetreFin:addDays(velage,-60)},
    {id:"a"+Date.now()+"4",vacheId:v.id,date:addDays(velage,-60),type:"Biccharcoli",libelle:"Vaksiny Biccharcoli - fatra isan-taona (fotoana tarissement)",categorie:"Vaksiny",note:"Madagascar : vaksiny tokana. Indray mandeha isan-taona.",statut:"Atao",dateFait:"",datePrevue:addDays(velage,-60),fenetreFin:addDays(velage,-60)},
    {id:"a"+Date.now()+"5",vacheId:v.id,date:addDays(velage,-30),type:"Biccharcoli",libelle:"Vaksiny Biccharcoli - RAPPEL 1 volana aoriana fatra isan-taona",categorie:"Vaksiny",note:"Rappel tsy maintsy atao 1 volana aoriana.",statut:"Atao",dateFait:"",datePrevue:addDays(velage,-30),fenetreFin:addDays(velage,-30)},
    {id:"a"+Date.now()+"6",vacheId:v.id,date:velage,type:"Fiterahana",libelle:`Fiterahana vinavinaina - IA ${dateIA} + 280 andro`,categorie:"Tarissement / Fiterahana",note:"Fisorohana fièvre de lait. Araho NEC, aza midina latsaka 2,5.",statut:"Atao",dateFait:"",datePrevue:velage,fenetreFin:velage},
  ]
  setDb({...db,actes:[...db.actes,...nouveaux],repros:[...db.repros,{id:"r"+Date.now(),vacheId:v.id,date:dateIA,type:"IA",detail:"IA / Fampanarahana",veto:"",velagePrevu:velage,velageReel:"",veauNom:"",veauSexe:"",statut:"Bevohoka"}]})
  flash(`✅ Fandaharana voaforona ho an'ny ${v.nom} - fiterahana vinavinaina ${velage}`);setShowForm(null)
}

// ---------- FANDOAVAM-BOLA / FAMANDRIHANA / KAONTY ----------
const payerAbonnement=()=>{
  if(!payForm.tel.trim()){flash("⚠️ Ampidiro laharana finday Mobile Money");return}
  if(!payForm.code.trim()){flash("⚠️ Ampidiro kaody / fanondroana");return}
  const montant=montantAbonnement
  setDb({...db,paiements:[...db.paiements,{id:"pay"+Date.now(),date:today(),operateur:payForm.operateur,tel:payForm.tel,code:payForm.code,montant,eleveurId:eleveurEffectif,compteId:compteActuel?.id,statut:"Miandry"}]})
  if(compteActuel) setComptes(comptes.map((x:any)=>x.id===compteActuel.id?{...x,demande:true}:x))
  flash(tr("bloque_demande_ok"));setShowForm(null)
}
const enregistrerProfil=()=>{
  if(!profilForm.nom?.trim()){flash("⚠️ Ampidiro ny anaranao");return}
  if(!compteActuel)return
  setComptes(comptes.map((x:any)=>x.id===compteActuel.id?{...x,nom:profilForm.nom,tel:profilForm.tel||x.tel,motDePasse:profilForm.mdp||x.motDePasse}:x))
  flash("✅ Kaonty voarakitra");setShowForm(null)
}
const resetData=()=>{if(!confirm("Fafana daholo ny angona ?"))return;localStorage.removeItem("onilait_db_v2");setDb(JSON.parse(JSON.stringify(SEED)));flash("✅ Angona naverina")}
const exportJSON=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="onilait-export.json";a.click()}
const importJSON=(e:any)=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{setDb(migrate(JSON.parse(String(r.result))));flash("✅ Voafaritra ny fampidirana")}catch{flash("⚠️ Rakitra tsy mety")}};r.readAsText(f)}
const compteRendu=useMemo(()=>{
  const lignes=[`Tatitra fivoriana ONILAIT - ${today()}`,`Mpiompy : ${producteursVisibles.length} • Omby : ${vachesVisibles.length} • Ronono androany : ${totalJour} L`,...vachesVisibles.map((v:any)=>`- ${v.code} ${v.nom} (${nomEleveur(v.producteurId)}) : ${v.prod} L/andro • NEC ${v.nec} • CCS ${v.ccs}`),`Fitantanam-bola : ${tr("fin_recettes")} ${fmt(finRecettes)} Ar - ${tr("fin_depenses")} ${fmt(finDepenses)} Ar - ${tr("fin_benefice")} ${fmt(finBenefice)} Ar`,`Famandrihana : ${fmt(montantAbonnement)} Ar / volana`]
  return lignes.join("\n")
},[db,eleveurEffectif])
const copy=(txt:string)=>{try{navigator.clipboard.writeText(txt);setCopied("✅ Voakopia");setTimeout(()=>setCopied(""),3000)}catch{setCopied("⚠️ Tsy voakopia")}}


// ===================== FAMPISEHOANA =====================

// ---------- ECRAN FIDIRANA (tsy misy session) ----------
if(!compteActuel){
return (<div className="min-h-screen bg-[#F4F1E8] p-4"><div className="max-w-md mx-auto bg-white rounded-2xl shadow p-5 mt-10">
<div className="flex justify-between items-start"><h1 className="text-2xl font-bold text-[#1B4332]">{tr("login_titre")}</h1><LangSwitch lang={lang} setLang={setLang}/></div>
<p className="mt-2 text-sm text-gray-600">{tr("login_soustitre")}</p>
{loginMode==="login"&&(<div className="mt-4">
<Input label={tr("login_code")} value={loginForm.code} onChange={(v:string)=>setLoginForm({...loginForm,code:v})}/>
<Input label={tr("login_mdp")} type="password" value={loginForm.mdp} onChange={(v:string)=>setLoginForm({...loginForm,mdp:v})}/>
{loginErr&&<p className="text-sm text-red-600 mb-2">{loginErr}</p>}
<div className="flex gap-2"><Btn onClick={doLogin}>{tr("login_btn")}</Btn></div>
<p className="text-sm mt-4">{tr("login_pas_compte")} <button className="text-blue-600 font-bold" onClick={()=>{setLoginMode("register");setLoginErr("")}}>{tr("login_creer")}</button></p>
<div className="mt-4 text-xs bg-[#F4F1E8] p-3 rounded-xl"><b>{tr("login_demo")}</b><br/>ADMIN / admin123 (Admin)<br/>ELV-005 / mavo123 (MAVO - {tr("statut_essai")})<br/>ELV-001 / rakoto123 (Rakoto Jean - {tr("statut_actif")})<br/>ELV-002 / rasoa123 (Rasoa - {tr("statut_attente")})<br/>ELV-003 / andry123 (Andry - {tr("statut_suspendu")})</div>
</div>)}
{loginMode==="register"&&(<div className="mt-4">
<SelectStable label={tr("login_choisir_prod")} value={regForm.producteurId} onChange={(v:string)=>setRegForm({...regForm,producteurId:v})} options={eleveurOptions}/>
<Input label={tr("login_nom")} value={regForm.nom} onChange={(v:string)=>setRegForm({...regForm,nom:v})}/>
<Input label={tr("login_tel")} value={regForm.tel} onChange={(v:string)=>setRegForm({...regForm,tel:v})}/>
<Input label={tr("login_mdp")} type="password" value={regForm.mdp} onChange={(v:string)=>setRegForm({...regForm,mdp:v})}/>
{loginErr&&<p className="text-sm text-red-600 mb-2">{loginErr}</p>}
<p className="text-xs text-gray-500 mb-2">{lang==="mg"?"Aorian'ny famoronana kaonty : admin no mampiharo ny fitsapana 15 andro, avy eo manamarina ny fandoavam-bola.":"Après création : l'admin active l'essai de 15 jours, puis valide le paiement."}</p>
<div className="flex gap-2"><Btn onClick={doRegister}>{tr("login_inscrire")}</Btn><button onClick={()=>{setLoginMode("login");setLoginErr("")}}>{tr("login_retour")}</button></div>
</div>)}
{saveMsg&&<p className="mt-3 text-sm bg-yellow-100 p-2 rounded">{saveMsg}</p>}
</div></div>)
}

// ---------- ECRAN VOASAKANA (kaonty tsy manana fidirana) ----------
if(!accesOK){
const raison=compteActuel.statut==="Tapaka"?tr("bloque_suspendu"):compteActuel.statut==="Andrasana"?tr("bloque_attente"):tr("bloque_essai")
return (<div className="min-h-screen bg-[#F4F1E8] p-4"><div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-5 mt-10">
<div className="flex justify-between items-start"><h1 className="text-2xl font-bold text-[#1B4332]">{tr("bloque_titre")}</h1><LangSwitch lang={lang} setLang={setLang}/></div>
<p className="mt-2 text-sm bg-[#FEF3C7] p-3 rounded-xl"><b>{compteActuel.code} - {nomCompteAffiche}</b><br/>{raison}<br/>{tr("bloque_payer")}</p>
<div className="mt-4 text-sm bg-[#D8F3DC] rounded-xl p-3"><b>{tr("pay_comment")}</b><br/>1. {lang==="mg"?"Alefaso":"Envoyez"} <b>{fmt(montantAbonnement)} Ar</b> MVola / Orange Money / Airtel Money : <b>{MVOLA_NUM} ({MVOLA_NOM})</b><br/>2. {lang==="mg"?"Tehirizo ny SMS misy kaody / fanondroana":"Gardez le SMS avec le code / la référence"}<br/>3. {lang==="mg"?"Ampidiro laharana finday + kaody eto ambany ary hamarino":"Saisissez le numéro + le code ci-dessous et confirmez"}</div>
<SelectStable label={tr("pay_operateur")} value={payForm.operateur} onChange={(v:string)=>setPayForm({...payForm,operateur:v})} options={[{value:"MVola",label:"MVola"},{value:"Orange Money",label:"Orange Money"},{value:"Airtel Money",label:"Airtel Money"}]}/>
<Input label={tr("pay_tel")} value={payForm.tel} onChange={(v:string)=>setPayForm({...payForm,tel:v})}/>
<Input label={tr("pay_code")} value={payForm.code} onChange={(v:string)=>setPayForm({...payForm,code:v})}/>
<p className="text-xs text-gray-500">{tr("pay_note")}</p>
<div className="flex gap-2 mt-3 flex-wrap"><Btn onClick={payerAbonnement}>{tr("bloque_jai_paye")}</Btn><Btn color="bg-yellow-500 !text-black" onClick={demanderActivation}>{tr("bloque_demande")}</Btn><Btn color="bg-white !text-[#1B4332] border" onClick={doLogout}>{tr("bloque_logout")}</Btn></div>
{saveMsg&&<p className="mt-3 text-sm bg-yellow-100 p-2 rounded">{saveMsg}</p>}
</div></div>)
}

const NAV:any=[["famintinana",tr("nav_famintinana")],["mpiompy",tr("nav_mpiompy")],["omby",tr("nav_omby")],["ronono",tr("nav_ronono")],["finances",tr("nav_finances")],["fahasalamana",tr("nav_sante")],["fananahana",tr("nav_repro")],["sakafo",tr("nav_alim")],["ration",lang==="mg"?"🧮 Kajin'ny sakafo":"🧮 Ration"],["fikirana",tr("nav_params")]]
if(isAdmin) NAV.push(["kaonty",tr("nav_comptes")])
NAV.push(["fandoavam-bola",tr("nav_paiement")])
const mpiompyFiltres=producteursVisibles.filter((x:any)=>`${x.nom} ${x.village} ${x.code}`.toLowerCase().includes(search.toLowerCase()))
const ombyFiltres=vachesVisibles.filter((v:any)=>`${v.nom} ${v.code} ${nomEleveur(v.producteurId)}`.toLowerCase().includes(search.toLowerCase()))
const paiementsAttente=db.paiements.filter((x:any)=>x.statut==="Miandry")

return (<div className="min-h-screen bg-[#F4F1E8] pb-20">
<header className="bg-[#1B4332] text-white p-4 sticky top-0 z-40">
<div className="max-w-6xl mx-auto flex flex-wrap gap-3 items-center justify-between">
<div><h1 className="text-xl font-bold">{lang==="mg"?"ONILAIT - Fitantanana Fiompiana Ombivavy beronono":"ONILAIT - Gestion de l'Élevage laitier"}</h1><p className="text-xs opacity-80">{compteActuel.code} - {nomCompteAffiche} • {isAdmin?tr("statut_admin"):tr("login_role")+": Mpiompy / Éleveur"} • Antananarivo • <span className="text-green-300">{tr("header_online")}</span> • {statutLabel}</p></div>
<div className="flex gap-2 flex-wrap items-center">
<LangSwitch lang={lang} setLang={setLang}/>
{isAdmin&&<label className="block"><span className="text-xs font-bold text-white">{tr("header_eleveur")}</span><select value={eleveurActif} onChange={(e:any)=>setEleveurActif(e.target.value)} className="w-full bg-[#E9C46A] text-[#1B4332] font-bold border-2 border-white rounded-lg px-3 py-2 mt-1">{producteurOptions.map((o:any)=>(<option key={o.value} value={o.value} className="bg-white text-[#1B4332]">{o.label}</option>))}</select></label>}
{!isAdmin&&<span className="bg-[#E9C46A] text-[#1B4332] font-bold rounded-lg px-3 py-2 text-sm">{codeEleveur(compteActuel.producteurId)} - {compteActuel.nom}</span>}
<Btn color="bg-[#E9C46A] !text-black" onClick={()=>{setPayForm({...payForm,montant:montantAbonnement});setShowForm("paiement")}}>{tr("header_payer")} {fmt(montantAbonnement)} {tr("header_par_mois")}</Btn>
<Btn color="bg-white !text-[#1B4332]" onClick={()=>{setCollecteForm({...collecteForm,producteurId:eleveurEffectif==="TOUS"?"p1":eleveurEffectif});setShowForm("collecte")}}>{tr("header_ronono")}</Btn>
<Btn color="bg-white !text-[#1B4332]" onClick={()=>{setProfilForm({nom:compteActuel.nom,tel:compteActuel.tel,role:compteActuel.role,mdp:""});setShowForm("profil")}}>{tr("header_compte")}</Btn>
<Btn color="bg-red-600" onClick={doLogout}>{tr("header_logout")}</Btn>
</div></div>
<nav className="max-w-6xl mx-auto flex gap-1 flex-wrap mt-3">{NAV.map(([k,label]:any)=>(<button key={k} onClick={()=>setPage(k)} className={`px-3 py-1 rounded-full text-sm ${page===k?"bg-white text-[#1B4332] font-bold":"bg-white/20 text-white"}`}>{label}</button>))}</nav>
</header>
{saveMsg&&<div className="max-w-6xl mx-auto px-4 mt-3"><div className="bg-yellow-100 p-2 rounded-xl text-sm">{saveMsg}</div></div>}
<main className="max-w-6xl mx-auto p-4 space-y-6">

{page==="famintinana"&&(<div className="space-y-4">
<div className="grid grid-cols-2 md:grid-cols-3 gap-3">
<Card label={tr("dash_mpiompy")} val={String(producteursVisibles.length)}/><Card label={tr("dash_omby")} val={String(vachesVisibles.length)}/><Card label={tr("dash_lait_jour")} val={`${fmt(totalJour)} L`}/><Card label={tr("dash_taux_refus")} val={`${taux}%`}/><Card label={tr("fin_benefice")} val={`${fmt(finBenefice)} Ar`} sub={`${tr("fin_recettes")} ${fmt(finRecettes)} - ${tr("fin_depenses")} ${fmt(finDepenses)}`}/><Card label={tr("dash_abonnement")} val={`${fmt(montantAbonnement)} Ar / ${lang==="mg"?"volana":"mois"}`} sub={statutLabel}/>
</div>
<div className="bg-white rounded-xl shadow p-4"><h2 className="font-bold mb-2">{tr("fin_courbe")}</h2><LineChart series={[{label:tr("fin_production"),color:"#1B4332",data:courbeJours().map((x:any)=>x.prod)},{label:tr("fin_vente"),color:"#E9C46A",data:courbeJours().map((x:any)=>x.vente)}]} labels={courbeJours().map((x:any)=>x.date)}/><p className="text-xs text-gray-500 mt-1">{tr("fin_courbe_note")}</p></div>
<div className="bg-white rounded-xl shadow p-4"><h2 className="font-bold mb-2">{tr("dash_alertes")}</h2>
{alertesSante.map((s:any)=>(<p key={s.id} className="text-sm">🩺 {nomVache(s.vacheId)} - {s.type} - rappel {s.rappel}</p>))}
{alertesRepro.map((r:any)=>(<p key={r.id} className="text-sm">🐄 {nomVache(r.vacheId)} - fiterahana vinavinaina {r.velagePrevu}</p>))}
{alertesCCS.map((v:any)=>(<p key={v.id} className="text-sm">🧪 {v.code} {v.nom} - CCS {v.ccs} (mihoatra 150 000)</p>))}
{alertesNEC.map((v:any)=>(<p key={v.id} className="text-sm">⚖️ {v.code} {v.nom} - NEC {v.nec} (latsaka 2,5)</p>))}
{alertesTarissement.map((v:any)=>(<p key={v.id} className="text-sm">🛑 {v.code} {v.nom} - tarissement {v.tarissementPrevu}</p>))}
{alimentsAlerte.map((a:any)=>(<p key={a.id} className="text-sm">🌾 {a.nom} - tahiry {a.stock} kg (min {a.minimum} kg) - tokony hanafatra</p>))}
{(alertesSante.length+alertesRepro.length+alertesCCS.length+alertesNEC.length+alertesTarissement.length+alimentsAlerte.length)===0&&<p className="text-sm text-gray-500">{tr("dash_aucune_alerte")}</p>}
</div>
<div className="bg-white rounded-xl shadow p-4"><h2 className="font-bold mb-2">{tr("dash_taches")} ({actesAujourdhui.length}) - Asa 7 andro ({actes7j.length})</h2>
{actesAFaire.slice(0,20).map((a:any)=>(<div key={a.id} className="flex justify-between gap-2 text-sm py-1 border-b"><span><b>{a.datePrevue||a.date}</b> • {nomVache(a.vacheId)} • {a.libelle}{a.fenetreFin!==a.datePrevue&&<> → {a.fenetreFin}</>}</span><span className="flex gap-1"><button onClick={()=>{if(a.type==="IA"){setActeRetour(a)}else{faireActe(a)}}} className="bg-green-600 text-white px-2 py-0.5 rounded-full text-xs">{tr("btn_fait")}</button><button onClick={()=>reporterActe(a,1)} className="bg-yellow-500 px-2 py-0.5 rounded-full text-xs">{tr("btn_report1")}</button><button onClick={()=>reporterActe(a,7)} className="bg-yellow-500 px-2 py-0.5 rounded-full text-xs">{tr("btn_report7")}</button></span></div>))}
{actesAFaire.length===0&&<p className="text-sm text-gray-500">{tr("dash_aucune_tache")}</p>}
</div>
<div className="bg-white rounded-xl shadow p-4"><h2 className="font-bold mb-2">{tr("dash_rapport")}</h2><textarea defaultValue={compteRendu} readOnly className="w-full border rounded-lg p-2 text-sm h-40"/><div className="flex gap-2 mt-2 flex-wrap"><Btn onClick={()=>copy(compteRendu)}>{tr("dash_copier")}</Btn><a className="bg-green-600 text-white px-4 py-2 rounded-full font-bold text-sm" href={`https://wa.me/?text=${encodeURIComponent(compteRendu)}`} target="_blank" rel="noreferrer">{tr("dash_whatsapp")}</a><span className="text-sm self-center">{copied}</span></div></div>
</div>)}


{page==="mpiompy"&&(<div><div className="flex justify-between items-center mb-3 flex-wrap gap-2"><h2 className="text-xl font-bold">{tr("titre_mpiompy")} ({producteursVisibles.length})</h2>{isAdmin&&<Btn onClick={()=>{setProdForm({nom:"",village:"",tel:"",coop:"ONILAIT",nbVaches:1,distance:1,adhesion:today(),lat:-18.9137,lng:47.5364});setShowForm("producteur")}}>{tr("btn_ajouter_mpiompy")}</Btn>}</div>
<Input live label={tr("search_mpiompy")} value={search} onChange={setSearch}/>
{mpiompyFiltres.map((pr:any)=>(<Ligne key={pr.id} actions={isAdmin?<span className="flex gap-1"><button onClick={()=>{setProdForm({...pr});setShowForm("producteur")}} className="text-blue-600 text-sm">{tr("btn_modifier")}</button><button onClick={()=>delProd(pr.id)} className="text-red-600 text-sm">{tr("btn_supprimer")}</button></span>:null}><b>{pr.code} - {pr.nom}</b> • {pr.village} • {pr.tel}<br/><span className="text-sm">{pr.coop} • {vachesVisibles.filter((v:any)=>v.producteurId===pr.id).length} omby • {pr.distance} km • <a className="text-blue-600" href={`https://www.openstreetmap.org/?mlat=${pr.lat}&mlon=${pr.lng}#map=13/${pr.lat}/${pr.lng}`} target="_blank" rel="noreferrer">Sarintany</a></span></Ligne>))}
</div>)}

{page==="omby"&&(<div><div className="flex justify-between items-center mb-3 flex-wrap gap-2"><h2 className="text-xl font-bold">{tr("titre_omby")} ({ombyFiltres.length})</h2><Btn onClick={()=>{setVacheForm({...emptyVache,producteurId:eleveurEffectif==="TOUS"?"p1":eleveurEffectif});setShowForm("vache")}}>{tr("btn_ajouter_vache")}</Btn></div>
<Input live label={tr("search_omby")} value={search} onChange={setSearch}/>
{ombyFiltres.map((v:any)=>(<Ligne key={v.id} actions={<span className="flex gap-1"><button onClick={()=>{setVacheForm({...v});setShowForm("vache")}} className="text-blue-600 text-sm">{tr("btn_modifier")}</button>{isAdmin&&<button onClick={()=>delVache(v.id)} className="text-red-600 text-sm">{tr("btn_supprimer")}</button>}</span>}><b>{v.code} - {v.nom}</b> • {codeEleveur(v.producteurId)} {nomEleveur(v.producteurId)} • {v.race} • {v.statut} • {v.prod} L/andro<br/><span className="text-sm">NEC {v.nec} • Lanja {v.poids} kg • CCS {v.ccs} • Aretina {v.derniereMaladie||"—"} • Fitsaboana {v.traitement||"—"} • Fiandrasana {v.tempsAttente} andro • Ronono 305 : {v.lait305} L</span></Ligne>))}
</div>)}

{page==="ronono"&&(<div><div className="flex justify-between items-center mb-3 flex-wrap gap-2"><h2 className="text-xl font-bold">{tr("titre_lait")} ({collectesVisibles.length}) - Total : {fmt(totalSemaine)} L</h2><div className="flex gap-2">{pending>0&&<Btn color="bg-yellow-500 !text-black" onClick={sync}>{tr("btn_sync")} ({pending})</Btn>}<Btn onClick={()=>{setCollecteForm({...collecteForm,producteurId:eleveurEffectif==="TOUS"?"p1":eleveurEffectif});setShowForm("collecte")}}>{tr("btn_ajouter_lait")}</Btn></div></div>
{[...collectesVisibles].sort((a:any,b:any)=>String(b.date).localeCompare(String(a.date))).map((c:any)=>(<Ligne key={c.id} actions={isAdmin?<button onClick={()=>delCollecte(c.id)} className="text-red-600 text-sm">{tr("btn_supprimer")}</button>:null}><b>{c.date}</b> • {codeEleveur(c.producteurId)} {nomEleveur(c.producteurId)} • {Number(c.matin||0)+Number(c.soir||0)} L (Maraina {c.matin} + Hariva {c.soir}) • {c.qualite} • {c.accepte}{c.pending?" • ⏳ Miandry":""}{c.commentaire?` • ${c.commentaire}`:""}</Ligne>))}
</div>)}

{page==="fandoavam-bola"&&(<div><h2 className="text-xl font-bold mb-3">{tr("titre_paiement")}</h2>
<p className="text-sm bg-[#D8F3DC] p-3 rounded-xl">{tr("pay_seulement_abonnement")}</p>
<div className="bg-white rounded-xl shadow p-4 mt-4"><h3 className="font-bold">⭐ {lang==="mg"?"Tolotra — Basique / Pro":"Offre — Basique / Pro"}</h3><p className="text-sm mt-1">{lang==="mg"?"Tolotra ankehitriny ho an'ny mpiompy voafidy :":"Offre actuelle de l'éleveur sélectionné :"} <b>{compteEleveur?.offre==="pro"?"⭐ Pro":"Basique"}</b> — {compteEleveur?.code} {compteEleveur?.nom}</p><div className="grid md:grid-cols-2 gap-2 mt-2"><button onClick={()=>setComptes(comptes.map((x:any)=>x.id===compteEleveur.id?{...x,offre:"basique"}:x))} className={"border rounded-xl p-3 text-left "+(compteEleveur?.offre!=="pro"?"bg-[#1B4332] text-white":"bg-white")}><b>Basique</b><br/><span className="text-sm">{lang==="mg"?"3 000 Ar / omby na omby vavy voasoratra / volana — fitsapana maimaim-poana 15 andro (admin no mampiharo).":"3 000 Ar / vache ou génisse enregistrée / mois — essai gratuit 15 jours (activé par l'admin)."}</span></button><button onClick={()=>setComptes(comptes.map((x:any)=>x.id===compteEleveur.id?{...x,offre:"pro"}:x))} className={"border rounded-xl p-3 text-left "+(compteEleveur?.offre==="pro"?"bg-[#1B4332] text-white":"bg-white")}><b>⭐ Pro</b><br/><span className="text-sm">{lang==="mg"?"Basique + kajy sakafo — + 5 000 Ar / volana fanampiny, tsy misy fitsapana maimaim-poana.":"Basique + calcul de ration — + 5 000 Ar / mois supplémentaires, sans essai gratuit."}</span></button></div><p className="text-sm mt-2">{lang==="mg"?"Kajy :":"Calcul :"} {vachesVisibles.length} × 3 000 Ar = <b>{fmt(vachesVisibles.length*PRIX_PAR_VACHE)} Ar</b>{compteEleveur?.offre==="pro"&&<> + 5 000 Ar (Pro) </>} → <b>{fmt(montantAbonnement)} Ar / {lang==="mg"?"volana":"mois"}</b></p></div>
<div className="bg-white rounded-xl shadow p-4 mt-4"><h3 className="font-bold">{tr("pay_titre")} ({lang==="mg"?"tsy afangaro amin'ny fandoavam-bola mpiompy":"ne pas confondre avec les paiements éleveurs"})</h3><p className="text-sm mt-1">{tr("pay_montant")} <b>{fmt(montantAbonnement)} Ar / {lang==="mg"?"volana":"mois"}</b> • {tr("compte_paye_jusqua")} : <b>{compteActuel.payeJusqua||"—"}</b></p><div className="flex gap-2 mt-2"><Btn onClick={()=>{setPayForm({...payForm,montant:montantAbonnement});setShowForm("paiement")}}>{tr("header_payer")} / {lang==="mg"?"Havaozy":"Renouveler"} {fmt(montantAbonnement)} Ar</Btn></div></div>
<div className="bg-white rounded-xl shadow p-4 mt-4"><h3 className="font-bold">Tantaran'ny fandoavam-bola / Historique des paiements</h3>{db.paiements.length===0&&<p className="text-sm text-gray-500">{tr("compte_aucun")}</p>}{db.paiements.map((x:any)=>(<p key={x.id} className="text-sm py-1 border-b">{x.date} • {x.eleveurId?nomEleveur(x.eleveurId):tr("pay_titre")} • {fmt(x.montant)} Ar • {x.operateur||""} {x.code||""} • {x.statut||""}</p>))}</div>
</div>)}


{page==="finances"&&(<div><div className="flex justify-between items-center mb-3 flex-wrap gap-2"><h2 className="text-xl font-bold">{tr("titre_finances")}</h2><Btn onClick={()=>{setFinForm({type:"Recette",categorie:"lait",date:today(),quantite:1,unite:"L",prixUnitaire:1500,designation:"",eleveurId:eleveurEffectif==="TOUS"?"p1":eleveurEffectif});setShowForm("finance")}}>{tr("fin_ajouter")}</Btn></div>
<div className="grid grid-cols-3 gap-3"><Card label={tr("fin_recettes")} val={`${fmt(finRecettes)} Ar`}/><Card label={tr("fin_depenses")} val={`${fmt(finDepenses)} Ar`}/><Card label={tr("fin_benefice")} val={`${fmt(finBenefice)} Ar`} sub={finBenefice>=0?"✅ "+tr("fin_rentable"):"⚠️ "+tr("fin_deficit")}/></div>
<div className="bg-white rounded-xl shadow p-4"><h2 className="font-bold mb-2">{tr("fin_barres")}</h2><BarChart groups={finMois()}/></div>
<div className="bg-white rounded-xl shadow p-4"><h2 className="font-bold mb-2">{tr("fin_type")}</h2><SelectStable label={tr("fin_type")} value={finFiltre} onChange={setFinFiltre} options={[{value:"Toutes",label:"Toutes / Daholo"},{value:"Recette",label:tr("fin_recette")},{value:"Depense",label:tr("fin_depense")}]} /></div>
{financesVisibles.filter((f:any)=>finFiltre==="Toutes"||f.type===finFiltre).sort((a:any,b:any)=>String(b.date).localeCompare(String(a.date))).map((f:any)=>(<Ligne key={f.id} actions={isAdmin?<button onClick={()=>delFinance(f.id)} className="text-red-600 text-sm">{tr("btn_supprimer")}</button>:null}><b>{f.date}</b> • {codeEleveur(f.eleveurId)} {nomEleveur(f.eleveurId)} • {f.type==="Recette"?"🟢":"🔴"} {tr("fin_cat_"+f.categorie)} - {f.designation}<br/><span className="text-sm">{f.quantite} {f.unite} × {fmt(f.prixUnitaire)} Ar = <b>{fmt(f.montant)} Ar</b></span></Ligne>))}
{financesVisibles.length===0&&<p className="text-sm text-gray-500">{tr("fin_aucune")}</p>}
</div>)}

{page==="fahasalamana"&&(<div><div className="flex justify-between items-center mb-3 flex-wrap gap-2"><h2 className="text-xl font-bold">{tr("titre_sante")}</h2><Btn onClick={()=>{setSoinForm({vacheId:"v1",date:today(),type:"Biccharcoli",produit:"Biccharcoli",veto:"",rappel:addDays(today(),365),cout:15000,statut:"Atao",remarque:""});setShowForm("soin")}}>{tr("btn_ajouter_soin")}</Btn></div>
<p className="text-sm bg-[#D8F3DC] p-2 rounded-xl mb-3">{lang==="mg"?"Madagascar : vaksiny tokana - ":"Madagascar : vaccin unique - "}<b>Biccharcoli</b>{lang==="mg"?", indray mandeha isan-taona + rappel 1 volana aoriana. Hajao fotoana fiandrasana ronono.":", une fois par an + rappel 1 mois après. Respectez le temps d'attente lait."}</p>
{db.soins.filter((s:any)=>vachesIdsVisibles.has(s.vacheId)).map((s:any)=>(<Ligne key={s.id} actions={<span className="text-sm">{s.statut}</span>}><b>{s.date}</b> • {nomVache(s.vacheId)} • {s.type} - {s.produit} • Véto {s.veto||"—"} • Rappel {s.rappel} • {fmt(s.cout)} Ar • {s.remarque||""}</Ligne>))}
</div>)}

{page==="fananahana"&&(<div>
<div className="bg-white rounded-xl shadow p-4 mb-4"><h2 className="font-bold mb-2">➕ {tr("btn_creer_programme")} {lang==="mg"?"(IA → DG → Tarissement → Fiterahana)":"(IA → DG → Tarissement → Vêlage)"}</h2>
<SelectStable label={lang==="mg"?"Omby":"Vache"} value={progForm.vacheId} onChange={(v:string)=>setProgForm({...progForm,vacheId:v})} options={vacheOptions}/>
<Input label={lang==="mg"?"Daty IA/Fampanarahana":"Date IA/Saillie"} type="date" value={progForm.dateRef} onChange={(v:string)=>setProgForm({...progForm,dateRef:v})}/>
<p className="text-sm text-gray-600">{lang==="mg"?"Raha fampanarahana, fiterahana vinavinaina - ":"Si suivi, vêlage prévu - "}{addDays(progForm.dateRef||today(),280)}{lang==="mg"?" • Ohatra IA 25/11/26 - fanaraha-maso mandeha ho azy.":" • Exemple IA 25/11/26 - suivi automatique."}</p>
<div className="mt-2"><Btn onClick={genererProgramme}>{tr("btn_creer_programme")}</Btn></div></div>
<div className="flex justify-between items-center mb-3 flex-wrap gap-2"><h2 className="text-xl font-bold">{tr("titre_repro")}</h2><div className="flex gap-2"><Btn onClick={()=>{setReproForm({vacheId:"v1",date:today(),type:"IA",detail:"",veto:"",velagePrevu:"",velageReel:"",veauNom:"",veauSexe:"",statut:"Bevohoka"});setShowForm("repro")}}>{tr("btn_ajouter_repro")}</Btn><Btn color="bg-white !text-[#1B4332]" onClick={()=>{setActeForm({vacheId:"v1",date:today(),type:"IA",libelle:"",categorie:"Fananahana",note:"",datePrevue:today(),fenetreFin:today()});setShowForm("acte")}}>{tr("btn_ajouter_acte")}</Btn></div></div>
{db.repros.filter((r:any)=>vachesIdsVisibles.has(r.vacheId)).map((r:any)=>(<Ligne key={r.id} actions={<span className="text-sm">{r.statut}</span>}><b>{r.date}</b> • {nomVache(r.vacheId)} • {r.type} - {r.detail||""} • {lang==="mg"?"Fiterahana vinavinaina :":"Vêlage prévu :"} {r.velagePrevu||"—"}</Ligne>))}
<h2 className="text-xl font-bold mt-4 mb-2">{tr("titre_taches")} ({actesAFaire.length})</h2>
{actesAFaire.map((a:any)=>(<Ligne key={a.id} actions={<span className="flex gap-1"><button onClick={()=>{if(a.type==="IA"){setActeRetour(a)}else{faireActe(a)}}} className="bg-green-600 text-white px-2 py-0.5 rounded-full text-xs">{tr("btn_fait")}</button><button onClick={()=>reporterActe(a,1)} className="bg-yellow-500 px-2 py-0.5 rounded-full text-xs">{tr("btn_report1")}</button><button onClick={()=>reporterActe(a,7)} className="bg-yellow-500 px-2 py-0.5 rounded-full text-xs">{tr("btn_report7")}</button></span>}><b>{a.datePrevue||a.date}</b> • {nomVache(a.vacheId)} • {a.libelle}{a.fenetreFin!==a.datePrevue&&<> → {a.fenetreFin}</>} • {a.categorie}</Ligne>))}
</div>)}

{page==="sakafo"&&(<div><div className="flex justify-between items-center mb-3 flex-wrap gap-2"><h2 className="text-xl font-bold">{tr("titre_alim")}</h2><Btn onClick={()=>{setAlimForm({nom:"",type:"Concentré",stock:0,minimum:0,prix:0});setShowForm("aliment")}}>{tr("btn_ajouter_alim")}</Btn></div>
<div className="bg-white rounded-xl shadow p-4 mt-4"><h3 className="font-bold">{lang==="mg"?"📦 Fisian'ny sakafo (disponibilité) — fourrage, concentré, minéral":"📦 Disponibilité des aliments — fourrage, concentré, minéral"}</h3>
<div className="flex gap-2 flex-wrap mt-2"><button onClick={()=>delAlimType("Fourrage")} className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs">🗑️ {lang==="mg"?"Fafao ny fourrage rehetra":"Effacer tous les fourrages"}</button><button onClick={()=>delAlimType("Concentré")} className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs">🗑️ {lang==="mg"?"Fafao ny concentré rehetra":"Effacer tous les concentrés"}</button><button onClick={()=>delAlimType("Minéral")} className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs">🗑️ {lang==="mg"?"Fafao ny minéral rehetra":"Effacer tous les minéraux"}</button><button onClick={()=>delAlimType("TOUS")} className="bg-red-600 text-white px-2 py-1 rounded-full text-xs">🗑️ {lang==="mg"?"Fafao daholo":"Tout effacer"}</button></div>
<table className="w-full text-sm mt-2"><thead><tr className="bg-[#1B4332] text-white"><th className="p-2 text-left">{lang==="mg"?"Sakafo":"Aliment"}</th><th className="p-2">{lang==="mg"?"Karazana":"Type"}</th><th className="p-2">{lang==="mg"?"Misy (kg)":"Disponible (kg)"}</th><th className="p-2">{lang==="mg"?"Farany ambany (kg)":"Minimum (kg)"}</th><th className="p-2">{lang==="mg"?"Vidy (Ar/kg)":"Prix (Ar/kg)"}</th><th className="p-2">{lang==="mg"?"Hetsika":"Actions"}</th></tr></thead><tbody>{db.aliments.map((a:any)=>(<tr key={a.id} className="border-t"><td className="p-2"><b>{a.nom}</b>{Number(a.stock||0)<=Number(a.minimum||0)&&<span className="text-red-600 font-bold">{lang==="mg"?" - TOKONY HANAFATRA":" - À COMMANDER"}</span>}</td><td className="p-2 text-center">{a.type}</td><td className="p-2 text-center">{a.stock}</td><td className="p-2 text-center">{a.minimum}</td><td className="p-2 text-center">{fmt(a.prix)}</td><td className="p-2 text-center"><button onClick={()=>{setAlimForm({...a});setShowForm("aliment")}} className="text-blue-600 text-sm">✏️ {lang==="mg"?"Ovay":"Modifier"}</button> <button onClick={()=>delAlim(a.id)} className="text-red-600 text-sm">🗑️ {lang==="mg"?"Fafao":"Effacer"}</button></td></tr>))}</tbody></table>
{db.aliments.length===0&&<p className="text-sm text-gray-500 mt-2">{lang==="mg"?"Tsy misy sakafo voarakitra — ampiasao ny bokotra + Aliment eo ambony.":"Aucun aliment enregistré — utilisez le bouton + Aliment ci-dessus."}</p>}
</div>
<div className="bg-white rounded-xl shadow p-4 mt-4"><h3 className="font-bold">🌾 {lang==="mg"?"Habe omena ny omby (isaky ny omby / andro)":"Quantité donnée aux vaches (par vache / jour)"}</h3>
<div className="flex gap-2 flex-wrap mt-2"><button onClick={()=>{if(!confirm(lang==="mg"?"Hafafana tokoa ve ny habe omena ny omby rehetra (0 kg) ?":"Effacer toutes les quantités données aux vaches (0 kg) ?"))return;setDb({...db,vaches:db.vaches.map((v:any)=>vachesIdsVisibles.has(v.id)?{...v,fourrageJour:0,concentreJour:0,mineralJour:0}:v)});flash("🗑️ Habe voafafa")}} className="bg-red-600 text-white px-2 py-1 rounded-full text-xs">🗑️ {lang==="mg"?"Fafao daholo":"Tout effacer"}</button></div>
<table className="w-full text-sm mt-2"><thead><tr className="bg-[#1B4332] text-white"><th className="p-2 text-left">{lang==="mg"?"Omby":"Vache"}</th><th className="p-2">{lang==="mg"?"Fourrage omena (kg/andro)":"Fourrage donné (kg/j)"}</th><th className="p-2">{lang==="mg"?"Karazana concentré":"Type concentré"}</th><th className="p-2">{lang==="mg"?"Concentré omena (kg/andro)":"Concentré donné (kg/j)"}</th><th className="p-2">{lang==="mg"?"Minéral omena (kg/andro)":"Minéral donné (kg/j)"}</th><th className="p-2">{lang==="mg"?"Hetsika":"Actions"}</th></tr></thead><tbody>{vachesVisibles.map((v:any)=>(<tr key={v.id} className="border-t"><td className="p-2"><b>{v.code} {v.nom}</b></td><td className="p-2"><Input label="" type="number" value={v.fourrageJour??""} onChange={(val:string)=>setDb({...db,vaches:db.vaches.map((x:any)=>x.id===v.id?{...x,fourrageJour:Number(val)}:x)})}/></td><td className="p-2 text-center">{v.typeConcentre||"—"}</td><td className="p-2"><Input label="" type="number" value={v.concentreJour??""} onChange={(val:string)=>setDb({...db,vaches:db.vaches.map((x:any)=>x.id===v.id?{...x,concentreJour:Number(val)}:x)})}/></td><td className="p-2"><Input label="" type="number" value={v.mineralJour??""} onChange={(val:string)=>setDb({...db,vaches:db.vaches.map((x:any)=>x.id===v.id?{...x,mineralJour:Number(val)}:x)})}/></td><td className="p-2 text-center"><button onClick={()=>setDb({...db,vaches:db.vaches.map((x:any)=>x.id===v.id?{...x,fourrageJour:0,concentreJour:0,mineralJour:0}:x)})} className="text-red-600 text-sm">🗑️ {lang==="mg"?"Fafao":"Effacer"}</button></td></tr>))}</tbody></table>
</div>
</div>)}

{page==="ration"&&((isAdmin||compteEleveur?.offre==="pro")?(<div key={"ration-"+(rationForm.vacheId||"none")} className="bg-white rounded-xl shadow p-4 mt-4"><h3 className="font-bold">{lang==="mg"?"🧮 Kajin'ny sakafo — Filana isanandro sy ration (isaky ny omby / génisse)":"🧮 Calculateur de ration — Besoins journaliers et ration (par vache / génisse)"}</h3>
<SelectStable label={lang==="mg"?"Omby voasafidy":"Vache sélectionnée"} value={rationForm.vacheId||""} onChange={(v:string)=>{const cv=db.vaches.find((x:any)=>x.id===v);setRationForm({...rationForm,vacheId:v,poids:cv?.poids||450,lait:cv?.prod||0,nec:cv?.nec??rationForm.nec})}} options={vachesVisibles.map((v:any)=>({value:v.id,label:v.code+" "+v.nom+" ("+(v.prod||0)+" L/j)"}))}/>
<div className="grid md:grid-cols-3 gap-2"><Input label={lang==="mg"?"Lanja (kg)":"Poids (kg)"} type="number" value={rationForm.poids??""} onChange={(val:string)=>setRationForm({...rationForm,poids:Number(val)})}/><Input label={lang==="mg"?"Ronono (L/andro)":"Lait (L/jour)"} type="number" value={rationForm.lait??""} onChange={(val:string)=>setRationForm({...rationForm,lait:Number(val)})}/><SelectStable label={lang==="mg"?"Dingana":"Stade"} value={rationForm.stade||"lactation"} onChange={(v:string)=>setRationForm({...rationForm,stade:v})} options={[{value:"lactation",label:lang==="mg"?"Omby mamokatra ronono":"Lactation"},{value:"tarissement",label:lang==="mg"?"Omby natsahatra ronono":"Tarissement"},{value:"genisse",label:lang==="mg"?"Vatotr'omby vavy":"Génisse"}]}/></div>
<div className="grid md:grid-cols-2 gap-2 mt-2"><Input label={lang==="mg"?"NEC (naoty / état corporel, 1-5)":"NEC (note d'état corporel, 1-5)"} type="number" value={rationForm.nec??""} onChange={(val:string)=>setRationForm({...rationForm,nec:Number(val)})}/><Input label={lang==="mg"?"Laharana fiterahana (nombre de lactation)":"Numéro de lactation"} type="number" value={rationForm.lactation??""} onChange={(val:string)=>setRationForm({...rationForm,lactation:Number(val)})}/></div>
<p className="text-xs text-gray-500 mt-1">{lang==="mg"?"NEC < 2,5 : omby mahia → angovo fanampiny hamerenana ny vatana. Lactation 1-2 : mbola mitombo → fanampiny fitomboana.":"NEC < 2,5 : vache maigre → énergie en plus pour reprendre de l'état. Lactations 1-2 : encore en croissance → supplément croissance."}</p>
<h4 className="font-bold mt-4 mb-1">{lang==="mg"?"🌾 Fourrage voasafidy":"🌾 Fourrages choisis"}</h4><div className="flex gap-2 flex-wrap">{ALIMENTS_REF.filter((x:any)=>x.cat==="fourrage").map((f:any)=>(<label key={f.nom} className={"border rounded-full px-2 py-1 text-xs cursor-pointer "+(rationForm.fourrages.includes(f.nom)?"bg-[#1B4332] text-white":"bg-white")}><input type="checkbox" className="mr-1" checked={rationForm.fourrages.includes(f.nom)} onChange={()=>setRationForm({...rationForm,fourrages:rationForm.fourrages.includes(f.nom)?rationForm.fourrages.filter((n:string)=>n!==f.nom):[...rationForm.fourrages,f.nom]})}/>{f.nom}</label>))}</div>
<h4 className="font-bold mt-4 mb-1">{lang==="mg"?"🥜 Concentré voasafidy":"🥜 Concentrés choisis"}</h4><div className="flex gap-2 flex-wrap">{ALIMENTS_REF.filter((x:any)=>x.cat==="concentre").map((f:any)=>(<label key={f.nom} className={"border rounded-full px-2 py-1 text-xs cursor-pointer "+(rationForm.concentres.includes(f.nom)?"bg-[#1B4332] text-white":"bg-white")}><input type="checkbox" className="mr-1" checked={rationForm.concentres.includes(f.nom)} onChange={()=>setRationForm({...rationForm,concentres:rationForm.concentres.includes(f.nom)?rationForm.concentres.filter((n:string)=>n!==f.nom):[...rationForm.concentres,f.nom]})}/>{f.nom}</label>))}</div>
<h4 className="font-bold mt-4 mb-1">{lang==="mg"?"💰 Vidiny + Farany ambany / ambony ny sakafo voasafidy":"💰 Prix + Min / Max des aliments choisis"}</h4><p className="text-xs text-gray-500 mb-1">{lang==="mg"?"Min / Max amin'ny kg vaovao isaky ny omby / andro. Raha banga = ny Solveur no misafidy malalaka. Ny Min no miantoka fa hiseho ao anaty ration ilay sakafo.":"Min / Max en kg frais par vache et par jour. Vide = le Solveur choisit librement. Le Min garantit que l'aliment apparaît dans la ration."}</p><div className="grid md:grid-cols-3 gap-2">{[...rationForm.fourrages,...rationForm.concentres].map((n:string)=>(<div key={n} className="border rounded-xl p-2 bg-white"><p className="font-bold text-sm mb-1">{n}</p><Input label={lang==="mg"?"Vidiny (Ar/kg)":"Prix (Ar/kg)"} type="number" value={rationForm.prix?.[n]??PRIX_DEFAUT[n]??""} onChange={(val:string)=>setRationForm({...rationForm,prix:{...rationForm.prix,[n]:Number(val)}})}/><div className="grid grid-cols-2 gap-2 mt-1"><Input label={lang==="mg"?"Farany ambany / Min (kg)":"Min (kg)"} type="number" value={rationForm.qmin?.[n]??""} onChange={(val:string)=>setRationForm({...rationForm,qmin:{...rationForm.qmin,[n]:val}})}/><Input label={lang==="mg"?"Farany ambony / Max (kg)":"Max (kg)"} type="number" value={rationForm.qmax?.[n]??""} onChange={(val:string)=>setRationForm({...rationForm,qmax:{...rationForm.qmax,[n]:val}})}/></div></div>))}</div>
<h4 className="font-bold mt-4 mb-1">{lang==="mg"?"📋 Filana isanandro (besoins journaliers)":"📋 Besoins journaliers"}</h4>
<table className="w-full text-sm bg-white rounded-xl overflow-hidden"><thead><tr className="bg-[#1B4332] text-white"><th className="p-1 text-left">{lang==="mg"?"Antony":"Poste"}</th><th className="p-1">UFL</th><th className="p-1">PDI (g)</th><th className="p-1">Ca (g)</th><th className="p-1">P (g)</th></tr></thead><tbody>
<tr className="border-t"><td className="p-1">{lang==="mg"?"Fikojakojana":"Entretien"}</td><td className="p-1 text-center">{rRation.detail.ent.ufl.toFixed(2)}</td><td className="p-1 text-center">{Math.round(rRation.detail.ent.pdi)}</td><td className="p-1 text-center">{Math.round(rRation.detail.ent.ca)}</td><td className="p-1 text-center">{Math.round(rRation.detail.ent.p)}</td></tr>
<tr className="border-t"><td className="p-1">{lang==="mg"?"Ronono":"Lait"} ({rationForm.lait??0} L)</td><td className="p-1 text-center">{rRation.detail.lait.ufl.toFixed(2)}</td><td className="p-1 text-center">{Math.round(rRation.detail.lait.pdi)}</td><td className="p-1 text-center">{Math.round(rRation.detail.lait.ca)}</td><td className="p-1 text-center">{Math.round(rRation.detail.lait.p)}</td></tr>
<tr className="border-t"><td className="p-1">{lang==="mg"?"Fitomboana":"Croissance"} ({lang==="mg"?"lactation":"lactation"} {rationForm.stade==="genisse"?"0":(rationForm.lactation??"")})</td><td className="p-1 text-center">{rRation.detail.cro.ufl.toFixed(2)}</td><td className="p-1 text-center">{Math.round(rRation.detail.cro.pdi)}</td><td className="p-1 text-center">{Math.round(rRation.detail.cro.ca)}</td><td className="p-1 text-center">{Math.round(rRation.detail.cro.p)}</td></tr>
<tr className="border-t"><td className="p-1">{lang==="mg"?"Famerenana NEC":"Reprise d'état (NEC)"} ({rationForm.nec??"—"})</td><td className="p-1 text-center">{rRation.detail.nec.ufl.toFixed(2)}</td><td className="p-1 text-center">{Math.round(rRation.detail.nec.pdi)}</td><td className="p-1 text-center">{Math.round(rRation.detail.nec.ca)}</td><td className="p-1 text-center">{Math.round(rRation.detail.nec.p)}</td></tr>
<tr className="border-t font-bold bg-[#D8F3DC]"><td className="p-1">{lang==="mg"?"Filana tanteraka":"Total besoins"}</td><td className="p-1 text-center">{rRation.besoins.ufl.toFixed(2)}</td><td className="p-1 text-center">{Math.round(rRation.besoins.pdi)}</td><td className="p-1 text-center">{Math.round(rRation.besoins.ca)}</td><td className="p-1 text-center">{Math.round(rRation.besoins.p)}</td></tr>
<tr className="border-t"><td className="p-1">{lang==="mg"?"Omena (apports ration)":"Apports de la ration"}</td><td className="p-1 text-center">{rRation.apports.ufl.toFixed(2)}</td><td className="p-1 text-center">{Math.round(rRation.apports.pdi)}</td><td className="p-1 text-center">{Math.round(rRation.apports.ca)}</td><td className="p-1 text-center">{Math.round(rRation.apports.p)}</td></tr>
<tr className="border-t font-bold"><td className="p-1">{lang==="mg"?"Tahan'ny fandrakofana":"Couverture"}</td><td className="p-1 text-center">{Math.round(rRation.apports.ufl/rRation.besoins.ufl*100)} %</td><td className="p-1 text-center">{Math.round(rRation.apports.pdi/rRation.besoins.pdi*100)} %</td><td className="p-1 text-center">{Math.round(rRation.apports.ca/rRation.besoins.ca*100)} %</td><td className="p-1 text-center">{Math.round(rRation.apports.p/rRation.besoins.p*100)} %</td></tr>
</tbody></table>
<p className="text-xs text-gray-500 mt-1">{lang==="mg"?"Zavatra maina hohanina (MS) :":"Matière sèche ingérée (MS) :"} {rRation.msiUtilisee.toFixed(1)} / {rRation.msiMax.toFixed(1)} kg MS</p>
<h4 className="font-bold mt-4 mb-1">{lang==="mg"?"📋 Ration ho an'ny omby voasafidy (ilay kajiana etsy ambony)":"📋 Ration pour la vache sélectionnée (celle calculée ci-dessus)"}</h4>
<table className="w-full text-xs bg-white rounded-xl overflow-hidden"><thead><tr className="bg-[#1B4332] text-white"><th className="p-1 text-left">{lang==="mg"?"Omby":"Vache"}</th><th className="p-1">{lang==="mg"?"Ronono (L/andro)":"Lait (L/j)"}</th><th className="p-1">{lang==="mg"?"Fourrage (kg)":"Fourrage (kg)"}</th><th className="p-1">{lang==="mg"?"Concentré (kg)":"Concentré (kg)"}</th><th className="p-1">{lang==="mg"?"Vidin'ny ration (Ar/andro)":"Coût ration (Ar/jour)"}</th></tr></thead><tbody><tr className="border-t"><td className="p-1">{(db.vaches.find((x:any)=>x.id===rationForm.vacheId)||vachesVisibles[0]||{}).code} {(db.vaches.find((x:any)=>x.id===rationForm.vacheId)||vachesVisibles[0]||{}).nom}</td><td className="p-1 text-center">{rationForm.lait??""}</td><td className="p-1 text-center">{rRation.kgF.toFixed(1)}</td><td className="p-1 text-center">{rRation.kgC.toFixed(1)}</td><td className="p-1 text-center font-bold">{fmt(rRation.coutTotal)}</td></tr></tbody></table>
<p className="text-xs text-gray-500 mt-1">{lang==="mg"?"Ration kajiana ho an'ny omby voasafidy etsy ambony ihany, amin'ny sakafo voasafidy sy ny vidy nampidirinao.":"Ration calculée uniquement pour la vache sélectionnée ci-dessus, avec les aliments choisis et les prix saisis."}</p>
<h4 className="font-bold mt-4 mb-1">{lang==="mg"?"📋 Antsipirian'ny ration (kg vaovao / andro)":"📋 Détail de la ration (kg frais / jour)"}</h4><table className="w-full text-sm"><tbody>{rRation.compoF.map((f:any)=>(<tr key={f.nom} className="border-t"><td className="p-1">{f.nom} (fourrage)</td><td className="p-1 text-center">{f.kg.toFixed(1)} kg</td><td className="p-1 text-center">{fmt(f.kg*f.prix)} Ar</td></tr>))}{rRation.compoC.map((c:any)=>(<tr key={c.nom} className="border-t"><td className="p-1">{c.nom} (concentré)</td><td className="p-1 text-center">{c.kg.toFixed(1)} kg</td><td className="p-1 text-center">{fmt(c.kg*c.prix)} Ar</td></tr>))}</tbody></table>
<h4 className="font-bold mt-4 mb-1">{lang==="mg"?"📋 Sandan'ny sakafo (isaky ny kg MS) — Madagascar":"📋 Valeurs des aliments (par kg MS) — Madagascar"}</h4>
<table className="w-full text-xs bg-white rounded-xl overflow-hidden"><thead><tr className="bg-[#1B4332] text-white"><th className="p-1 text-left">{lang==="mg"?"Sakafo":"Aliment"}</th><th className="p-1">{lang==="mg"?"Karazana":"Type"}</th><th className="p-1">MS %</th><th className="p-1">UFL</th><th className="p-1">PDI (g)</th><th className="p-1">Ca (g)</th><th className="p-1">P (g)</th></tr></thead><tbody>{ALIMENTS_REF.map((a:any)=>(<tr key={a.nom} className="border-t"><td className="p-1">{a.nom}</td><td className="p-1 text-center">{a.cat}</td><td className="p-1 text-center">{a.ms}</td><td className="p-1 text-center">{a.ufl}</td><td className="p-1 text-center">{a.pdi}</td><td className="p-1 text-center">{a.ca}</td><td className="p-1 text-center">{a.p}</td></tr>))}</tbody></table>
</div>):(<div className="bg-white rounded-xl shadow p-4"><h2 className="text-xl font-bold">{lang==="mg"?"🧮 Kajin'ny sakafo — Tolotra Pro":"🧮 Calcul de ration — Offre Pro"}</h2><p className="text-sm mt-2">{lang==="mg"?"Ny kajin'ny sakafo dia anisan'ny tolorta Pro ihany. Tolotra ankehitriny : Basique (3 000 Ar / omby / volana). Mifamadika amin'ny Pro : + 5 000 Ar / volana, tsy misy fitsapana maimaim-poana.":"Le calcul de ration est réservé à l'offre Pro. Offre actuelle : Basique (3 000 Ar / vache / mois). Passer à l'offre Pro : + 5 000 Ar / mois, sans essai gratuit."}</p><div className="flex gap-2 mt-3 flex-wrap"><Btn onClick={()=>setComptes(comptes.map((x:any)=>x.id===compteEleveur.id?{...x,offre:"pro"}:x))}>⭐ {lang==="mg"?"Mifamadika amin'ny Pro":"Passer à l'offre Pro"}</Btn><Btn onClick={()=>setPage("fandoavam-bola")} color="bg-white text-[#1B4332] border">{lang==="mg"?"Jereo ny Famandrihana":"Voir l'abonnement"}</Btn></div></div>))}
{page==="fikirana"&&(<div className="space-y-4"><h2 className="text-xl font-bold">{tr("titre_params")}</h2>
<div className="bg-white rounded-xl shadow p-4"><h3 className="font-bold mb-2">{lang==="mg"?"Vidy / litatra (Ar)":"Prix / litre (Ar)"}</h3><Input label={lang==="mg"?"Vidy / litatra (Ar)":"Prix / litre (Ar)"} type="number" value={db.prixLitre} onChange={(v:string)=>setDb({...db,prixLitre:Number(v)})}/><p className="text-sm text-gray-500">{tr("dash_abonnement")} : {fmt(montantAbonnement)} Ar / {lang==="mg"?"volana":"mois"} ({PRIX_PAR_VACHE} Ar / omby / {lang==="mg"?"volana":"mois"})</p></div>
<div className="bg-white rounded-xl shadow p-4"><h3 className="font-bold mb-2">👤 {tr("profil_titre")}</h3><p className="text-sm">{tr("profil_nom")} : <b>{nomCompteAffiche}</b> • {tr("profil_tel")} : <b>{compteActuel.tel}</b> • {statutLabel}</p><div className="mt-2"><Btn onClick={()=>{setProfilForm({nom:compteActuel.nom,tel:compteActuel.tel,role:compteActuel.role,mdp:""});setShowForm("profil")}}>{tr("btn_modifier")} {tr("profil_titre")}</Btn></div></div>
<div className="bg-white rounded-xl shadow p-4"><h3 className="font-bold mb-2">💾 Angona / Données</h3><div className="flex gap-2 flex-wrap"><Btn onClick={exportJSON}>Alefaso JSON / Exporter JSON</Btn><label className="bg-white border px-4 py-2 rounded-full font-bold text-sm cursor-pointer">Ampidiro JSON / Importer JSON<input type="file" accept=".json" className="hidden" onChange={importJSON}/></label>{isAdmin&&<Btn color="bg-red-600" onClick={resetData}>Averina ny angona / Réinitialiser</Btn>}</div></div>
</div>)}

{page==="kaonty"&&(<div className="space-y-4">
{!isAdmin&&<div className="bg-white rounded-xl shadow p-4"><p className="text-sm">{tr("compte_admin_only")}</p></div>}
{isAdmin&&(<div>
<div className="flex justify-between items-center mb-3 flex-wrap gap-2"><h2 className="text-xl font-bold">{tr("compte_titre")} ({comptes.length})</h2><Btn onClick={()=>{setCompteForm({code:"",nom:"",tel:"",motDePasse:"",role:"Mpiompy",producteurId:"p1"});setShowForm("compte")}}>{tr("compte_nouveau")}</Btn></div>
{paiementsAttente.length>0&&<div className="bg-[#FEF3C7] rounded-xl shadow p-4 mb-4"><h3 className="font-bold">{tr("compte_paiements_attente")} ({paiementsAttente.length})</h3>{paiementsAttente.map((x:any)=>(<div key={x.id} className="flex justify-between gap-2 text-sm py-1 border-b"><span><b>{x.date}</b> • {x.compteId?(comptes.find((c:any)=>c.id===x.compteId)?.nom||"")+" ("+(comptes.find((c:any)=>c.id===x.compteId)?.code||"")+")":nomEleveur(x.eleveurId)} • {fmt(x.montant)} Ar • {x.operateur} {x.code}</span><button onClick={()=>adminValiderPaiementRec(x)} className="bg-green-600 text-white px-2 py-0.5 rounded-full text-xs">{tr("compte_valider")}</button></div>))}</div>}
{comptes.map((c:any)=>{
  const jr=c.statut==="Mavita"&&c.payeJusqua?Math.max(0,Math.ceil((new Date(c.payeJusqua).getTime()-new Date(today()).getTime())/86400000)):c.statut==="Fitsapana"&&c.essaiFin?Math.max(0,Math.ceil((new Date(c.essaiFin).getTime()-new Date(today()).getTime())/86400000)):0
  return (<div key={c.id} className="bg-white rounded-xl shadow p-3 mb-2"><div className="flex justify-between gap-2 flex-wrap"><div><b>{c.code} - {c.code==="ADMIN"?(lang==="mg"?"Ekipa ONILAIT":"Equipe ONILAIT"):c.nom}</b> • {c.role==="Admin"?tr("statut_admin"):tr("login_role")+": Mpiompy / Éleveur"} • {c.tel}<br/><span className="text-sm">{tr("compte_statut")} : <b>{statutCompte(c.statut)}</b>{c.statut==="Fitsapana"&&<> • {tr("compte_essai_fin")} : {c.essaiFin} ({jr} {tr("compte_jours")})</>}{c.statut==="Mavita"&&<> • {tr("compte_paye_jusqua")} : {c.payeJusqua} ({jr} {tr("compte_jours")})</>}{c.producteurId!=="TOUS"&&<> • {tr("compte_prod")} : {codeEleveur(c.producteurId)} {nomEleveur(c.producteurId)}</>}</span>{c.demande&&<div className="text-sm text-red-600 font-bold">{tr("compte_demande")}</div>}</div><div className="flex gap-1 flex-wrap self-center">
  {c.role!=="Admin"&&c.statut!=="Fitsapana"&&<button onClick={()=>adminActiverEssai(c)} className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs">{tr("compte_activer_essai")}</button>}
  {c.role!=="Admin"&&<button onClick={()=>adminValiderPaiement(c)} className="bg-green-600 text-white px-2 py-1 rounded-full text-xs">{tr("compte_valider")}</button>}
  {c.statut!=="Tapaka"&&c.code!=="ADMIN"&&<button onClick={()=>adminSuspendre(c)} className="bg-red-600 text-white px-2 py-1 rounded-full text-xs">{tr("compte_suspendre")}</button>}
  {c.statut==="Tapaka"&&<button onClick={()=>adminReactiver(c)} className="bg-yellow-500 px-2 py-1 rounded-full text-xs">{tr("compte_reactiver")}</button>}
  {c.code!=="ADMIN"&&<button onClick={()=>adminSupprimerCompte(c)} className="text-red-600 text-sm">{tr("compte_supprimer")}</button>}
  </div></div></div>)
})}
</div>)}
</div>)}
</main>

{showForm==="producteur"&&(
<Modal onClose={()=>setShowForm(null)} key={"prod-"+(prodForm.id||"new")} title={lang==="mg"?"Mpiompy":"Éleveur"}>
<Input label={lang==="mg"?"Anarana feno":"Nom complet"} value={prodForm.nom||""} onChange={(v:string)=>setProdForm({...prodForm,nom:v})}/>
<Input label={lang==="mg"?"Tanàna / Fokontany":"Village / Fokontany"} value={prodForm.village||""} onChange={(v:string)=>setProdForm({...prodForm,village:v})}/>
<Input label={lang==="mg"?"Finday":"Téléphone"} value={prodForm.tel||""} onChange={(v:string)=>setProdForm({...prodForm,tel:v})}/>
<Input label={lang==="mg"?"Anarana kaoperativa":"Nom de la coopérative"} value={prodForm.coop||""} onChange={(v:string)=>setProdForm({...prodForm,coop:v})}/>
<Input label={lang==="mg"?"Halavirana (km)":"Distance (km)"} type="number" value={prodForm.distance||""} onChange={(v:string)=>setProdForm({...prodForm,distance:v})}/>
<div className="flex gap-2"><Btn onClick={addProd}>{tr("btn_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="vache"&&(
<Modal onClose={()=>setShowForm(null)} key={"vache-"+(vacheForm.id||"new")} title={lang==="mg"?"Omby":"Vache"}>
<SelectStable label={lang==="mg"?"1️⃣ Mpiompy tompony (kaody) — azy ny omby":"1️⃣ Éleveur propriétaire (code)"} value={vacheForm.producteurId||""} onChange={(v:string)=>setVacheForm({...vacheForm,producteurId:v})} options={eleveurOptions}/>
<Input label={lang==="mg"?"Anarana":"Nom"} value={vacheForm.nom||""} onChange={(v:string)=>setVacheForm({...vacheForm,nom:v})}/>
<Input label={lang==="mg"?"Karazana":"Race"} value={vacheForm.race||""} onChange={(v:string)=>setVacheForm({...vacheForm,race:v})}/>
<Input label={lang==="mg"?"Daty nahaterahana":"Date de naissance"} type="date" value={vacheForm.naissance||""} onChange={(v:string)=>setVacheForm({...vacheForm,naissance:v})}/>
<SelectStable label={lang==="mg"?"Sata":"Statut"} value={vacheForm.statut||"Mamokatra"} onChange={(v:string)=>setVacheForm({...vacheForm,statut:v})} options={[{value:"Mamokatra",label:lang==="mg"?"Mamokatra":"En production"},{value:"Bevohoka",label:lang==="mg"?"Bevohoka":"Gestante"},{value:"Tarissement",label:"Tarissement"},{value:"Marary",label:lang==="mg"?"Marary":"Malade"},{value:"Niala",label:lang==="mg"?"Niala":"Réformée"},{value:"Maty",label:lang==="mg"?"Maty":"Morte"}]}/>
<Input label={lang==="mg"?"Famokarana / andro (L) - ankehitriny":"Production / jour (L) - actuelle"} type="number" value={vacheForm.prod||""} onChange={(v:string)=>setVacheForm({...vacheForm,prod:v})}/>
<Input label="NEC" type="number" value={vacheForm.nec||""} onChange={(v:string)=>setVacheForm({...vacheForm,nec:v})}/>
<Input label={lang==="mg"?"Lanja (kg)":"Poids (kg)"} type="number" value={vacheForm.poids||""} onChange={(v:string)=>setVacheForm({...vacheForm,poids:v})}/>
<Input label={lang==="mg"?"Fiterahana farany (daty)":"Dernier vêlage (date)"} type="date" value={vacheForm.dernierVelage||""} onChange={(v:string)=>setVacheForm({...vacheForm,dernierVelage:v})}/>
<Input label={lang==="mg"?"Fahatairana farany (daty)":"Dernières chaleurs (date)"} type="date" value={vacheForm.dernieresChaleurs||""} onChange={(v:string)=>setVacheForm({...vacheForm,dernieresChaleurs:v})}/>
<Input label={lang==="mg"?"Fampanarahana (daty)":"Saillie (date)"} type="date" value={vacheForm.derniereIA||""} onChange={(v:string)=>setVacheForm({...vacheForm,derniereIA:v})}/>
<Input label={lang==="mg"?"Daty fiterahana vinavinaina":"Date de vêlage prévue"} type="date" value={vacheForm.tarissementPrevu||""} onChange={(v:string)=>setVacheForm({...vacheForm,tarissementPrevu:v})}/>
<Input label="CCS" type="number" value={vacheForm.ccs||""} onChange={(v:string)=>setVacheForm({...vacheForm,ccs:v})}/>
<Input label={lang==="mg"?"Aretina farany":"Dernière maladie"} value={vacheForm.derniereMaladie||""} onChange={(v:string)=>setVacheForm({...vacheForm,derniereMaladie:v})}/>
<Input label={lang==="mg"?"Fitsaboana (fanafody + fatra + lalana)":"Traitement (médicament + dose + voie)"} value={vacheForm.traitement||""} onChange={(v:string)=>setVacheForm({...vacheForm,traitement:v})}/>
<Input label={lang==="mg"?"Fotoana fiandrasana ronono (andro)":"Temps d'attente lait (jours)"} type="number" value={vacheForm.tempsAttente||""} onChange={(v:string)=>setVacheForm({...vacheForm,tempsAttente:v})}/>
<Input label={lang==="mg"?"Ronono 305 andro (L)":"Lait 305 jours (L)"} type="number" value={vacheForm.lait305||""} onChange={(v:string)=>setVacheForm({...vacheForm,lait305:v})}/>
<Input label={lang==="mg"?"Tampoka famokarana ronono (L / andro)":"Pic de production de lait (L / jour)"} type="number" value={vacheForm.picLactation||""} onChange={(v:string)=>setVacheForm({...vacheForm,picLactation:v})}/>
<div className="flex gap-2"><Btn onClick={addVache}>{tr("btn_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="collecte"&&(
<Modal onClose={()=>setShowForm(null)} title={lang==="mg"?"Ronono":"Lait"}>
<SelectStable label={lang==="mg"?"1️⃣ Mpiompy (kaody)":"1️⃣ Éleveur (code)"} value={collecteForm.producteurId} onChange={(v:string)=>setCollecteForm({...collecteForm,producteurId:v})} options={eleveurOptions}/>
<Input label={lang==="mg"?"Daty":"Date"} type="date" value={collecteForm.date} onChange={(v:string)=>setCollecteForm({...collecteForm,date:v})}/>
<Input label={lang==="mg"?"Litatra Maraina":"Litres matin"} type="number" value={collecteForm.matin} onChange={(v:string)=>setCollecteForm({...collecteForm,matin:Number(v)})}/>
<Input label={lang==="mg"?"Litatra Hariva":"Litres soir"} type="number" value={collecteForm.soir} onChange={(v:string)=>setCollecteForm({...collecteForm,soir:Number(v)})}/>
<Input label={lang==="mg"?"Ora tonga":"Heure d'arrivée"} type="time" value={collecteForm.heure} onChange={(v:string)=>setCollecteForm({...collecteForm,heure:v})}/>
<SelectStable label={lang==="mg"?"Kalitao":"Qualité"} value={collecteForm.qualite} onChange={(v:string)=>setCollecteForm({...collecteForm,qualite:v})} options={[{value:"Tsara",label:lang==="mg"?"Tsara":"Bonne"},{value:"Antonony",label:lang==="mg"?"Antonony":"Moyenne"},{value:"Ratsy",label:lang==="mg"?"Ratsy":"Mauvaise"}]}/>
<SelectStable label={lang==="mg"?"Ekena ?":"Accepté ?"} value={collecteForm.accepte} onChange={(v:string)=>setCollecteForm({...collecteForm,accepte:v})} options={[{value:"Eny",label:lang==="mg"?"Eny":"Oui"},{value:"Tsia",label:lang==="mg"?"Tsia":"Non"}]}/>
<Input label={lang==="mg"?"Fanamarihana":"Remarque"} value={collecteForm.commentaire||""} onChange={(v:string)=>setCollecteForm({...collecteForm,commentaire:v})}/>
<div className="flex gap-2"><Btn onClick={saveCollecte}>{tr("btn_enregistrer")} ({Number(collecteForm.matin||0)+Number(collecteForm.soir||0)} L)</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="soin"&&(
<Modal onClose={()=>setShowForm(null)} title={lang==="mg"?"Fitsaboana / Vaksiny":"Soins / Vaccin"}>
<SelectStable label={lang==="mg"?"Omby":"Vache"} value={soinForm.vacheId||""} onChange={(v:string)=>setSoinForm({...soinForm,vacheId:v})} options={vacheOptions}/>
<Input label={lang==="mg"?"Daty":"Date"} type="date" value={soinForm.date||""} onChange={(v:string)=>setSoinForm({...soinForm,date:v})}/>
<SelectStable label={lang==="mg"?"Karazana":"Type"} value={soinForm.type||"Biccharcoli"} onChange={(v:string)=>setSoinForm({...soinForm,type:v,produit:v})} options={[{value:"Biccharcoli",label:lang==="mg"?"Biccharcoli (vaksiny tokana)":"Biccharcoli (vaccin unique)"},{value:"Fitsaboana",label:lang==="mg"?"Fitsaboana":"Soin"}]}/>
<Input label={lang==="mg"?"Fanafody":"Médicament"} value={soinForm.produit||""} onChange={(v:string)=>setSoinForm({...soinForm,produit:v})}/>
<Input label="Véto" value={soinForm.veto||""} onChange={(v:string)=>setSoinForm({...soinForm,veto:v})}/>
<Input label={lang==="mg"?"Rappel (daty)":"Rappel (date)"} type="date" value={soinForm.rappel||""} onChange={(v:string)=>setSoinForm({...soinForm,rappel:v})}/>
<Input label={lang==="mg"?"Vidy (Ar)":"Coût (Ar)"} type="number" value={soinForm.cout||""} onChange={(v:string)=>setSoinForm({...soinForm,cout:v})}/>
<div className="flex gap-2"><Btn onClick={saveSoin}>{tr("btn_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="repro"&&(
<Modal onClose={()=>setShowForm(null)} title={lang==="mg"?"Hetsika fananahana":"Événement reproduction"}>
<SelectStable label={lang==="mg"?"Omby":"Vache"} value={reproForm.vacheId||""} onChange={(v:string)=>setReproForm({...reproForm,vacheId:v})} options={vacheOptions}/>
<Input label={lang==="mg"?"Daty":"Date"} type="date" value={reproForm.date||""} onChange={(v:string)=>setReproForm({...reproForm,date:v})}/>
<SelectStable label={lang==="mg"?"Karazana":"Type"} value={reproForm.type||"IA"} onChange={(v:string)=>setReproForm({...reproForm,type:v})} options={[{value:"IA",label:lang==="mg"?"IA / Fampanarahana":"IA"},{value:"Hafanana",label:lang==="mg"?"Hafanana":"Chaleurs"},{value:"DG",label:lang==="mg"?"Fitsirihana bevohoka (DG)":"Diagnostic de gestation (DG)"},{value:"Fiterahana",label:lang==="mg"?"Fiterahana":"Vêlage"}]}/>
<Input label={lang==="mg"?"Antsipiriany":"Détails"} value={reproForm.detail||""} onChange={(v:string)=>setReproForm({...reproForm,detail:v})}/>
<Input label={lang==="mg"?"Daty fiterahana vinavinaina":"Date de vêlage prévue"} type="date" value={reproForm.velagePrevu||""} onChange={(v:string)=>setReproForm({...reproForm,velagePrevu:v})}/>
<div className="flex gap-2"><Btn onClick={saveRepro}>{tr("btn_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="aliment"&&(
<Modal onClose={()=>setShowForm(null)} title={lang==="mg"?"Sakafo":"Aliment"}>
<Input label={lang==="mg"?"Anarana sakafo":"Nom de l'aliment"} value={alimForm.nom||""} onChange={(v:string)=>setAlimForm({...alimForm,nom:v})}/>
<SelectStable label={lang==="mg"?"Karazana":"Type"} value={alimForm.type||"Concentré"} onChange={(v:string)=>setAlimForm({...alimForm,type:v})} options={[{value:"Concentré",label:"Concentré"},{value:"Fourrage",label:"Fourrage"},{value:"Minéral",label:"Minéral"}]}/>
<Input label={lang==="mg"?"Tahiry (kg)":"Stock (kg)"} type="number" value={alimForm.stock||""} onChange={(v:string)=>setAlimForm({...alimForm,stock:v})}/>
<Input label={lang==="mg"?"Tahiry farany ambany (kg)":"Stock minimum (kg)"} type="number" value={alimForm.minimum||""} onChange={(v:string)=>setAlimForm({...alimForm,minimum:v})}/>
<Input label={lang==="mg"?"Vidy / kg (Ar)":"Prix / kg (Ar)"} type="number" value={alimForm.prix||""} onChange={(v:string)=>setAlimForm({...alimForm,prix:v})}/>
<div className="flex gap-2"><Btn onClick={saveAlim}>{tr("btn_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="acte"&&(
<Modal onClose={()=>setShowForm(null)} title={lang==="mg"?"Asa":"Tâche"}>
<SelectStable label={lang==="mg"?"Omby":"Vache"} value={acteForm.vacheId||""} onChange={(v:string)=>setActeForm({...acteForm,vacheId:v})} options={vacheOptions}/>
<Input label={lang==="mg"?"Daty vinavinaina":"Date prévue"} type="date" value={acteForm.datePrevue||""} onChange={(v:string)=>setActeForm({...acteForm,datePrevue:v,date:v,fenetreFin:v})}/>
<SelectStable label={lang==="mg"?"Karazana asa":"Type d'acte"} value={acteForm.type||"IA"} onChange={(v:string)=>setActeForm({...acteForm,type:v})} options={[{value:"IA",label:lang==="mg"?"IA / Fampanarahana":"IA"},{value:"DG",label:lang==="mg"?"Fitsirihana bevohoka (DG)":"Diagnostic de gestation (DG)"},{value:"Hafanana",label:lang==="mg"?"Hafanana":"Chaleurs"},{value:"Biccharcoli",label:lang==="mg"?"Vaksiny Biccharcoli":"Vaccin Biccharcoli"},{value:"Tarissement",label:"Tarissement"},{value:"Fiterahana",label:lang==="mg"?"Fiterahana":"Vêlage"}]}/>
<Input label={lang==="mg"?"Antsipiriany":"Détails"} value={acteForm.libelle||""} onChange={(v:string)=>setActeForm({...acteForm,libelle:v})}/>
<Input label={lang==="mg"?"Fanamarihana":"Remarque"} value={acteForm.note||""} onChange={(v:string)=>setActeForm({...acteForm,note:v})}/>
<div className="flex gap-2"><Btn onClick={saveActe}>{tr("btn_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="paiement"&&(
<Modal onClose={()=>setShowForm(null)} title={tr("pay_titre")}>
<p className="text-sm bg-[#FEF3C7] p-2 rounded-xl">{tr("pay_montant")} <b>{fmt(montantAbonnement)} Ar / {lang==="mg"?"volana":"mois"}</b> • {tr("compte_paye_jusqua")} : <b>{compteActuel.payeJusqua||"—"}</b><br/>{lang==="mg"?"Aorian'ny fandoavana voamarina ataon'ny admin : +30 andro mandeha ho azy.":"Après validation du paiement par l'admin : +30 jours automatiques."}</p>
<div className="bg-white rounded-xl shadow p-4 mt-4"><h3 className="font-bold">{lang==="mg"?"📦 Tolotrao / Votre offre":"📦 Votre offre"}</h3><div className="grid md:grid-cols-2 gap-2 mt-2"><button onClick={()=>setComptes(comptes.map((x:any)=>x.id===compteEleveur.id?{...x,offre:"basique"}:x))} className={"border rounded-xl p-3 text-left "+(compteEleveur?.offre!=="pro"?"bg-[#1B4332] text-white":"bg-white")}><b>Basique</b><br/><span className="text-sm">{lang==="mg"?"3 000 Ar / omby na omby vavy voasoratra / volana — fitsapana maimaim-poana 15 andro (admin no mampiharo).":"3 000 Ar / vache ou génisse enregistrée / mois — essai gratuit 15 jours (activé par l'admin)."}</span></button><button onClick={()=>setComptes(comptes.map((x:any)=>x.id===compteEleveur.id?{...x,offre:"pro"}:x))} className={"border rounded-xl p-3 text-left "+(compteEleveur?.offre==="pro"?"bg-[#1B4332] text-white":"bg-white")}><b>⭐ Pro</b><br/><span className="text-sm">{lang==="mg"?"Basique + kajy sakafo — + 5 000 Ar / volana fanampiny, tsy misy fitsapana maimaim-poana.":"Basique + calcul de ration — + 5 000 Ar / mois supplémentaires, sans essai gratuit."}</span></button></div><p className="text-sm mt-2">{lang==="mg"?"Kajy :":"Calcul :"} {vachesVisibles.length} × 3 000 Ar = <b>{fmt(vachesVisibles.length*PRIX_PAR_VACHE)} Ar</b>{compteEleveur?.offre==="pro"&&<> + 5 000 Ar (Pro) </>} → <b>{fmt(montantAbonnement)} Ar / {lang==="mg"?"volana":"mois"}</b></p></div>
<div className="mt-2 text-sm bg-[#D8F3DC] rounded-xl p-3"><b>{tr("pay_comment")}</b><br/>1. {lang==="mg"?"Alefaso":"Envoyez"} <b>{fmt(montantAbonnement)} Ar</b> MVola / Orange Money / Airtel Money : <b>{MVOLA_NUM} ({MVOLA_NOM})</b><br/>2. {lang==="mg"?"Tehirizo ny SMS misy kaody / fanondroana":"Gardez le SMS avec le code / la référence"}<br/>3. {lang==="mg"?"Ampidiro laharana finday + kaody eto ambany ary hamarino":"Saisissez le numéro + le code ci-dessous et confirmez"}</div>
<SelectStable label={tr("pay_operateur")} value={payForm.operateur} onChange={(v:string)=>setPayForm({...payForm,operateur:v})} options={[{value:"MVola",label:"MVola"},{value:"Orange Money",label:"Orange Money"},{value:"Airtel Money",label:"Airtel Money"}]}/>
<Input label={tr("pay_tel")} value={payForm.tel} onChange={(v:string)=>setPayForm({...payForm,tel:v})}/>
<Input label={tr("pay_code")} value={payForm.code} onChange={(v:string)=>setPayForm({...payForm,code:v})}/>
<div className="flex gap-2"><Btn onClick={payerAbonnement}>{tr("pay_btn")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="profil"&&(
<Modal onClose={()=>setShowForm(null)} title={tr("profil_titre")}>
<Input label={tr("profil_nom")} value={profilForm.nom||""} onChange={(v:string)=>setProfilForm({...profilForm,nom:v})}/>
<Input label={tr("profil_tel")} value={profilForm.tel||""} onChange={(v:string)=>setProfilForm({...profilForm,tel:v})}/>
<Input label={tr("profil_mdp")} type="password" value={profilForm.mdp||""} onChange={(v:string)=>setProfilForm({...profilForm,mdp:v})}/>
<div className="flex gap-2"><Btn onClick={enregistrerProfil}>{tr("profil_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{showForm==="compte"&&(
<Modal onClose={()=>setShowForm(null)} title={tr("compte_creer_titre")}>
<Input label={tr("compte_code")} value={compteForm.code||""} onChange={(v:string)=>setCompteForm({...compteForm,code:v})}/>
<Input label={tr("compte_nom")} value={compteForm.nom||""} onChange={(v:string)=>setCompteForm({...compteForm,nom:v})}/>
<Input label={tr("profil_tel")} value={compteForm.tel||""} onChange={(v:string)=>setCompteForm({...compteForm,tel:v})}/>
<Input label={tr("compte_mdp")} type="password" value={compteForm.motDePasse||""} onChange={(v:string)=>setCompteForm({...compteForm,motDePasse:v})}/>
<SelectStable label={tr("compte_role")} value={compteForm.role||"Mpiompy"} onChange={(v:string)=>setCompteForm({...compteForm,role:v})} options={[{value:"Mpiompy",label:"Mpiompy / Éleveur"},{value:"Admin",label:"Admin"}]}/>
{compteForm.role!=="Admin"&&(
<SelectStable label={tr("compte_prod")} value={compteForm.producteurId||"p1"} onChange={(v:string)=>setCompteForm({...compteForm,producteurId:v})} options={eleveurOptions}/>
)}
<div className="flex gap-2"><Btn onClick={addCompteAdmin}>{tr("btn_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}


{showForm==="finance"&&(
<Modal onClose={()=>setShowForm(null)} title={tr("fin_ajouter")}>
{isAdmin&&eleveurEffectif==="TOUS"&&(<SelectStable label={lang==="mg"?"Mpiompy (kaody)":"Éleveur (code)"} value={finForm.eleveurId||"p1"} onChange={(v:string)=>setFinForm({...finForm,eleveurId:v})} options={eleveurOptions}/>)}
<SelectStable label={tr("fin_type")} value={finForm.type||"Recette"} onChange={(v:string)=>setFinForm({...finForm,type:v,categorie:v==="Recette"?"lait":"aliments"})} options={[{value:"Recette",label:tr("fin_recette")},{value:"Depense",label:tr("fin_depense")}]} />
<SelectStable label={tr("fin_categorie")} value={finForm.categorie||"lait"} onChange={(v:string)=>setFinForm({...finForm,categorie:v})} options={(finForm.type==="Depense"?["aliments","fourrages","provendes","veto","insemination","intrants","autre_depense"]:["lait","veau","fumier","autre_recette"]).map((k:string)=>({value:k,label:tr("fin_cat_"+k)}))} />
<Input label={tr("fin_designation")} value={finForm.designation||""} onChange={(v:string)=>setFinForm({...finForm,designation:v})}/>
<Input label={tr("fin_date")} type="date" value={finForm.date||today()} onChange={(v:string)=>setFinForm({...finForm,date:v})}/>
<Input label={tr("fin_quantite")} type="number" value={finForm.quantite??""} onChange={(v:string)=>setFinForm({...finForm,quantite:v})}/>
<SelectStable label={tr("fin_unite")} value={finForm.unite||"L"} onChange={(v:string)=>setFinForm({...finForm,unite:v})} options={[{value:"L",label:"L (litre)"},{value:"kg",label:"kg"},{value:"sac",label:"sac"},{value:"botte",label:"botte"},{value:"tête",label:"tête"},{value:"unité",label:"unité"}]} />
<Input label={tr("fin_prix_unitaire")} type="number" value={finForm.prixUnitaire??""} onChange={(v:string)=>setFinForm({...finForm,prixUnitaire:v})}/>
<p className="text-sm bg-[#F4F1E8] p-2 rounded-xl">{tr("fin_montant")} : <b>{fmt(Number(finForm.quantite||0)*Number(finForm.prixUnitaire||0))} Ar</b> ({finForm.quantite||0} {finForm.unite||"L"} × {fmt(Number(finForm.prixUnitaire||0))} Ar)</p>
<div className="flex gap-2"><Btn onClick={saveFinance}>{tr("btn_enregistrer")}</Btn><button onClick={()=>setShowForm(null)}>{tr("btn_annuler")}</button></div>
</Modal>
)}

{acteRetour&&(
<div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50" onClick={()=>setActeRetour(null)}>
<div className="bg-white w-full md:max-w-lg rounded-t-2xl md:rounded-2xl p-4" onClick={(e:any)=>e.stopPropagation()}>
<h3 className="font-bold text-lg mb-2">❓ Fiverenana hafanana ? Eny / Tsia</h3>
<p className="text-sm">Omby : <b>{nomVache(acteRetour.vacheId)}</b><br/>{acteRetour.libelle}<br/>Raha ENY - fiverenana hafanana → IA vaovao. Raha TSIA - tohizo fandaharana (DG J+35-45).</p>
<div className="flex gap-2 mt-3 flex-wrap"><Btn color="bg-green-600" onClick={()=>faireActe(acteRetour,"Tsia")}>✅ Tsia - Tohizo fandaharana</Btn><Btn color="bg-yellow-500 !text-black" onClick={()=>faireActe(acteRetour,"Eny")}>🔁 Eny - IA vaovao</Btn><button onClick={()=>setActeRetour(null)}>{tr("btn_annuler")}</button></div>
</div>
</div>
)}
</div>)
}
