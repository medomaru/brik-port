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
    sho/**
 * BRIK MOHAMED AMINE — PORTFOLIO DATA CONFIGURATION
 * -------------------------------------------------------------------------
 * Single source of truth for profile metadata, AuresOS specs, CTF operations,
 * cryptography writeups, competitive programming stats, and education log.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "BRIK MOHAMED AMINE",
    shortHandle: "BRIK",
    codeId: "S03",
    role: "3RD YEAR CYBERSECURITY STUDENT",
    tagline: "APPLIED CRYPTOGRAPHY // LINUX ENGINEERING // COMPETITIVE ALGORITHMS",
    verticalBanner: "CRYPTO CTF PLAYER // LINUX ARCHITECT // PROBLEM SOLVER",
    location: "ALGERIA // UTC+1",
    level: "YR.03",
    rankLabel: "CYBERSECURITY & SYSTEMS",
    heroStatLabel: "CRYPTO // INDEX",
    heroStatValue: "0x03",
    heroStars: 5,
    heroSubMeta: "CRYPTO CTFS // AURESOS + CP",
    bio: "Third-year cybersecurity undergraduate focused on CTF cryptography (RSA, AES modes, elliptic curves, PRNGs, lattices), Linux systems engineering, and algorithmic problem solving. Creator of AuresOS and active CTF contender.",
    availability: "OPEN TO INTERNSHIPS & SECURITY RESEARCH COLLABS",
    links: {
      email: "contact@aures-os.org",
      github: "https://github.com/medomaru",
      cryptohack: "https://cryptohack.org/",
      ctftime: "https://ctftime.org/",
      codeforces: "https://codeforces.com/",
      linkedin: "https://www.linkedin.com/"
    },
    pgpFingerprint: "9D42 1F8E C07A 5B31 6E24  A819 3C0F 74B2 E195 0A6D"
  },

  // Featured Project: AuresOS
  auresOS: {
    codename: "AuresOS",
    version: "AMD64 // Ubuntu + KDE Plasma",
    status: "UBUNTU-BASED DISTRO",
    tagline: "An Ubuntu-based KDE Plasma desktop built for computer science students, developers, and cybersecurity practitioners — engineered for people who write and break software.",
    architecture: "amd64 // Ubuntu-based",
    base: "Ubuntu (full apt & Ubuntu PPA support)",
    desktop: "KDE Plasma (Kickoff, Konsole, Dolphin, Spectacle)",
    installer: "Calamares (Dual-boot, NVIDIA & Wi-Fi ready)",
    requirements: "64-bit AMD/Intel CPU · 8 GB RAM recommended · 32 GB disk · UEFI",
    highlights: [
      "Built on Ubuntu for full apt & PPA package access, predictable kernel updates, and smooth compatibility with SageMath, Docker, and CTF tooling",
      "Curated KDE Plasma desktop with customizable panels, tiling, activities, and a signature olive, gold & parchment palette",
      "Calamares installer with clean UEFI partitioning, NVIDIA & Wi-Fi drivers out of the box, and dual-boot support beside Windows or Linux",
      "Ready on first boot for CS coursework, cryptography labs, reverse engineering, and systems programming without dependency hunting"
    ],
    specs: [
      { label: "BASE SYSTEM", value: "Ubuntu (apt + Ubuntu PPAs)" },
      { label: "DESKTOP ENV", value: "KDE Plasma (Konsole, Dolphin, Spectacle)" },
      { label: "INSTALLER", value: "Calamares (Dual-boot, NVIDIA & Wi-Fi)" },
      { label: "REQUIREMENTS", value: "64-bit AMD/Intel · 8 GB RAM · 32 GB Disk · UEFI" },
      { label: "AUDIENCE", value: "CS Students · Developers · Cybersecurity" },
      { label: "LICENSE", value: "Open Source — Free to download, use & study" }
    ],
    isoPackages: [
      { pkg: "git", role: "Version control" },
      { pkg: "gcc / g++ / make", role: "Native C/C++ toolchain" },
      { pkg: "python3", role: "pip + venv + crypto scripting" },
      { pkg: "openjdk", role: "Java + Maven" },
      { pkg: "codium", role: "VS Codium editor" },
      { pkg: "docker.io", role: "Isolated CTF containers" },
      { pkg: "nodejs", role: "Node.js + npm" },
      { pkg: "wireshark", role: "Packet analysis" },
      { pkg: "nmap", role: "Network discovery" },
      { pkg: "ghidra", role: "Reverse engineering" },
      { pkg: "hashcat", role: "GPU/CPU hash auditing" },
      { pkg: "burpsuite", role: "Web security testing" }
    ],
    downloadUrl: "https://drive.google.com/file/d/1iwnYnCapFCP_I1RzPsqSzYVkhU11pOKN/view?usp=sharing"
  },

  ctf: {
    teamName: "AURES_SEC // CRYPTO & OFFENSIVE",
    primaryRoles: ["CRYPTOGRAPHY", "NUMBER THEORY", "PWN / REVERSE ENG.", "WEB EXPLOIT"],
    stats: [
      { label: "FOCUS", value: "CRYPTO" },
      { label: "WRITEUPS", value: "8 SOLVES" },
      { label: "TOOLKIT", value: "SAGE/PY" }
    ],
    categoryBreakdown: [
      { name: "Public-Key Crypto (RSA · Wiener · Hastad · Coppersmith)", pct: 92 },
      { name: "Symmetric & Modes (AES-CBC · AES-GCM · Padding Oracles)", pct: 88 },
      { name: "Elliptic Curves & PRNG (ECDSA · Invalid Curve · MT19937)", pct: 86 },
      { name: "Binary Exploitation & Reverse Engineering", pct: 76 },
      { name: "Web Security & Network Forensics", pct: 72 }
    ],
    cryptoTracks: [
      {
        name: "RSA & Lattice Attack Playbook",
        tag: "NUMBER THEORY",
        meta: "CRT · Continued Fractions · LSB Oracles · Modular Roots",
        note: "Exploiting small public/private exponents, shared factors via batch GCD, common-modulus pairs, and parity leaks over Z_N."
      },
      {
        name: "Symmetric Modes & Authenticated Encryption",
        tag: "AES / GF(2^128)",
        meta: "CBC Padding Oracles · CTR Keystream Reuse · GCM Forbidden Attack",
        note: "Breaking PKCS#7 error side-channels, recovering GHASH authentication key H under nonce reuse, and forging valid GCM tags."
      },
      {
        name: "Elliptic Curves & Deterministic PRNGs",
        tag: "ECC / PRNG",
        meta: "secp256k1 Nonce Reuse · Invalid Curve Twist · MT19937 · LCG",
        note: "Algebraic key recovery from reused ephemeral scalars, small-subgroup Pohlig-Hellman queries, and full 624-word Mersenne Twister cloning."
      },
      {
        name: "Core CTF Cryptography Stack",
        tag: "TOOLING",
        meta: "SageMath · PyCryptodome · gmpy2 · z3-solver · fpylll · pwntools",
        note: "Automated Python/Sage exploit harnesses for lattice reduction (LLL/BKZ), finite-field polynomial roots, and remote socket interaction."
      }
    ],
    cryptoWriteups: [
      {
        id: "rsa-hastad",
        code: "CRYPTO-01",
        category: "RSA",
        title: "RSA Small Exponent & Hastad's Broadcast Attack",
        event: "CryptoHack · Public-Key RSA",
        difficulty: "MEDIUM",
        tags: ["RSA", "CRT", "e=3", "Number Theory"],
        summary: "Same unpadded flag m encrypted with e = 3 under three pairwise-coprime 2048-bit moduli N1, N2, N3.",
        vulnerability: "Textbook RSA without OAEP padding and small public exponent e = 3 allows combining ciphertexts via the Chinese Remainder Theorem so the cube never wraps modulo M = N1·N2·N3.",
        mathWalkthrough: [
          "Given c_i ≡ m^3 (mod N_i) for i ∈ {1, 2, 3} with gcd(N_i, N_j) = 1.",
          "Solve C ≡ c_i (mod N_i) using CRT modulo M = N_1 · N_2 · N_3.",
          "Since m < min(N_i), we have m^3 < N_1 · N_2 · N_3, so C = m^3 exactly over ℤ.",
          "Compute the exact integer cube root m = ⌊C^(1/3)⌋ via binary search to recover the flag."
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
        id: "rsa-wiener",
        code: "CRYPTO-02",
        category: "RSA",
        title: "RSA Wiener's Attack via Continued Fractions",
        event: "picoCTF · RSA & Continued Fractions",
        difficulty: "MEDIUM-HARD",
        tags: ["RSA", "Wiener", "Continued Fractions", "Small d"],
        summary: "Server uses a huge public exponent e ≈ N to mask a tiny private exponent d < N^(1/4) / 3 for fast decryption.",
        vulnerability: "When d < (1/3) · N^(1/4), k/d is an extraordinarily close rational approximation to e/N and must appear among the continued-fraction convergents of e/N.",
        mathWalkthrough: [
          "From e·d − k·φ(N) = 1, divide by d·φ(N) to get |e/φ(N) − k/d| = 1 / (d·φ(N)).",
          "Because φ(N) ≈ N, k/d appears as a convergent of the continued fraction expansion of e/N.",
          "For each convergent (k, d) with k > 0 and (e·d − 1) divisible by k, compute candidate φ = (e·d − 1) / k.",
          "Solve x^2 − (N − φ + 1)x + N = 0 over ℤ; an integer root pair (p, q) with p·q = N confirms d."
        ],
        exploitCode: `import math

def continued_fraction(n, d):
    cf = []
    while d:
        q, r = divmod(n, d)
        cf.append(q)
        n, d = d, r
    return cf

def convergents(cf):
    p0, p1, q0, q1 = 0, 1, 1, 0
    for a in cf:
        p0, p1 = p1, a * p1 + p0
        q0, q1 = q1, a * q1 + q0
        yield p1, q1

def wiener_attack(e, n):
    for k, d in convergents(continued_fraction(e, n)):
        if k == 0 or (e * d - 1) % k != 0:
            continue
        phi = (e * d - 1) // k
        b = n - phi + 1
        disc = b * b - 4 * n
        if disc >= 0:
            s = math.isqrt(disc)
            if s * s == disc and (b + s) % 2 == 0:
                p, q = (b + s) // 2, (b - s) // 2
                if p * q == n:
                    return d
    return None

d = wiener_attack(e, N)
m = pow(c, d, N)
print(m.to_bytes((m.bit_length() + 7) // 8, "big"))`
      },
      {
        id: "rsa-lsb-oracle",
        code: "CRYPTO-03",
        category: "RSA",
        title: "RSA LSB Parity Oracle Binary Search",
        event: "CryptoHack · Padding & Side-Channels",
        difficulty: "MEDIUM-HARD",
        tags: ["RSA", "LSB Oracle", "Malleability", "Fraction"],
        summary: "Decryption oracle returns only the least significant bit (m mod 2) of any submitted ciphertext c'.",
        vulnerability: "Multiplicative homomorphism c' = c · 2^e (mod N) doubles the underlying plaintext modulo N, leaking whether 2·m wrapped past N via parity flip.",
        mathWalkthrough: [
          "Start with exact rational interval [lo, hi] = [0, N] using Python Fractions to prevent rounding drift.",
          "At step i, query oracle on c_i = c · (2^i)^e mod N, which decrypts to (2^i · m) mod N.",
          "Because N is odd, parity = 1 indicates an odd number of wrap-arounds: update lo = (lo + hi) / 2; else hi = (lo + hi) / 2.",
          "After ⌈log2(N)⌉ queries the interval width is < 1, uniquely pinning m (verify c == m^e mod N)."
        ],
        exploitCode: `from fractions import Fraction

def lsb_oracle_attack(oracle, c, e, n):
    lo, hi = Fraction(0), Fraction(n)
    mult = pow(2, e, n)
    cur = c
    for _ in range(n.bit_length()):
        cur = (cur * mult) % n
        mid = (lo + hi) / 2
        if oracle(cur) == 1:
            lo = mid
        else:
            hi = mid
    for cand in range(int(lo) - 1, int(hi) + 2):
        if pow(cand, e, n) == c:
            return cand
    return int(hi)

m = lsb_oracle_attack(query_lsb, c, e, N)
print(m.to_bytes((m.bit_length() + 7) // 8, "big"))`
      },
      {
        id: "aes-padding-oracle",
        code: "CRYPTO-04",
        category: "SYMMETRIC",
        title: "AES-CBC PKCS#7 Padding Oracle Decryption",
        event: "Web/Crypto · CBC Mode Exploitation",
        difficulty: "MEDIUM-HARD",
        tags: ["AES-CBC", "PKCS#7", "Oracle", "Block Cipher"],
        summary: "Token verification endpoint returns distinct HTTP 500 on invalid PKCS#7 padding vs HTTP 403 on valid padding with malformed JSON.",
        vulnerability: "In CBC mode, P_i = D_K(C_i) ⊕ C_{i-1}. Mutating bytes of C_{i-1} lets an attacker force valid padding bytes 0x01..0x10 and recover every intermediate byte D_K(C_i).",
        mathWalkthrough: [
          "Isolate target block C_i alongside a 16-byte forged predecessor block C'_{i-1}.",
          "Iterate byte index j from 15 down to 0, setting suffix bytes j+1..15 to yield target pad p = 16 − j.",
          "Test all 256 values for byte g = C'_{i-1}[j] until the oracle reports valid PKCS#7 padding.",
          "Extract intermediate byte I_i[j] = g ⊕ p and recover plaintext P_i[j] = I_i[j] ⊕ C_{i-1}[j]."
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
    return bytes(plaintext)

blocks = [iv] + [ct[i:i+16] for i in range(0, len(ct), 16)]
pt = b"".join(decrypt_block(oracle, b0, b1) for b0, b1 in zip(blocks, blocks[1:]))`
      },
      {
        id: "aes-gcm-forbidden",
        code: "CRYPTO-05",
        category: "SYMMETRIC",
        title: "AES-GCM Forbidden Attack & GHASH Tag Forgery",
        event: "CryptoHack · Authenticated Encryption",
        difficulty: "HARD",
        tags: ["AES-GCM", "GF(2^128)", "Nonce Reuse", "GHASH"],
        summary: "API encrypts two 1-block commands under the same AES-GCM key and 96-bit nonce, leaking both ciphertexts and tags.",
        vulnerability: "AES-GCM computes tag T = GHASH_H(AAD, C) ⊕ E_K(J_0). Reusing a nonce keeps E_K(J_0) constant, so XORing two tags cancels the mask and leaves a polynomial in GF(2^128) whose root is H = E_K(0).",
        mathWalkthrough: [
          "For 1-block ciphertexts C_1, C_2 with empty AAD and equal lengths L: T_1 ⊕ T_2 = (C_1 ⊕ C_2) · H^2 in GF(2^128).",
          "Invert (C_1 ⊕ C_2) in GF(2^128) via Fermat's Little Theorem: x^(-1) = x^(2^128 − 2) to obtain H^2.",
          "In characteristic 2, squaring is the Frobenius automorphism, so H = (H^2)^(2^127) recovers the auth key.",
          "Forge a valid tag for arbitrary ciphertext C' (via CTR bit-flipping) as T' = T_1 ⊕ (C_1 ⊕ C') · H^2."
        ],
        exploitCode: `R = 0xE1000000000000000000000000000000

def gf_mul(x, y):
    z = 0
    for i in range(127, -1, -1):
        if (y >> i) & 1:
            z ^= x
        x = ((x >> 1) ^ R) if (x & 1) else (x >> 1)
    return z

def gf_pow(x, e):
    res = 1 << 127  # multiplicative identity in GCM bit-reflected GF(2^128)
    while e:
        if e & 1:
            res = gf_mul(res, x)
        x = gf_mul(x, x)
        e >>= 1
    return res

# Recover H^2 and H from two 1-block messages sharing the same nonce
H2 = gf_mul(T1 ^ T2, gf_pow(C1 ^ C2, (1 << 128) - 2))
H = gf_pow(H2, 1 << 127)
T_forged = T1 ^ gf_mul(C1 ^ C_forged, H2)`
      },
      {
        id: "ecdsa-nonce-reuse",
        code: "CRYPTO-06",
        category: "ECC",
        title: "ECDSA Private Key Recovery via Nonce Reuse",
        event: "ImaginaryCTF · Elliptic Curve Signatures",
        difficulty: "MEDIUM",
        tags: ["ECDSA", "secp256k1", "Nonce Reuse", "Modular"],
        summary: "Signing service reused the ephemeral random scalar k across two distinct message hashes z1 and z2, producing identical r values.",
        vulnerability: "ECDSA security requires a fresh CSPRNG scalar k per signature. Reusing k gives two linear equations in two unknowns (k and signing key d) modulo curve order n.",
        mathWalkthrough: [
          "Observe r_1 = r_2 = r across signatures (r, s_1) and (r, s_2) for message hashes z_1, z_2.",
          "Write s_1 ≡ k^(-1)(z_1 + r·d) (mod n) and s_2 ≡ k^(-1)(z_2 + r·d) (mod n).",
          "Subtract equations: (s_1 − s_2)·k ≡ z_1 − z_2 (mod n) ⇒ k ≡ (z_1 − z_2)·(s_1 − s_2)^(-1) (mod n).",
          "Substitute k back to extract private scalar d ≡ r^(-1)·(s_1·k − z_1) (mod n)."
        ],
        exploitCode: `def recover_ecdsa_key(z1, s1, z2, s2, r, n):
    k = ((z1 - z2) * pow(s1 - s2, -1, n)) % n
    d = ((s1 * k - z1) * pow(r, -1, n)) % n
    return k, d

CURVE_ORDER = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
k, d = recover_ecdsa_key(z1, s1, z2, s2, r, CURVE_ORDER)
print(f"Nonce k = {hex(k)}")
print(f"Key   d = {hex(d)}")`
      },
      {
        id: "ecdh-invalid-curve",
        code: "CRYPTO-07",
        category: "ECC",
        title: "ECDH Invalid Curve Attack & Subgroup CRT",
        event: "DownUnderCTF · Elliptic Curves",
        difficulty: "HARD",
        tags: ["ECDH", "Invalid Curve", "Pohlig-Hellman", "CRT"],
        summary: "Server computes shared point Q = d·P using short Weierstrass addition formulas without validating that client point P satisfies y^2 ≡ x^3 + ax + b (mod p).",
        vulnerability: "Short Weierstrass point addition depends only on curve parameter a and field prime p, completely ignoring b. Choosing P on an insecure curve E': y^2 ≡ x^3 + ax + b' with small prime-order subgroups leaks d mod q_i.",
        mathWalkthrough: [
          "Pick arbitrary points P_i = (x_i, y_i) over F_p that have small prime order q_i under the server's (a, p) addition law.",
          "Query the ECDH oracle with P_i to receive Q_i = d·P_i (or its x-coordinate / derived AES key).",
          "Solve the tiny discrete log r_i ≡ d (mod q_i) in O(q_i) steps for each small subgroup.",
          "Combine (r_i, q_i) via the Chinese Remainder Theorem until ∏ q_i > n to recover full scalar d."
        ],
        exploitCode: `from functools import reduce

def crt(remainders, moduli):
    M = reduce(lambda x, y: x * y, moduli)
    return sum(r * (M // m) * pow(M // m, -1, m) for r, m in zip(remainders, moduli)) % M

def recover_ecdh_secret(oracle_query, small_order_points, add_fn):
    rems, mods = [], []
    for P, order in small_order_points:
        Q = oracle_query(P)  # server returns d * P without on-curve check
        cur = None
        for r in range(order):
            if cur == Q:
                rems.append(r)
                mods.append(order)
                break
            cur = add_fn(cur, P)
    return crt(rems, mods)`
      },
      {
        id: "mt19937-untemper",
        code: "CRYPTO-08",
        category: "PRNG",
        title: "MT19937 Mersenne Twister State Cloning",
        event: "SekaiCTF · PRNG Exploitation",
        difficulty: "MEDIUM",
        tags: ["MT19937", "Python random", "Bitwise", "PRNG"],
        summary: "Challenge generates raffle tokens and OTP secrets using Python's random.getrandbits(32) after leaking 624 consecutive outputs.",
        vulnerability: "MT19937 maintains a 624-word internal state and applies a bijective bitwise tempering function to each output word. Inverting the four shift-and-mask steps clones the entire PRNG state.",
        mathWalkthrough: [
          "Tempering transforms state word x via: y1 = x ⊕ (x >> 11), y2 = y1 ⊕ ((y1 << 7) & 0x9D2C5680), y3 = y2 ⊕ ((y2 << 15) & 0xEFC60000), y = y3 ⊕ (y3 >> 18).",
          "Invert right-shifts iteratively from MSB to LSB (top shift bits are unmodified, revealing the next slice).",
          "Invert left-shifts iteratively from LSB to MSB using the exact tempering bitmasks.",
          "Feed all 624 recovered 32-bit state words into random.setstate((3, state + (624,), None)) to predict future outputs."
        ],
        exploitCode: `import random

def unshift_right(y, shift):
    x = y
    for _ in range(32 // shift + 1):
        x = y ^ (x >> shift)
    return x & 0xFFFFFFFF

def unshift_left(y, shift, mask):
    x = y
    for _ in range(32 // shift + 1):
        x = y ^ ((x << shift) & mask)
    return x & 0xFFFFFFFF

def untemper(y):
    y = unshift_right(y, 18)
    y = unshift_left(y, 15, 0xEFC60000)
    y = unshift_left(y, 7, 0x9D2C5680)
    return unshift_right(y, 11)

cloned = random.Random()
state = tuple(untemper(val) for val in leaked_624_outputs)
cloned.setstate((3, state + (624,), None))
print("Next predicted 32-bit token:", hex(cloned.getrandbits(32)))`
      }
    ]
  },

  competitiveProgramming: {
    primaryHandle: "brik_amine",
    platforms: [
      { name: "Codeforces", rating: "1650 (Expert Track)", rank: "ACTIVE", solved: "420+ AC" },
      { name: "CryptoHack", rating: "RSA · AES · ECC", rank: "CRYPTO LABS", solved: "CHALLENGES" },
      { name: "LeetCode / AtCoder", rating: "1900+ Peak", rank: "ALGORITHMS", solved: "310+ AC" }
    ],
    languages: ["C++20 (Primary)", "Python 3", "SageMath", "Rust"],
    strengths: [
      "Number Theory: Extended GCD, CRT, Tonelli-Shanks & BSGS",
      "Dynamic Programming & Bitmask State Compression",
      "Graph Theory, Shortest Paths & Network Flows",
      "Finite Field Arithmetic, Matrix Exponentiation & NTT"
    ]
  },

  educationAndCerts: [
    {
      period: "2024 — PRESENT",
      type: "DEGREE",
      title: "B.Sc. / Engineering Track in Cybersecurity (3rd Year)",
      org: "Computer Science & Information Security — Algeria",
      details: "Core coursework: Applied Cryptography, Operating Systems Internals, Network Security, Compiler Design, Algorithms & Data Structures, System Administration."
    },
    {
      period: "2025 — 2026",
      type: "CTF / LABS",
      title: "Applied Cryptography & Offensive Security Practice",
      org: "CryptoHack · CTFtime · Hack The Box",
      details: "Continuous problem-solving across asymmetric RSA/ECC attacks, symmetric block-cipher modes, PRNG state recovery, and Linux/binary exploitation."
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
