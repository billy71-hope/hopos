<div align="center">

# hopOS

**A cybersecurity & penetration-testing distribution — built in West Africa.**

Based on Debian 13 · GNOME desktop · hopAI assistant · Signed updates

![Version](https://img.shields.io/badge/version-1.0.0-111111?style=flat-square)
![Base](https://img.shields.io/badge/base-Debian%2013-a80030?style=flat-square)
![Price](https://img.shields.io/badge/price-free-2ea44f?style=flat-square)
![Size](https://img.shields.io/badge/ISO-~4.1%20GB-555?style=flat-square)

<br>

<a href="https://archive.org/download/hopos-1.0.0/hopOS-1.0.0.iso">
<img src="https://img.shields.io/badge/%E2%AC%87%20Download%20the%20ISO-4.1%20GB-2ea44f?style=for-the-badge&logo=linux&logoColor=white" alt="Download the hopOS ISO">
</a>

<sub>Direct, single-file download from archive.org.</sub>

</div>

---

## Verify your download

```bash
sha256sum hopOS-1.0.0.iso
```

Expected SHA-256:

```
a42b41b6be0710adf1042ae08877569b4864e6966e0f6bfe194590611ddcc885
```

---

## About

**hopOS** is a free-to-use operating system for learning and practising cybersecurity: audits, penetration testing, network analysis, forensics and training. It bundles security tools, an integrated assistant (**hopAI**) and a learning **Academy** in one clear interface. It runs live from a USB stick or installs to disk.

## Highlights

- Clean **GNOME desktop**, ready to use.
- **hopAI** — integrated assistant for your missions.
- **hopOS Academy** — Linux terminal mastery, networking, cryptography, CTF.
- **Security tools** — network, web and system analysis; heavy tools install on demand.
- **Signed updates** — cryptographically verified packages, online.

## Requirements

| Item | Recommended minimum |
|---|---|
| CPU | 64-bit (x86-64) |
| RAM | 4 GB (8 GB comfortable) |
| USB stick | 8 GB or more |
| Disk (install) | 25 GB or more |

## Create a bootable USB

1. Download the ISO and verify its SHA-256.
2. Flash it with [balenaEtcher](https://etcher.balena.io/) (Windows/macOS/Linux), [Rufus](https://rufus.ie/) (Windows), or on Linux: `sudo dd if=hopOS-1.0.0.iso of=/dev/sdX bs=4M status=progress oflag=sync` (replace `/dev/sdX` — check with `lsblk`).
3. Boot from the USB stick.

## Updates

```bash
sudo apt update && sudo apt upgrade
```

## License & use

hopOS is **free** to use (personal, educational and professional). Redistribution of the **unmodified** ISO is allowed. See [CONDITIONS-UTILISATION.md](CONDITIONS-UTILISATION.md). hopOS builds on Debian GNU/Linux and other third-party software, which remain under **their own respective licenses**.

---

<div align="center">
<sub>hopOS — created by <b>Hope ALLISSOU</b> · Cotonou, Benin.</sub>
</div>
