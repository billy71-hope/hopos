<div align="center">

# hopOS

**Distribution de cybersécurité et de test d'intrusion — conçue en Afrique de l'Ouest.**

Basée sur Debian 13 · Bureau GNOME · Assistant hopAI · Mises à jour signées

![Version](https://img.shields.io/badge/version-1.0.0-111111?style=flat-square)
![Base](https://img.shields.io/badge/base-Debian%2013-a80030?style=flat-square)
![Prix](https://img.shields.io/badge/prix-gratuit-2ea44f?style=flat-square)
![Taille](https://img.shields.io/badge/ISO-~4.1%20Go-555?style=flat-square)

<br>

<a href="https://archive.org/download/hopos-1.0.0/hopOS-1.0.0.iso">
<img src="https://img.shields.io/badge/%E2%AC%87%20T%C3%A9l%C3%A9charger%20l'ISO-4.1%20Go-2ea44f?style=for-the-badge&logo=linux&logoColor=white" alt="Télécharger l'ISO hopOS">
</a>

<sub>Téléchargement direct (un seul fichier) depuis archive.org.</sub>

</div>

---

## Vérifier le téléchargement

Après téléchargement, vérifie l'intégrité du fichier (empreinte SHA-256) :

```bash
sha256sum hopOS-1.0.0.iso
```

Le résultat doit être exactement :

```
a42b41b6be0710adf1042ae08877569b4864e6966e0f6bfe194590611ddcc885
```

Si l'empreinte ne correspond pas, le fichier est incomplet ou corrompu : recommence le téléchargement.

---

## Présentation

**hopOS** est un système d'exploitation libre d'utilisation, taillé pour l'apprentissage et la pratique de la cybersécurité : audits, tests d'intrusion, analyse réseau, investigation et formation. Il réunit dans une interface claire des outils de sécurité, un assistant intégré (**hopAI**) et une **Académie** pour progresser pas à pas.

Pensé pour les étudiants, les équipes de sécurité et les professionnels de la région, il fonctionne aussi bien en session live (depuis une clé USB) qu'en installation complète sur disque.

## Fonctionnalités clés

- **Bureau GNOME** épuré, en français, prêt à l'emploi.
- **hopAI** — assistant intégré pour t'accompagner sur tes missions (état machine, périmètre, notes, commandes à valider).
- **Académie hopOS** — modules d'apprentissage (maîtrise du terminal Linux, réseaux, cryptographie, CTF).
- **Outils de sécurité** — panoplie d'analyse réseau, web et système ; les outils lourds s'installent à la demande.
- **Mises à jour signées** — paquets vérifiés par signature cryptographique, installés en ligne via le gestionnaire du système.
- **Coffre, Bouclier, Anonymat, Radar** — applications maison pour le chiffrement, la protection, l'anonymat réseau et la découverte.

## Configuration requise

| Élément | Minimum recommandé |
|---|---|
| Processeur | 64 bits (x86-64) |
| Mémoire vive | 4 Go (8 Go confortable) |
| Clé USB | 8 Go ou plus |
| Stockage (installation) | 25 Go ou plus |

## Créer une clé USB bootable

1. Télécharge l'ISO (bouton ci-dessus) et vérifie son empreinte SHA-256.
2. Grave l'image sur une clé USB (⚠️ efface tout son contenu) :
   - **Windows / macOS / Linux** : [balenaEtcher](https://etcher.balena.io/) (le plus simple, multiplateforme).
   - **Windows** : [Rufus](https://rufus.ie/) (mode image/DD).
   - **Linux (ligne de commande)** : `sudo dd if=hopOS-1.0.0.iso of=/dev/sdX bs=4M status=progress oflag=sync` — remplace `/dev/sdX` par ta clé (vérifie bien avec `lsblk`).
3. Démarre l'ordinateur sur la clé (menu de démarrage / BIOS/UEFI).

## Mises à jour

Une fois hopOS installé, les mises à jour arrivent en ligne, signées, via le gestionnaire de paquets :

```bash
sudo apt update && sudo apt upgrade
```

## Licence & utilisation

hopOS est **gratuit** et **libre d'utilisation** (usage personnel, éducatif et professionnel). La redistribution de l'image ISO **non modifiée** est autorisée. Voir [CONDITIONS-UTILISATION.md](CONDITIONS-UTILISATION.md).

hopOS s'appuie sur Debian GNU/Linux et sur d'autres logiciels tiers, qui restent soumis à **leurs propres licences respectives**.

## Support

Une question, un bug, une suggestion ? Ouvre un sujet dans l'onglet **Issues** de ce dépôt.

---

<div align="center">
<sub>hopOS — créé par <b>Hope ALLISSOU</b> · Cotonou, Bénin.</sub>
</div>
