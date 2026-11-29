/* À mon initiative : données du jeu. Cas fictifs. Lecture pédagogique des textes, à valider par l'EOH et la direction des soins. */

const SOURCES = {
  arr_actes: { name: "Arrêté du 26 juin 2026 fixant la liste des actes et soins pouvant être réalisés par les infirmiers diplômés d'État (JORF du 27 juin 2026)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054321952" },
  arr_presc: { name: "Arrêté du 26 juin 2026 fixant la liste des produits de santé et examens complémentaires que les infirmiers sont autorisés à prescrire ou à renouveler", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054321926" },
  decret: { name: "Décret n° 2025-1306 du 24 décembre 2025 relatif aux activités et compétences de la profession d'infirmier (articles R. 4311-1 à R. 4311-7 du CSP)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053165854" },
  sf2h_pcc: { name: "SF2H, Prévention de la transmission croisée : précautions complémentaires contact, 2009", url: "https://www.sf2h.net/k-stock/data/uploads/2009/01/SF2H_prevention-transmission-croisee-2009.pdf" },
  sf2h_resp: { name: "SF2H, Recommandations pour la prévention de la transmission par voie respiratoire, octobre 2024", url: "https://www.sf2h.net/k-stock/data/uploads/2024/reco_respiratoire/Prevention_transmission_voie_respiratoire_RECOS_SF2H.pdf" },
  sf2h_iuas: { name: "SPILF, AFU, SF2H, Recommandations de bonne pratique pour la prise en charge et la prévention des infections urinaires associées aux soins de l'adulte, 2015", url: "https://www.sf2h.net/k-stock/data/uploads/2015/05/recommandations_bonne-pratique-pour-la-prise-en-charge-et-la-prevention-des-infections-urinaires-associees-aux-soins-de-l-adulte-2015.pdf" },
  cpias_sondage: { name: "CPias Île-de-France, Infections urinaires et sondage vésical : le rôle clef des soignants, webinaire 2025", url: "https://www.cpias-ile-de-france.fr/formation/cpias/webi-sondage-110925.pdf" },
  sf2h_cvp: { name: "SF2H, Prévention des infections liées aux cathéters périphériques vasculaires et sous-cutanés, mai 2019", url: "https://www.sf2h.net/publications/prevention-des-infections-liees-aux-catheters-peripheriques-vasculaires-et-sous-cutanes-mai-2019.html" },
  cpias_icd: { name: "CPias Bourgogne-Franche-Comté, Actu G n° 1 : infections à Clostridioides difficile", url: "https://www.cpias-bfc.fr/guides/epidemies/icd/actu_G_no_1_ICD.pdf" },
  barbut_icd: { name: "Barbut F., Actualités sur le diagnostic des infections à Clostridium difficile, Bulletin CPias, 2017", url: "https://www.cpias.fr/bulletin/2017/09/09-pdf/09-barbut.pdf" },
  rdp_icd: { name: "La Revue du Praticien, Infections digestives à Clostridioides difficile (nomenclature NABM 2019, Rémic 2022)", url: "https://www.larevuedupraticien.fr/article/infections-digestives-clostridioides-difficile" },
  hcsp_bhre26: { name: "HCSP, Prévention et contrôle de la transmission croisée des BHRe et des ABRI, rapport du 16 juin 2026", url: "https://www.hcsp.fr/Explore.cgi/AvisRapportsDomaine?clefr=1560" },
  cpias_bhre26: { name: "CPias Normandie, Synthèse des 90 recommandations HCSP 2026 BHRe/ABRI", url: "https://www.cpias-normandie.org/media-files/53876/1_prevention_controle_bhre_abri_hcsp_touques.pdf" },
  hcsp_gale: { name: "HCSP, Survenue d'un ou plusieurs cas de gale : conduite à tenir, novembre 2012", url: "https://sante.gouv.fr/IMG/pdf/Recommandations_HCSP_gale_conduite_a_tenir_nov_2012_.pdf" },
  splf_tb: { name: "SPLF, SPILF et partenaires, Recommandations tuberculose, 2025", url: "https://www.santepubliquefrance.fr/sites/default/files/rdd/document/7_JNTB_recommandations_tuberculose_splf_spilf_20250328.pdf" },
  esin: { name: "Santé publique France, e-SIN : signalement externe des infections nosocomiales", url: "https://www.santepubliquefrance.fr/e-sin-signalement-externe-des-infections-nosocomiales" },
  esin_faq: { name: "Santé publique France, FAQ e-SIN (profils praticien hygiéniste et responsable signalement)", url: "https://invs.santepubliquefrance.fr/index.php/e-sin-signalement-externe-des-infections-nosocomiales/faq" },
  r1413: { name: "Article R. 1413-79 du code de la santé publique (critères de déclaration des IAS)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033992047/2017-02-06" }
};

/* Les quatre colonnes de tri */
const COLS = {
  A: { label: "Je peux le faire en autonomie", long: "Je peux le faire en autonomie", hint: "Rôle propre, y compris la prescription infirmière" },
  P: { label: "Je dois avoir une prescription médicale avant d'agir", long: "Je dois avoir une prescription médicale avant d'agir", hint: "Prescription écrite, ou protocole médical daté et signé" },
  AS: { label: "Je peux déléguer à un ASD", long: "Je peux déléguer à un ASD", hint: "Aide-soignant diplômé, sous ma responsabilité, actes listés" },
  X: { label: "Je ne fais pas", long: "Je ne fais pas", hint: "Inutile, inadapté ou hors du champ infirmier" }
};

const KINDS = {
  ok: { label: "Bon réflexe", short: "Juste" },
  risk: { label: "Risque de transmission", short: "Risque" },
  delay: { label: "Vous aviez la main", short: "Attente" },
  legal: { label: "Hors de votre cadre", short: "Cadre" },
  excess: { label: "Acte inutile", short: "Inutile" },
  omit: { label: "Action oubliée", short: "Oubli" }
};

/* Classement par défaut d'une réponse non attendue (surchargé par action.k si besoin). */
function classify(action, col) {
  if (action.ok.includes(col)) return "ok";
  if (action.k && action.k[col]) return action.k[col];
  if (action.ok[0] === "X") return "excess";
  if (col === "X") return action.crit ? "risk" : "omit";
  if (col === "P" && action.ok.includes("A")) return action.crit ? "risk" : "delay";
  return "legal";
}

/* La criticité porte sur la décision dans ce scénario, indépendamment de sa catégorie. */
function assessDecision(action, col) {
  const kind = classify(action, col);
  const delegationRisk = kind === "legal" && col === "AS" ? action.delegationRisk : undefined;
  return { kind, critical: kind === "risk" || Boolean(delegationRisk), delegationRisk };
}

const MODULES = [
  {
    id: 1, code: "M1", title: "Prise de poste du matin", unit: "Médecine polyvalente, 28 lits",
    intro: "Transmissions de 7 h. Quatre patients vous attendent, chacun avec une question d'hygiène que personne n'a encore tranchée.",
    situations: [
      {
        title: "Diarrhée à J6 d'antibiotique", tag: "C. difficile", patient: "Mme L., 78 ans, chambre double",
        facts: ["Pneumopathie traitée par amoxicilline-acide clavulanique depuis 6 jours", "4 selles liquides (Bristol 7) depuis 23 h", "Apyrétique, abdomen souple, pas de laxatif"],
        actions: [
          { t: "Mettre en place les précautions complémentaires contact C. difficile (chambre individuelle, gants et tablier, lavage des mains au savon puis friction, matériel dédié), sans attendre le résultat", ok: ["A"], crit: true,
            delegationRisk: "L'IDE déclenche et coordonne les précautions dès la suspicion. Confier la décision à l'ASD peut retarder la protection du voisin de chambre. L'ASD contribue à l'application des mesures.",
            why: "Une diarrhée associée aux soins chez un patient sous antibiotique est une suspicion d'ICD : les précautions se posent dès la suspicion. Attendre une prescription ou le résultat laisse plusieurs heures de transmission possible au voisin de chambre.",
            base: "Rôle propre : plan de prévention dans le domaine des soins infirmiers (arrêté actes, art. 1-III), dans le cadre de la procédure de l'établissement", src: ["arr_actes", "sf2h_pcc", "cpias_icd"] },
          { t: "Envoyer un échantillon de selles pour recherche de C. difficile toxinogène", ok: ["P"], crit: true,
            k: { A: "legal" },
            why: "L'examen est indiqué, mais la recherche de C. difficile ne figure pas dans la liste des examens que l'infirmier peut prescrire (NFS, ionogramme, ECBU, glycémie...). Il faut une prescription ou un protocole médical écrit, daté et signé (« diarrhée associée aux soins »). Ne pas tester retarde le diagnostic et le traitement.",
            base: "Prélèvement d'excrétions : rôle sur prescription (arrêté actes, art. 4-I ; R. 4311-6 du CSP)", src: ["arr_presc", "arr_actes", "decret", "rdp_icd"] },
          { t: "Une fois l'examen demandé, recueillir les selles émises dans le bassin et remplir le pot", ok: ["AS", "A", "P"],
            why: "Recueillir un échantillon de selles sans geste invasif peut être confié à l'aide-soignant, sous votre responsabilité. Point de vigilance : seules les selles non moulées (qui prennent la forme du pot) sont analysées, à acheminer rapidement.",
            base: "Délégable à l'AS : recueil d'échantillons biologiques hors prélèvement invasif (arrêté actes, art. 2-A)", src: ["arr_actes", "barbut_icd"] },
          { t: "Demander en plus une coproculture standard (salmonelles, shigelles)", ok: ["X"],
            why: "La diarrhée est apparue bien après 72 heures d'hospitalisation : la coproculture standard n'a pas de rendement. C'est C. difficile qu'il faut chercher (« règle des 3 jours »).",
            base: "Bon usage diagnostique", src: ["cpias_icd", "rdp_icd"] },
          { t: "Informer l'EOH, tracer la mesure dans le dossier et signaler les précautions sur la porte et dans le plan de soins", ok: ["A"],
            why: "La traçabilité et l'information de l'équipe opérationnelle d'hygiène font partie de votre rôle. La signalisation protège aussi les intervenants occasionnels (kiné, brancardier, ASH).",
            base: "Traçabilité des soins (R. 4311-1) et coordination (arrêté actes, art. 1-VI)", src: ["decret", "sf2h_pcc"] }
        ],
        memo: { title: "Diarrhée associée aux soins : les précautions d'abord, l'examen ensuite", points: ["Précautions contact C. difficile dès la suspicion : c'est votre initiative.", "La recherche de C. difficile demande une prescription ou un protocole médical : faites-le écrire dans le service.", "Seules les selles non moulées, une seule fois, sans contrôle de guérison."] }
      },
      {
        title: "Urines troubles, patient sondé", tag: "Sonde urinaire", patient: "M. B., 84 ans",
        facts: ["Sonde vésicale posée aux urgences il y a 9 jours « pour surveillance de diurèse »", "Urines troubles et malodorantes", "Apyrétique, pas de douleur, pas de confusion nouvelle"],
        actions: [
          { t: "Faire une bandelette urinaire sur les urines de la sonde", ok: ["X"],
            why: "Chez un patient sondé, la leucocyturie n'est pas interprétable et la bandelette n'a pas de valeur diagnostique. Elle déclenche surtout des traitements de colonisations.",
            base: "Bon usage diagnostique", src: ["sf2h_iuas"] },
          { t: "Prescrire et réaliser un ECBU", ok: ["X"],
            why: "Vous pouvez désormais prescrire un ECBU, mais il n'est pas indiqué ici : sans fièvre ni signe clinique, des urines « qui sentent » ne sont pas une infection. L'ECBU trouverait une colonisation, qui ne se traite pas.",
            base: "Prescription infirmière possible (arrêté prescription, VI), mais non pertinente", src: ["arr_presc", "sf2h_iuas", "cpias_sondage"] },
          { t: "Réévaluer avec le médecin l'indication de la sonde et la retirer dès qu'elle n'est plus justifiée", ok: ["A"], crit: true,
            delegationRisk: "Déléguer la réévaluation et le retrait expose à un maintien inutile ou à un retrait alors que le drainage est encore indiqué. L'ASD peut transmettre ses observations.",
            why: "Le retrait d'une sonde vésicale relève désormais du rôle propre. C'est le geste de prévention le plus efficace contre l'infection urinaire associée aux soins : réévaluation quotidienne et retrait dès que possible. Une surveillance de diurèse se fait sans sonde.",
            base: "Rôle propre : changement et retrait de sondes vésicales (arrêté actes, art. 1-III)", src: ["arr_actes", "sf2h_iuas"] },
          { t: "Vider la poche dans un récipient dédié, sans contact entre le robinet et le récipient", ok: ["AS", "A"],
            why: "La vidange du dispositif de recueil peut être confiée à l'aide-soignant. Le système doit rester clos et le robinet ne doit jamais toucher le récipient.",
            base: "Délégable à l'AS : vidange de dispositif de recueil (arrêté actes, art. 2-B)", src: ["arr_actes", "sf2h_iuas"] },
          { t: "Changer la sonde parce qu'elle est en place depuis plus de 7 jours", ok: ["X"],
            why: "Le changement systématique ou planifié de la sonde n'est pas recommandé. On la change en cas d'obstruction, d'infection symptomatique ou avant une chirurgie urologique.",
            base: "Le changement relève du rôle propre, mais il n'est pas indiqué", src: ["sf2h_iuas"] }
        ],
        memo: { title: "Sonde urinaire : la meilleure prévention, c'est le retrait", points: ["Retirer une sonde relève de votre rôle propre : posez la question chaque jour.", "Pas de bandelette ni d'ECBU sur des urines troubles sans signe clinique.", "Pas de changement systématique de sonde."] }
      },
      {
        title: "Appel du laboratoire à 10 h", tag: "BMR", patient: "M. D., 67 ans, chambre double",
        facts: ["ECBU d'entrée : E. coli producteur de BLSE", "Le laboratoire appelle le service", "Voisin de chambre : M. R., 71 ans, opéré de la hanche"],
        actions: [
          { t: "Appliquer les précautions complémentaires contact et organiser le passage en chambre individuelle (ou, à défaut, la procédure de l'établissement)", ok: ["A"], crit: true,
            delegationRisk: "Dans ce scénario de chambre double, confier la décision et l'organisation à l'ASD peut prolonger l'exposition du voisin. L'ASD peut contribuer à appliquer les mesures selon la procédure.",
            why: "La SF2H recommande les précautions contact pour les EBLSE et la chambre individuelle pour les porteurs de BMR. Les mettre en place à réception du résultat ne nécessite pas d'attendre une prescription.",
            base: "Rôle propre, selon la politique de l'établissement (SF2H 2009, R84 et R99)", src: ["sf2h_pcc", "arr_actes"] },
          { t: "Signaler le portage dans le dossier, sur le plan de soins et aux intervenants (kiné, brancardier, radiologie)", ok: ["A"],
            why: "L'information de tous les intervenants, même occasionnels, est fortement recommandée. Elle fait partie de vos transmissions et de la coordination des soins.",
            base: "Coordination et fiches de liaison (arrêté actes, art. 1-VI ; SF2H 2009, R104)", src: ["arr_actes", "sf2h_pcc"] },
          { t: "Expliquer au patient et à sa famille les mesures et les gestes d'hygiène des mains", ok: ["A"],
            why: "L'information du patient sur la BMR est recommandée. Expliquer les mesures relève de l'éducation pour la santé ; l'annonce du résultat se coordonne avec le médecin.",
            base: "Rôle propre : éducation pour la santé (arrêté actes, art. 1-VIII ; SF2H 2009, R91)", src: ["arr_actes", "sf2h_pcc"] },
          { t: "Faire un écouvillonnage rectal de dépistage au voisin de chambre", ok: ["X"],
            k: { A: "legal", AS: "legal", P: "excess" },
            why: "Hors épidémie, le dépistage des contacts d'un porteur d'EBLSE n'est pas une mesure de routine. Si l'EOH le décidait, ce prélèvement de muqueuse relèverait d'une prescription ou d'un protocole, pas de votre seule initiative.",
            base: "Prélèvement de muqueuse : rôle sur prescription (arrêté actes, art. 4-I)", src: ["sf2h_pcc", "arr_actes"] },
          { t: "Décider d'une antibiothérapie au vu de l'antibiogramme", ok: ["X"],
            k: { A: "legal", AS: "legal", P: "legal" },
            why: "La décision de traiter (infection ou simple colonisation ?) est médicale. Vous administrez ensuite sur prescription, mais vous ne décidez pas du traitement.",
            base: "Hors du champ de la prescription infirmière (arrêté prescription)", src: ["arr_presc"] }
        ],
        memo: { title: "Résultat BMR : vous déclenchez la chaîne", points: ["Précautions contact et signalisation dès le résultat : votre initiative.", "Informer tous les intervenants et le patient.", "Dépistage des contacts et antibiotique : décision de l'EOH ou du médecin."] }
      },
      {
        title: "Toux fébrile en novembre", tag: "Grippe", patient: "Mme T., 81 ans, chambre double",
        facts: ["Hospitalisée depuis 5 jours pour chute", "Fièvre 38,9 °C, toux, courbatures depuis ce matin", "Voisine de chambre non vaccinée contre la grippe cette saison"],
        actions: [
          { t: "Faire porter un masque chirurgical à la patiente et appliquer les précautions gouttelettes", ok: ["A"], crit: true,
            delegationRisk: "Confier le déclenchement des précautions à l'ASD peut retarder la protection de la voisine. L'ASD peut aider la patiente à porter le masque.",
            why: "Devant une infection respiratoire aiguë, les précautions gouttelettes se posent dès la suspicion, sans attendre la confirmation.",
            base: "Rôle propre, selon la procédure de l'établissement (SF2H 2024)", src: ["sf2h_resp", "arr_actes"] },
          { t: "Réaliser un test rapide d'orientation diagnostique sur prélèvement nasal et le lire", ok: ["A", "P"],
            why: "L'arrêté de 2026 inscrit au rôle propre le recueil des sécrétions nasales pour un test rapide (TROD) et sa lecture. En établissement, le choix du test (TROD ou PCR) suit la procédure locale : accepté dans les deux colonnes.",
            base: "Rôle propre : recueil de sécrétions nasales pour TROD (arrêté actes, art. 1-II)", src: ["arr_actes"] },
          { t: "Réaliser une PCR multiplex sur écouvillon nasopharyngé", ok: ["P"],
            why: "Un prélèvement de muqueuse pour analyse de biologie médicale relève du rôle sur prescription ou d'un protocole médical.",
            base: "Rôle sur prescription (arrêté actes, art. 4-I)", src: ["arr_actes"] },
          { t: "Proposer, prescrire et réaliser la vaccination antigrippale de la voisine", ok: ["A"],
            why: "Vous pouvez prescrire et administrer le vaccin grippal à toute personne de 11 ans et plus (déclaration préalable à l'Ordre, sans formation exigée pour la grippe). Il protège pour la suite de la saison, pas contre l'exposition du jour.",
            base: "Rôle propre et prescription infirmière (arrêté actes, art. 1-IV ; arrêté prescription, I et annexe I)", src: ["arr_actes", "arr_presc"] },
          { t: "Prescrire un antiviral en prophylaxie à la voisine", ok: ["X"],
            k: { A: "legal", AS: "legal", P: "legal" },
            why: "La prophylaxie antivirale est une décision médicale. Votre rôle : alerter le médecin sur l'exposition de la voisine.",
            base: "Hors de la liste de prescription infirmière", src: ["arr_presc"] }
        ],
        memo: { title: "Infection respiratoire : masque et précautions avant le résultat", points: ["Précautions gouttelettes dès la suspicion.", "Test rapide et vaccination grippale : désormais dans votre rôle propre.", "Antiviral : alerter le médecin."] }
      }
    ]
  },
  {
    id: 2, code: "M2", title: "Gestes et dispositifs", unit: "Médecine et chirurgie",
    intro: "Cathéters, plaies, sondes : vos gestes quotidiens sont aussi vos premières barrières. Qu'avez-vous le droit de décider seul ?",
    situations: [
      {
        title: "Rougeur au point de ponction", tag: "Cathéter périphérique", patient: "M. K., 59 ans",
        facts: ["Cathéter veineux périphérique posé il y a 3 jours", "Rougeur de 4 mm et douleur au point d'insertion", "Apyrétique, antibiotique IV encore prescrit 24 h"],
        actions: [
          { t: "Évaluer le site (score de veinite), tracer l'observation dans le dossier", ok: ["A"],
            why: "La surveillance des cathéters relève du rôle propre. Une évaluation au moins quotidienne du site et de la pertinence du maintien est fortement recommandée.",
            base: "Rôle propre : surveillance des cathéters (arrêté actes, art. 1-VII)", src: ["arr_actes", "sf2h_cvp"] },
          { t: "Retirer le cathéter sans délai", ok: ["P"], crit: true,
            delegationRisk: "Confier le retrait à l'ASD peut retarder la prise en charge de la complication locale. L'IDE organise le retrait sans délai dans le cadre de la prescription ou du protocole.",
            k: { A: "legal" },
            why: "Le retrait est fortement recommandé en cas de complication locale. Mais la pose et le retrait d'un cathéter court figurent parmi les actes sur prescription : il faut une prescription ou un protocole médical signé. Bonne pratique d'établissement : un protocole « retrait du CVP sur signes locaux », pour ne pas retarder ce geste. Laisser le cathéter en place est une erreur critique.",
            base: "Rôle sur prescription : pose et retrait d'un cathéter court (arrêté actes, art. 4-II ; R. 4311-6)", src: ["arr_actes", "decret", "sf2h_cvp"] },
          { t: "Envoyer systématiquement l'extrémité du cathéter en culture", ok: ["X"],
            why: "L'envoi de l'extrémité au laboratoire se justifie en cas de suspicion d'infection. Sans fièvre ni pus, une veinite simple ne le justifie pas.",
            base: "Bon usage diagnostique (SF2H 2019, R15)", src: ["sf2h_cvp"] },
          { t: "Reposer d'emblée un nouveau cathéter sur l'autre bras, sans discuter du relais oral", ok: ["X"],
            why: "Chaque cathéter est une porte d'entrée. Avant de reposer, demander si la voie IV reste indispensable pour les 24 dernières heures ou si un relais oral est possible.",
            base: "Pertinence des dispositifs invasifs", src: ["sf2h_cvp"] },
          { t: "Signaler au médecin et demander la réévaluation de la voie veineuse", ok: ["A"],
            why: "Repérer une complication et alerter le médecin relève de votre rôle propre d'orientation et de surveillance.",
            base: "Rôle propre : identification des complications et alerte (arrêté actes, art. 1-I et 1-VII)", src: ["arr_actes"] }
        ],
        memo: { title: "Cathéter : vous surveillez, le retrait demande un protocole", points: ["Surveillance et alerte : votre rôle propre.", "Retrait d'un CVP : sur prescription ou protocole médical. Faites écrire ce protocole dans votre service.", "Pas de culture systématique de l'extrémité ; réévaluer le besoin avant de reposer."] }
      },
      {
        title: "Chute dans le jardin", tag: "Plaies", patient: "Mme F., 72 ans, admise en SMR",
        facts: ["Dermabrasion souillée de terre au genou, survenue ce matin", "Escarre du talon de catégorie 2", "Dernier rappel antitétanique il y a 25 ans"],
        actions: [
          { t: "Nettoyer, déterger et réaliser le pansement de la dermabrasion", ok: ["A"],
            why: "La prise en charge d'une plaie aiguë simple, hors exclusions (visage, main, brûlure à risque, plaie post-opératoire...), relève désormais du rôle propre.",
            base: "Rôle propre : prévention et traitement de la plaie aiguë (arrêté actes, art. 1-V)", src: ["arr_actes"] },
          { t: "Prescrire un antiseptique pour cette plaie traumatique souillée", ok: ["A"],
            why: "Vous pouvez prescrire un antiseptique à large spectre (sans antibiotique) dans les 5 premiers jours d'une plaie traumatique avec souillures, hors pied diabétique.",
            base: "Prescription infirmière (arrêté prescription, II-c)", src: ["arr_presc"] },
          { t: "Vérifier le statut vaccinal antitétanique et proposer le rattrapage", ok: ["A"],
            why: "La vérification du statut vaccinal fait partie des soins de plaie, et vous pouvez prescrire et administrer les vaccins du calendrier vaccinal aux personnes de 11 ans et plus. Les immunoglobulines, elles, restent médicales.",
            base: "Rôle propre et prescription infirmière (arrêté actes, art. 1-IV et 1-V ; arrêté prescription, I)", src: ["arr_actes", "arr_presc"] },
          { t: "Prescrire un support d'aide à la prévention des escarres (surmatelas, coussin)", ok: ["A"],
            why: "Les supports de prévention et de traitement des escarres figurent dans la liste des dispositifs que vous pouvez prescrire.",
            base: "Prescription infirmière (arrêté prescription, II-a)", src: ["arr_presc"] },
          { t: "Adapter seul le traitement d'une cicatrice post-opératoire rouge et suintante chez le voisin opéré", ok: ["P"],
            k: { A: "legal", X: "omit" },
            why: "La plaie post-opératoire est exclue du rôle propre en matière de plaie. Vous la surveillez et alertez le chirurgien (suspicion d'infection du site opératoire) ; les soins se font sur prescription.",
            base: "Rôle sur prescription : soins de plaies post-opératoires (arrêté actes, art. 4-III)", src: ["arr_actes"] }
        ],
        memo: { title: "Plaies : un rôle propre élargi, avec des exclusions", points: ["Plaie aiguë simple et plaie chronique : prise en charge en autonomie.", "Antiseptique (plaie souillée, 5 jours), pansements, supports anti-escarres : prescription infirmière.", "Plaie post-opératoire, pied diabétique, visage, main : sur prescription."] }
      },
      {
        title: "Fièvre chez un patient sondé", tag: "Infection urinaire", patient: "M. G., 76 ans",
        facts: ["Sonde vésicale depuis 12 jours (rétention)", "Fièvre 39,2 °C, frissons, confusion nouvelle", "TA 105/60, FC 108"],
        actions: [
          { t: "Prévenir le médecin immédiatement", ok: ["A"], crit: true,
            delegationRisk: "L'IDE s'assure que l'alerte médicale et la transmission des signes de gravité sont immédiates. L'ASD peut donner l'alerte. Lui en transférer la responsabilité peut retarder l'évaluation.",
            why: "Fièvre, confusion et hypotension chez un patient sondé : suspicion de sepsis. L'alerte médicale immédiate est votre premier geste.",
            base: "Rôle propre : identification d'une modification de l'état de santé et orientation (arrêté actes, art. 1-I et 1-VI)", src: ["arr_actes"] },
          { t: "Prescrire l'ECBU", ok: ["A", "P"],
            why: "Ici l'ECBU est indiqué, et il figure dans la liste des examens que vous pouvez prescrire. Le médecin, prévenu, peut aussi le prescrire : les deux sont acceptés.",
            base: "Prescription infirmière (arrêté prescription, VI)", src: ["arr_presc", "sf2h_iuas"] },
          { t: "Prélever l'urine par ponction du site de prélèvement de la sonde, après désinfection", ok: ["A", "P"],
            k: { AS: "legal", X: "omit" },
            why: "Le recueil sur sonde en vue d'un examen microbiologique est explicitement exclu des actes confiables à l'aide-soignant. Jamais dans la poche. Lecture proposée : prescrire et prélever dans le même temps, en le traçant (le recueil aseptique figure parmi les actes sur prescription : à préciser par la direction des soins).",
            base: "Recueil aseptique d'urines (arrêté actes, art. 4-I) ; exclusion AS (art. 2-B)", src: ["arr_actes", "sf2h_iuas"] },
          { t: "Réaliser des hémocultures", ok: ["P"],
            why: "Le prélèvement sanguin relève du rôle sur prescription ou d'un protocole médical (protocole « fièvre » du service).",
            base: "Rôle sur prescription (arrêté actes, art. 4-I)", src: ["arr_actes", "decret"] },
          { t: "Changer la sonde tout de suite, avant de faire l'ECBU", ok: ["X"],
            why: "Il est recommandé de ne pas changer la sonde pour réaliser l'ECBU. En cas d'infection sur sonde, on la retire ou on la change après 24 heures d'antibiothérapie si le drainage reste nécessaire.",
            base: "Le changement relève du rôle propre, mais pas à ce moment", src: ["sf2h_iuas"] }
        ],
        memo: { title: "Sepsis sur sonde : alerter, prélever correctement, ne pas déléguer l'ECBU", points: ["Alerte immédiate du médecin.", "ECBU : vous pouvez le prescrire ; prélèvement sur le site dédié, jamais dans la poche, jamais confié à l'AS.", "Changement de sonde après 24 h d'antibiotique, pas avant l'ECBU."] }
      },
      {
        title: "Fièvre et antalgique", tag: "Prescription infirmière", patient: "Mme N., 63 ans",
        facts: ["Fièvre 38,6 °C, céphalées", "Pas de prescription d'antipyrétique en cours", "Pas d'allergie, fonction hépatique normale"],
        actions: [
          { t: "Prescrire et administrer du paracétamol", ok: ["A"],
            why: "Les antalgiques de palier 1, y compris dans leur indication antipyrétique, peuvent être prescrits et administrés par l'infirmier.",
            base: "Rôle propre et prescription infirmière (arrêté actes, art. 1-III ; arrêté prescription, V-1)", src: ["arr_actes", "arr_presc"] },
          { t: "Prescrire une NFS devant ces symptômes", ok: ["A", "P"],
            why: "La NFS fait partie des examens que vous pouvez prescrire devant des symptômes évocateurs d'une pathologie. À coordonner avec le médecin pour éviter les doublons.",
            base: "Prescription infirmière (arrêté prescription, VI)", src: ["arr_presc"] },
          { t: "Prescrire une CRP et des hémocultures", ok: ["P"],
            k: { A: "legal" },
            why: "Ni la CRP ni les hémocultures ne figurent dans la liste des examens prescrits par l'infirmier. Il faut une prescription ou un protocole médical.",
            base: "Hors de la liste de prescription infirmière", src: ["arr_presc"] },
          { t: "Tracer la prescription infirmière dans le dossier patient", ok: ["A"],
            why: "Toute prescription infirmière doit être inscrite au dossier patient ou au dossier médical partagé.",
            base: "Arrêté prescription, art. 2", src: ["arr_presc"] },
          { t: "Mettre des précautions complémentaires « par prudence » faute de diagnostic", ok: ["X"],
            why: "Une fièvre isolée, sans signe respiratoire, digestif ou cutané, ne justifie pas de précautions complémentaires : les précautions standard suffisent. Les précautions inutiles ont un coût pour le patient isolé.",
            base: "Pertinence des précautions", src: ["sf2h_pcc"] }
        ],
        memo: { title: "Prescription infirmière : utile, limitée, tracée", points: ["Paracétamol, NFS, ionogramme, ECBU : dans votre liste.", "CRP, hémocultures, coproculture, C. difficile : prescription médicale ou protocole.", "Toujours tracer ; pas de précautions sans indication."] }
      }
    ]
  },
  {
    id: 3, code: "M3", title: "Nuit et organisation", unit: "Garde de nuit, puis réunion d'équipe",
    intro: "La nuit, le médecin est loin et l'EOH absente. Ce que vous décidez seul dans les premières heures pèse lourd.",
    situations: [
      {
        title: "Entrée de nuit, retour de l'étranger", tag: "BHRe", patient: "M. A., 58 ans, admis à 23 h",
        facts: ["Hospitalisé 10 jours à l'étranger il y a 3 mois", "Admis pour décompensation cardiaque", "Le service n'a qu'une chambre individuelle libre"],
        actions: [
          { t: "Repérer l'antécédent d'hospitalisation à l'étranger dans l'année au recueil d'entrée", ok: ["A"], crit: true,
            why: "Le HCSP 2026 recommande de rechercher les BHRe chez tout patient hospitalisé à l'étranger dans l'année, y compris moins de 24 h. Ce repérage dès l'admission est le premier maillon.",
            base: "Rôle propre : évaluation et recueil de données (arrêté actes, art. 1-I) ; HCSP 2026, R58", src: ["hcsp_bhre26", "cpias_bhre26", "arr_actes"] },
          { t: "L'installer en chambre individuelle avec précautions contact dès l'admission", ok: ["A"], crit: true,
            delegationRisk: "Confier la décision et l'organisation des précautions à l'ASD peut laisser le patient à risque en secteur partagé pendant la nuit. L'ASD peut aider à l'installation.",
            why: "Chambre individuelle avec sanitaires, précautions standard et contact : c'est la mesure d'hospitalisation retenue pour les porteurs et les patients à risque. Attendre le matin expose les autres patients pendant la nuit.",
            base: "Rôle propre, procédure d'établissement (HCSP 2026, R19)", src: ["hcsp_bhre26", "cpias_bhre26"] },
          { t: "Réaliser l'écouvillonnage rectal de dépistage", ok: ["P"],
            k: { A: "legal" },
            why: "Le dépistage est indiqué, mais un prélèvement de muqueuse relève d'une prescription ou d'un protocole médical. Le bon outil : un protocole de dépistage à l'admission, signé, qui vous permet de prélever la nuit sans attendre.",
            base: "Rôle sur prescription ou protocole (arrêté actes, art. 4-I ; R. 4311-6, 2°)", src: ["arr_actes", "decret", "cpias_bhre26"] },
          { t: "Confier à l'aide-soignant le bionettoyage quotidien de la chambre et des sanitaires", ok: ["AS", "A"],
            why: "L'entretien de l'environnement en prévention des IAS peut être confié à l'aide-soignant. Pour les BHRe : biocide normé, pas de microfibre à l'eau seule, chambre en dernier.",
            base: "Délégable à l'AS (arrêté actes, art. 2-B) ; HCSP 2026, R75 et R78", src: ["arr_actes", "cpias_bhre26"] },
          { t: "Demander son transfert dans un autre établissement pour éviter le risque", ok: ["X"],
            why: "Le statut de porteur ou de patient à risque ne doit pas faire obstacle aux soins ni au transfert, et ne justifie pas de refuser une admission.",
            base: "HCSP 2026, R29 à R31 et R40", src: ["cpias_bhre26"] }
        ],
        memo: { title: "Admission à risque BHRe : la nuit compte", points: ["Repérage et chambre individuelle avec précautions contact : votre initiative, dès l'entrée.", "Dépistage rectal : prescription ou protocole d'admission signé.", "Ne jamais refuser une admission ou un transfert pour ce motif."] }
      },
      {
        title: "Démangeaisons nocturnes", tag: "Gale", patient: "Mme V., 89 ans, venue d'EHPAD",
        facts: ["L'aide-soignante signale des lésions de grattage entre les doigts et aux poignets", "Prurit à prédominance nocturne", "Admise hier"],
        actions: [
          { t: "L'aide-soignante repère les lésions et vous les signale", ok: ["AS", "A"],
            k: { P: "legal" },
            why: "Le repérage des parasitoses externes fait partie des actes que vous pouvez confier à l'aide-soignant. Votre rôle : évaluer et alerter le médecin pour le diagnostic.",
            base: "Délégable à l'AS : repérage de parasitoses externes (arrêté actes, art. 2-B)", src: ["arr_actes"] },
          { t: "Mettre en place les précautions contact gale (gants, surblouse à manches longues)", ok: ["A", "P"], crit: true,
            delegationRisk: "L'ASD participe à l'application des mesures. Lui confier leur déclenchement peut prolonger les contacts non protégés dès la suspicion.",
            why: "Les précautions se posent dès la suspicion. Selon les référentiels et procédures, elles sont mises en place à l'initiative infirmière ou sur prescription médicale : les deux colonnes sont acceptées. Ne rien faire est une erreur critique.",
            base: "HCSP 2012 ; procédure de l'établissement", src: ["hcsp_gale"] },
          { t: "Se limiter à la friction hydroalcoolique après chaque contact", ok: ["X"],
            k: { A: "risk", AS: "risk", P: "risk" },
            why: "Les produits hydroalcooliques sont inefficaces sur les sarcoptes : lavage des mains au savon doux, séchage, puis friction.",
            base: "HCSP 2012", src: ["hcsp_gale"] },
          { t: "Prescrire l'ivermectine", ok: ["X"],
            k: { A: "legal", AS: "legal", P: "legal" },
            why: "Le traitement de la patiente et des contacts est une prescription médicale.",
            base: "Hors de la liste de prescription infirmière", src: ["arr_presc", "hcsp_gale"] },
          { t: "Faire laver le linge de la patiente à 60 °C (ou le traiter par acaricide), en surblouse et gants", ok: ["AS", "A"],
            why: "Le lavage en machine à 60 °C décontamine efficacement le linge. Cette gestion peut être confiée à l'aide-soignant.",
            base: "HCSP 2012 ; délégable (entretien de l'environnement, arrêté actes, art. 2-B)", src: ["hcsp_gale", "arr_actes"] }
        ],
        memo: { title: "Gale : le savon avant la friction", points: ["Repérage possible par l'aide-soignant ; alerte médicale.", "Précautions contact gale dès la suspicion, selon votre procédure.", "Lavage au savon puis friction ; linge à 60 °C ; traitement médical."] }
      },
      {
        title: "Toux depuis un mois", tag: "Tuberculose", patient: "M. S., 45 ans",
        facts: ["Toux productive depuis 4 semaines, sueurs nocturnes, amaigrissement de 6 kg", "Radiographie : image cavitaire du sommet droit", "Chambre double, porte ouverte"],
        actions: [
          { t: "Précautions air : chambre individuelle porte fermée, masque FFP2 pour les soignants, masque chirurgical pour le patient s'il sort", ok: ["A"], crit: true,
            delegationRisk: "Confier l'organisation des précautions respiratoires à l'ASD peut prolonger l'exposition en chambre double. L'ASD participe à l'application des mesures engagées.",
            why: "Une suspicion de tuberculose pulmonaire impose les précautions air dès la suspicion, sans attendre les résultats.",
            base: "Rôle propre, procédure de l'établissement (SF2H 2024)", src: ["sf2h_resp", "splf_tb"] },
          { t: "Recueillir trois échantillons d'expectoration", ok: ["P"],
            k: { A: "legal" },
            why: "La collecte de sécrétions pour analyse relève d'une prescription ou d'un protocole médical. Elle est à réaliser en chambre, porte fermée, pas dans un lieu commun.",
            base: "Rôle sur prescription (arrêté actes, art. 4-I)", src: ["arr_actes", "splf_tb"] },
          { t: "Lever les précautions air après un premier examen direct négatif", ok: ["X"],
            why: "Un seul examen direct négatif ne suffit pas à lever les précautions. La levée est une décision médicale, avec l'EOH, selon les critères en vigueur.",
            base: "Recommandations tuberculose 2025", src: ["splf_tb"] },
          { t: "Établir vous-même la liste des contacts et prévenir le CLAT", ok: ["X"],
            k: { A: "legal", AS: "legal", P: "excess" },
            why: "L'enquête autour d'un cas relève du médecin, de l'EOH et du CLAT après confirmation. Vous y contribuez en traçant qui est entré dans la chambre et quand.",
            base: "Coordination (arrêté actes, art. 1-VI) ; recommandations tuberculose 2025", src: ["splf_tb", "arr_actes"] },
          { t: "Tracer les entrées dans la chambre et informer l'EOH", ok: ["A"],
            why: "La traçabilité et l'information de l'EOH facilitent l'enquête autour du cas.",
            base: "Rôle propre : traçabilité et coordination", src: ["decret", "arr_actes"] }
        ],
        memo: { title: "Suspicion de tuberculose : air, tout de suite", points: ["Précautions air dès la suspicion : votre initiative.", "Expectorations : sur prescription ou protocole.", "Levée et enquête autour du cas : médecin, EOH, CLAT."] }
      },
      {
        title: "Trois diarrhées en cinq jours", tag: "Cas groupés", patient: "Réunion d'équipe du lundi",
        facts: ["Trois patients du même couloir ont présenté une diarrhée associée aux soins", "Deux recherches de C. difficile positives", "La cadre vous demande ce que l'équipe peut faire"],
        actions: [
          { t: "Alerter l'EOH sans attendre la réunion mensuelle", ok: ["A"], crit: true,
            delegationRisk: "En présence de cas groupés, l'IDE s'assure que l'EOH est informée rapidement. L'ASD peut signaler ses observations. Lui transférer l'alerte peut retarder la réponse collective.",
            why: "Des cas groupés sont un critère de signalement des IAS. L'alerte précoce de l'EOH permet de limiter l'ampleur de l'épidémie.",
            base: "Rôle propre : alerte et coordination ; article R. 1413-79 du CSP", src: ["r1413", "esin"] },
          { t: "Saisir vous-même le signalement dans e-SIN", ok: ["X"],
            k: { A: "legal", AS: "legal", P: "legal" },
            why: "L'application e-SIN est réservée au praticien en hygiène et au responsable du signalement de l'établissement. Votre rôle : le signalement interne à l'EOH.",
            base: "Organisation du signalement externe (e-SIN)", src: ["esin", "esin_faq"] },
          { t: "Renforcer le bionettoyage sporicide quotidien des chambres et sanitaires, confié aux aides-soignants", ok: ["AS", "A"],
            why: "Les spores de C. difficile résistent aux détergents-désinfectants usuels : un produit sporicide est nécessaire. L'entretien de l'environnement peut être confié à l'aide-soignant.",
            base: "Délégable à l'AS (arrêté actes, art. 2-B)", src: ["arr_actes", "cpias_icd"] },
          { t: "Rechercher C. difficile chez tous les patients du service, y compris sans diarrhée", ok: ["X"],
            why: "Seules les selles diarrhéiques doivent être testées. Tester des patients sans diarrhée identifie des porteurs asymptomatiques et conduit à des traitements inutiles.",
            base: "Bon usage diagnostique", src: ["barbut_icd", "cpias_icd"] },
          { t: "Proposer un audit flash de l'hygiène des mains et de la gestion des excreta dans le service", ok: ["A"],
            why: "Proposer et mettre en œuvre un plan de prévention, et évaluer une situation collective, font désormais partie du rôle propre infirmier.",
            base: "Rôle propre : plan de prévention et évaluation de situation collective (arrêté actes, art. 1-III et 1-IX)", src: ["arr_actes"] }
        ],
        memo: { title: "Cas groupés : alerter vite, agir sur les pratiques", points: ["Alerte immédiate de l'EOH ; le signalement externe est fait par l'établissement.", "Bionettoyage sporicide ; tests seulement sur selles diarrhéiques.", "Vous pouvez proposer et conduire un plan de prévention."] }
      }
    ]
  }
];

/* Aide-mémoire « Qui fait quoi » */
const MEMO = [
  { group: "Je peux le faire en autonomie (rôle propre et prescription infirmière)", col: "A", rows: [
    ["Précautions complémentaires", "Mise en place dès la suspicion (contact, C. difficile, gouttelettes, air), dans le cadre de la procédure de l'établissement. Lecture proposée : le texte de 2026 ne les cite pas nommément ; elles relèvent du plan de prévention infirmier.", ["arr_actes", "sf2h_pcc", "sf2h_resp"]],
    ["Sondes", "Changement et retrait de sondes vésicales, rectales, gastriques et à oxygène (la pose reste sur prescription).", ["arr_actes"]],
    ["Surveillance", "Cathéters, sondes, drains, plaies, perfusions ; lecture des résultats biologiques et alerte du médecin.", ["arr_actes"]],
    ["Plaies", "Plaie aiguë simple et plaie chronique, hors exclusions ; prescription d'antiseptique (plaie souillée, 5 jours), de pansements, de supports anti-escarres.", ["arr_actes", "arr_presc"]],
    ["Examens", "Prescription d'ECBU, NFS, plaquettes, ionogramme, glycémie ; TROD (dont recueil de sécrétions nasales) et lecture.", ["arr_presc", "arr_actes"]],
    ["Vaccination", "Prescription et administration des vaccins du calendrier dès 11 ans (déclaration à l'Ordre), grippe dès 11 ans, COVID-19 dès 5 ans.", ["arr_actes", "arr_presc"]],
    ["Prévention et éducation", "Plan de prévention, éducation du patient et des proches, évaluation d'une situation collective, rédaction de protocoles de soins infirmiers.", ["arr_actes", "decret"]]
  ] },
  { group: "Je dois avoir une prescription médicale avant d'agir (ou un protocole médical signé)", col: "P", rows: [
    ["Prélèvements microbiologiques", "Selles (C. difficile), expectorations, écouvillons cutanés et muqueux (dépistage BHRe, PCR respiratoire), hémocultures.", ["arr_actes"]],
    ["Cathéters", "Pose et retrait d'un cathéter court ; retrait de midline ; retrait de cathéter central (médecin pouvant intervenir à tout moment).", ["arr_actes"]],
    ["Le levier du protocole", "Un protocole écrit, qualitatif et quantitatif, daté et signé par un médecin vaut prescription (R. 4311-6, 2°). Il permet d'agir la nuit sans attendre : dépistage à l'admission, retrait du CVP sur signes locaux, recherche de C. difficile.", ["decret"]]
  ] },
  { group: "Je peux déléguer à un ASD, sous ma responsabilité", col: "AS", rows: [
    ["Recueils", "Échantillons biologiques non invasifs (selles, urines) ; recueil aseptique d'urines en urgence, sauf prélèvement sur sonde pour examen microbiologique.", ["arr_actes"]],
    ["Environnement", "Entretien de l'environnement et prévention des IAS ; participation à la désinfection des dispositifs médicaux ; vidange des dispositifs de recueil.", ["arr_actes"]],
    ["Repérage", "Parasitoses externes, anomalies liées aux cathéters, sondes et drains ; surveillance de la personne en chambre d'isolement.", ["arr_actes"]]
  ] },
  { group: "Je ne fais pas", col: "X", rows: [
    ["Examens non pertinents", "Bandelette ou ECBU sans signe chez le patient sondé ; coproculture standard après 72 h ; recherche de C. difficile sur selles moulées ou en contrôle de guérison.", ["sf2h_iuas", "cpias_icd"]],
    ["Décisions médicales", "Antibiotique, antiviral, ivermectine ; levée des précautions air ; enquête autour d'un cas.", ["arr_presc"]],
    ["Signalement externe", "e-SIN est réservé au praticien en hygiène et au responsable du signalement : vous faites le signalement interne.", ["esin_faq"]]
  ] }
];

const GUIDE_QUESTIONS = {
  1: ["Dans notre service, qui pose les précautions contact devant une diarrhée la nuit ?", "Avons-nous un protocole médical signé pour la recherche de C. difficile ?", "Combien de nos patients sondés le sont encore sans indication claire ?"],
  2: ["Avons-nous un protocole de retrait du cathéter périphérique sur signes locaux ?", "Qui prélève l'ECBU sur sonde, et où ?", "Les infirmiers du service ont-ils déclaré leur activité de prescription vaccinale ?"],
  3: ["Que fait-on à 23 h devant un patient hospitalisé à l'étranger dans l'année ?", "Le circuit d'alerte vers l'EOH en cas de cas groupés est-il connu de tous ?", "Quel plan de prévention l'équipe infirmière pourrait-elle porter elle-même ?"]
};

/* Libellés courts pour l'aide-mémoire */
const SHORT = { arr_actes: "Arrêté actes 2026", arr_presc: "Arrêté prescription 2026", decret: "Décret 2025-1306", sf2h_pcc: "SF2H 2009", sf2h_resp: "SF2H 2024", sf2h_iuas: "SF2H-SPILF-AFU 2015", cpias_icd: "CPias BFC", esin_faq: "Santé publique France, e-SIN" };
