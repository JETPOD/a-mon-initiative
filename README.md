# À mon initiative

Serious game d'hygiène hospitalière pour les infirmiers des services : rôle propre infirmier et prévention des infections associées aux soins.

12 situations fictives réparties en 3 parcours (prise de poste du matin, gestes et dispositifs, nuit et organisation), 60 actions à trier en quatre colonnes :

- **Je peux le faire en autonomie** : rôle propre, y compris la prescription infirmière ;
- **Je dois avoir une prescription médicale avant d'agir** : prescription écrite, ou protocole médical daté et signé ;
- **Je peux déléguer à un ASD** : aide-soignant diplômé, sous la responsabilité de l'infirmier ;
- **Je ne fais pas** : acte inutile, inadapté ou hors du champ infirmier.

Chaque réponse est classée : bon réflexe, risque de transmission (erreur critique), vous aviez la main (attente inutile d'une prescription), hors de votre cadre, acte inutile, action oubliée.

## Cadre de référence

- Décret n° 2025-1306 du 24 décembre 2025 (articles R. 4311-1 à R. 4311-7 du CSP).
- Arrêté du 26 juin 2026 fixant la liste des actes et soins infirmiers.
- Arrêté du 26 juin 2026 fixant la liste des produits de santé et examens que les infirmiers peuvent prescrire.
- Recommandations SF2H, HCSP, CPias et sociétés savantes (liste complète dans la page Sources).

Lecture pédagogique des textes, à valider par l'EOH et la direction des soins ; le protocole local prévaut. Prototype v0.1, novembre 2026.

## Technique

Site statique (HTML, CSS, JavaScript), sans compte ni stockage. Attestation imprimable par palier (module commun `attestation.js`). Mesure d'audience : voir `ANALYTICS.md`.

Test du module d'attestation : `node --test tests/attestation-print.test.cjs`.
