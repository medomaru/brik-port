/**
 * BRIK MOHAMED AMINE — PORTFOLIO DATA CONFIGURATION
 * -------------------------------------------------------------------------
 * Edit this single file to update all projects, AuresOS specs, CTF events,
 * competitive programming stats, certifications, education, and links.
 * Entries marked [PLACEHOLDER] contain realistic starter data you can swap.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "BRIK MOHAMED AMINE",
    shortHandle: "BRIK",
    codeId: "S03", // Inspired by editorial cover stamps (e.g. A117)
    role: "3RD YEAR CYBERSECURITY STUDENT",
    tagline: "KERNEL HARDENING // EXPLOIT DEV // COMPETITIVE ALGORITHMS",
    verticalBanner: "LINUX ARCHITECT // CTF PLAYER // PROBLEM SOLVER",
    location: "ALGERIA // UTC+1",
    level: "YR.03",
    rankLabel: "CYBERSECURITY & SYSTEMS",
    heroStatLabel: "CYBERSEC // INDEX",
    heroStatValue: "0x03", // Big knocked-out display numeral
    heroStars: 5, // Out of 6
    heroSubMeta: "CYBERSECURITY // CTFS + CP",
    bio: "Third-year cybersecurity undergraduate focused on Linux engineering, offensive & defensive security, and algorithmic problem solving. Creator of AuresOS and active CTF & competitive programming contender.",
    availability: "OPEN TO INTERNSHIPS & RESEARCH COLLABS",
    // [PLACEHOLDER] Replace with your real links & PGP fingerprint
    links: {
      email: "amine.brik@example.com",
      github: "https://github.com/brik-amine",
      ctftime: "https://ctftime.org/",
      codeforces: "https://codeforces.com/",
      linkedin: "https://linkedin.com/",
      resume: "#contact"
    },
    pgpFingerprint: "4F9A 8C12 E03B 771D 9A40  B21E 6C08 119D 3F2A 88E1"
  },

  // Featured Project: AuresOS (aligned with auresos/index.html)
  auresOS: {
    codename: "AuresOS",
    version: "AMD64 // Ubuntu + KDE Plasma",
    status: "UBUNTU-BASED DISTRO",
    tagline: "An Ubuntu-based KDE Plasma desktop built for computer science students, developers, and cybersecurity professionals — built for people who write and break software.",
    architecture: "amd64 // Ubuntu-based",
    base: "Ubuntu (full apt & Ubuntu PPA support)",
    desktop: "KDE Plasma (Kickoff, Konsole, Dolphin, Spectacle)",
    installer: "Calamares (Dual-boot, NVIDIA & Wi-Fi ready)",
    requirements: "64-bit AMD/Intel CPU · 8 GB RAM recommended · 32 GB disk · UEFI",
    highlights: [
      "Built on Ubuntu so you get a huge package archive, apt & PPA support, and predictable updates without fighting a fresh install",
      "Curated KDE Plasma desktop with customizable themes, panels, widgets, tiling, activities, and signature olive, gold & parchment look",
      "Calamares installer with sensible defaults, NVIDIA & Wi-Fi handled cleanly, and full dual-boot support beside Windows or Linux",
      "Ships ready on first boot for CS coursework, software engineering, and security labs without a weekend of dependency hunting"
    ],
    specs: [
      { label: "BASE SYSTEM", value: "Ubuntu (apt + Ubuntu PPAs)" },
      { label: "DESKTOP ENV", value: "KDE Plasma (Konsole, Dolphin, Spectacle)" },
      { label: "INSTALLER", value: "Calamares (Dual-boot, NVIDIA & Wi-Fi)" },
      { label: "REQUIREMENTS", value: "64-bit AMD/Intel · 8 GB RAM · 32 GB Disk · UEFI" },
      { label: "AUDIENCE", value: "CS Students · Developers · Cybersecurity" },
      { label: "LICENSE", value: "Free to download, use, and study (Open Source)" }
    ],
    isoPackages: [
      { pkg: "git", role: "Version control" },
      { pkg: "gcc / g++ / make", role: "Native C/C++ toolchain" },
      { pkg: "python3", role: "pip + venv + scripting" },
      { pkg: "openjdk", role: "Java + Maven" },
      { pkg: "codium", role: "VS Codium editor" },
      { pkg: "docker.io", role: "Containers" },
      { pkg: "nodejs", role: "Node.js + npm" },
      { pkg: "wireshark", role: "Packet analysis" },
      { pkg: "nmap", role: "Network discovery" },
      { pkg: "ghidra", role: "Reverse engineering" },
      { pkg: "hashcat", role: "Hashing labs" },
      { pkg: "burpsuite", role: "Web security testing" }
    ],
    downloadUrl: "https://drive.google.com/file/d/1iwnYnCapFCP_I1RzPsqSzYVkhU11pOKN/view?usp=sharing"
  },

  ctf: {
    teamName: "AURES_SEC // SOLO & TEAM [PLACEHOLDER]",
    primaryRoles: ["CRYPTOGRAPHY", "PWN / BINARY", "REVERSE ENG.", "WEB EXPLOIT"],
    stats: [
      { label: "EVENTS PLAYED", value: "18+" },
      { label: "PRIMARY", value: "CRYPTO" },
      { label: "WRITEUPS", value: "4 FEATURED" }
    ],
    categoryBreakdown: [
      { name: "Cryptography (RSA / ECC / Symmetric)", pct: 88 },
      { name: "Binary Exploitation (Pwn)", pct: 80 },
      { name: "Reverse Engineering", pct: 78 },
      { name: "Web Security", pct: 72 },
      { name: "Forensics & OSINT", pct: 68 }
    ],
    cryptoWriteups: [
      {
        id: "rsa-hastad",
        code: "CRYPTO-01",
        title: "RSA Small Exponent & Hastad's Broadcast Attack",
        event: "Jeopardy CTF Practice [PLACEHOLDER]",
        difficulty: "MEDIUM",
        tags: ["RSA", "CRT", "e=3", "Number Theory"],
        summary: "Same unpadded flag m encrypted with e = 3 under three coprime 2048-bit moduli N1, N2, N3.",
        vulnerability: "Textbook RSA without OAEP padding and small public exponent e = 3 lets an attacker combine ciphertexts via the Chinese Remainder Theorem.",
        mathWalkthrough: [
          "1. Given c_i ≡ m^3 (mod N_i) for i ∈ {1, 2, 3} with gcd(N_i, N_j) = 1.",
          "2. Solve C ≡ c_i (mod N_i) using CRT modulo M = N_1 · N_2 · N_3.",
          "3. Because m < min(N_i), we have m^3 < N_1 · N_2 · N_3, so C = m^3 over ℤ (no wrap-around).",
          "4. Compute the exact integer cube root m = ⌊C^(1/3)⌋ to recover the plaintext."
        ],
        exploitCode: `from functools import reduce

def crt(remainders, moduli):
    M = reduce(lambda a, b: a * b, moduli)
    total = 0
    for r, n in zip(remainders, moduli):
        Mi = M // n
        total += r * Mi * pow(Mi, -1, n)
    return total % M

def integer_cuberoot(n):
    lo, hi = 0, 1 << ((n.bit_length() + 2) // 3 + 1)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid ** 3 <= n:
            lo = mid
        else:
            hi = mid - 1
    return lo

C = crt([c1, c2, c3], [N1, N2, N3])
m = integer_cuberoot(C)
print(m.to_bytes((m.bit_length() + 7) // 8, "big"))`
      },
      {
        id: "aes-padding-oracle",
        code: "CRYPTO-02",
        title: "AES-CBC PKCS#7 Padding Oracle Decryption",
        event: "Web/Crypto Challenge [PLACEHOLDER]",
        difficulty: "MEDIUM-HARD",
        tags: ["AES-CBC", "PKCS#7", "Side-Channel"],
        summary: "Cookie decryption endpoint returns distinct HTTP 500 on invalid PKCS#7 padding vs 403 on valid padding with bad JSON.",
        vulnerability: "In CBC mode, P_i = D_K(C_i) ⊕ C_{i-1}. Flipping bytes in C_{i-1} directly controls the decrypted plaintext block P_i and leaks intermediate bytes D_K(C_i) one byte at a time.",
        mathWalkthrough: [
          "1. Target block C_i with a forged predecessor block C'_{i-1} (16 bytes).",
          "2. For byte index j from 15 down to 0, set suffix bytes j+1..15 to produce padding value p = 16 - j.",
          "3. Brute-force byte g ∈ [0..255] for C'_{i-1}[j] until the oracle accepts PKCS#7 padding.",
          "4. Recover intermediate byte I_i[j] = g ⊕ p, then plaintext P_i[j] = I_i[j] ⊕ C_{i-1}[j]."
        ],
        exploitCode: `def decrypt_block(oracle, prev_block, target_block):
    intermediate = bytearray(16)
    plaintext = bytearray(16)
    for idx in range(15, -1, -1):
        pad = 16 - idx
        forged = bytearray(16)
        for k in range(idx + 1, 16):
            forged[k] = intermediate[k] ^ pad
        for guess in range(256):
            forged[idx] = guess
            if oracle(bytes(forged) + target_block):
                intermediate[idx] = guess ^ pad
                plaintext[idx] = intermediate[idx] ^ prev_block[idx]
                break
    return bytes(plaintext)`
      },
      {
        id: "ecdsa-nonce-reuse",
        code: "CRYPTO-03",
        title: "ECDSA Private Key Recovery via Nonce Reuse",
        event: "Regional CTF [PLACEHOLDER]",
        difficulty: "MEDIUM",
        tags: ["ECDSA", "secp256k1", "Nonce Reuse"],
        summary: "Signing service reused the ephemeral random scalar k across two distinct token hashes z1 and z2, yielding identical r values.",
        vulnerability: "ECDSA relies on fresh per-signature randomness k. Reusing k gives two linear equations in two unknowns (k and private key d) modulo curve order n.",
        mathWalkthrough: [
          "1. Observe r_1 = r_2 = r across signatures (r, s_1) and (r, s_2) for hashes z_1, z_2.",
          "2. Since s_1 ≡ k^(-1)(z_1 + r·d) (mod n) and s_2 ≡ k^(-1)(z_2 + r·d) (mod n):",
          "3. Subtract: (s_1 - s_2)·k ≡ z_1 - z_2 (mod n) ⇒ k ≡ (z_1 - z_2)·(s_1 - s_2)^(-1) (mod n).",
          "4. Substitute k back to solve private key: d ≡ r^(-1)·(s_1·k - z_1) (mod n)."
        ],
        exploitCode: `def recover_ecdsa_key(z1, s1, z2, s2, r, n):
    k = ((z1 - z2) * pow(s1 - s2, -1, n)) % n
    d = ((s1 * k - z1) * pow(r, -1, n)) % n
    return k, d

# Verify recovered private scalar d against public key Q = d * G
k, d = recover_ecdsa_key(z1, s1, z2, s2, r, CURVE_ORDER)
print(f"Recovered nonce k = {hex(k)}")
print(f"Recovered key   d = {hex(d)}")`
      },
      {
        id: "lcg-state-recovery",
        code: "CRYPTO-04",
        title: "Breaking Unknown-Modulus LCG PRNG Streams",
        event: "HackNight CTF [PLACEHOLDER]",
        difficulty: "EASY-MEDIUM",
        tags: ["PRNG", "LCG", "GCD", "Modular"],
        summary: "Challenge keystream derived from X_{i+1} = (a·X_i + c) mod m with secret parameters (a, c, m) and 6 consecutive outputs leaked.",
        vulnerability: "Linear Congruential Generators are algebraically deterministic. Second-order differences cancel c and create exact multiples of modulus m.",
        mathWalkthrough: [
          "1. Compute first differences T_i = X_{i+1} - X_i so T_{i+1} ≡ a·T_i (mod m).",
          "2. Notice U_i = T_{i+2}·T_i - T_{i+1}^2 ≡ 0 (mod m) for every i.",
          "3. Take m = gcd(U_0, U_1, U_2, ...) to recover the hidden modulus m.",
          "4. Solve a ≡ T_1 · T_0^(-1) (mod m) and c ≡ X_1 - a·X_0 (mod m)."
        ],
        exploitCode: `import math

def crack_lcg(states):
    diffs = [s1 - s0 for s0, s1 in zip(states, states[1:])]
    zeroes = [t2 * t0 - t1 * t1 for t0, t1, t2 in zip(diffs, diffs[1:], diffs[2:])]
    m = abs(math.gcd(*zeroes))
    a = (diffs[1] * pow(diffs[0], -1, m)) % m
    c = (states[1] - a * states[0]) % m
    return a, c, m

a, c, m = crack_lcg(leaked_outputs)
next_val = (a * leaked_outputs[-1] + c) % m`
      }
    ]
  },

  competitiveProgramming: {
    primaryHandle: "brik_amine [PLACEHOLDER]",
    platforms: [
      { name: "Codeforces", rating: "1650* [PLACEHOLDER]", rank: "EXPERT TRACK", solved: "420+" },
      { name: "LeetCode / AtCoder", rating: "1900+ [PLACEHOLDER]", rank: "CONSISTENT", solved: "310+" },
      { name: "ICPC / National", rating: "REGIONALIST [PLACEHOLDER]", rank: "TEAM CODER", solved: "CONTESTS" }
    ],
    languages: ["C++20 (Primary)", "Rust", "Python 3", "C"],
    strengths: [
      "Dynamic Programming & Bitmasking",
      "Graph Theory, Shortest Paths & Flows",
      "Number Theory & Modular Arithmetic",
      "Segment Trees, DSU & Greedy Proofs"
    ]
  },

  educationAndCerts: [
    {
      period: "2024 — PRESENT",
      type: "DEGREE",
      title: "B.Sc. / Engineering Track in Cybersecurity (3rd Year)",
      org: "Computer Science & Security Faculty [PLACEHOLDER]",
      details: "Core coursework: Operating Systems Internals, Network Security, Applied Cryptography, Compiler Design, Algorithms & Data Structures, System Administration."
    },
    {
      period: "2025 — 2026",
      type: "CERT / LAB",
      title: "Junior Penetration Tester / Practical Security Labs [PLACEHOLDER]",
      org: "eJPT / Hack The Box / TryHackMe",
      details: "Hands-on offensive & defensive methodology: enumeration, Linux/AD privilege escalation, web exploitation, and packet forensics."
    },
    {
      period: "2024 — 2025",
      type: "SYSTEMS",
      title: "Linux Engineering & Security Distribution Track",
      org: "AuresOS Development",
      details: "Built an Ubuntu-based KDE Plasma distribution with Calamares installation, hardware/Wi-Fi/NVIDIA defaults, and preinstalled developer & cybersecurity stacks."
    }
  ]
};
