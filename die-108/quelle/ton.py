"""python3 ton.py klang.json ton.wav - Musik (eigene kleine Melodie) und Geräusche, alles berechnet."""
import json, sys, wave, numpy as np
SR = 44100; D = json.load(open(sys.argv[1])); N = int((D["dauer"]) * SR); L = np.zeros(N + SR * 6); Rr = np.zeros_like(L); rng = np.random.default_rng(73)
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def rein(t, y, v, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    n = min(len(y), len(L) - i); L[i:i+n] += y[:n] * v * (1 - pan) ** .5; Rr[i:i+n] += y[:n] * v * (1 + pan) ** .5
def dose(m, d=1.8):
    t = np.arange(int(d * SR)) / SR; h = f(m)
    return (np.sin(2*np.pi*h*t)*np.exp(-t*3) + .35*np.sin(2*np.pi*h*3.01*t)*np.exp(-t*8) + .15*np.sin(2*np.pi*h*5.4*t)*np.exp(-t*16)) * np.minimum(1, t*400)
def zupf(m, d=1.4):
    t = np.arange(int(d * SR)) / SR; h = f(m)
    return sum(np.sin(2*np.pi*h*k*t) * np.exp(-t*(2.2+k*1.5)) / k**1.4 for k in range(1, 7)) * np.minimum(1, t*300)
def rausch(d, a, b):
    n = int(d * SR); F = np.fft.rfft(rng.normal(size=n)); q = np.fft.rfftfreq(n, 1/SR); F[(q < a) | (q > b)] = 0; y = np.fft.irfft(F, n); return y / abs(y).max()
# Musik: Dreivierteltakt, 96 Schläge
B = 60 / 92; AK = [[50,62,66],[47,62,66],[43,59,62],[45,61,64],[50,62,66],[42,57,61],[43,59,62],[45,61,64]]
ME = [[81,None,78],[74,76,78],[79,None,83],[81,None,None],[86,None,81],[78,None,76],[74,76,79],[76,None,None],
      [78,81,86],[85,None,81],[83,79,78],[76,None,73],[74,78,81],[85,None,88],[86,83,79],[78,None,None]]
takt = 0
while takt * 3 * B < D["dauer"] - 5:
    t = .4 + takt * 3 * B; a = AK[takt % 8] if (takt % 16) not in (7, 15) else [50,62,66]; ruhig = (takt // 16) % 2
    rein(t, zupf(a[0], 2), .20); [rein(t + k*B, zupf(n), .085, .3) for k in (1, 2) for n in a[1:]]
    for k, m in enumerate(ME[takt % 16]):
        if m: rein(t + k*B, dose(m), .10 if not ruhig else .07, -.25)
    if ruhig and takt % 2: rein(t + 2.5*B, dose(a[1] + 24), .04, .5)
    takt += 1
rein(.4 + takt*3*B, zupf(50, 3), .2); [rein(.4 + takt*3*B + i*.12, dose(m, 3), .1) for i, m in enumerate((74, 78, 81, 86))]
PENTA = lambda k: 74 + 12 * (k // 5) + [0, 2, 4, 7, 9][k % 5]
for t, a, v in D["klang"]:
    v = int(v)
    if a == "blatt":
        y = rausch(.9, 700, 7000); x = np.linspace(0, 1, len(y)); rein(t, y * np.sin(np.pi * x) ** 2 * (.5 + .5*np.sin(x*40)**2), .16)
    elif a == "plopp":
        x = np.arange(int(.16*SR))/SR; h = 380 + v*45; rein(t, np.sin(2*np.pi*(h*x + 1400*x*x)) * np.exp(-x*22) * np.minimum(1, x*500), .3)
    elif a == "glocke": rein(t, dose(PENTA(v % 15), 1.2), .13)
    elif a == "tock":
        x = np.arange(int(.12*SR))/SR; rein(t, np.sin(2*np.pi*230*x)*np.exp(-x*45), .32)
    elif a == "gong":
        x = np.arange(int(4*SR))/SR; rein(t, sum(k*np.sin(2*np.pi*110*q*x)*np.exp(-x*d) for q, k, d in ((1, 1, .9), (2.02, .6, 1.3), (2.97, .35, 2), (4.1, .2, 3.5)))*np.minimum(1, x*300), .3)
    elif a == "holz":
        x = np.arange(int(.1*SR))/SR; h = 620 + v*55; rein(t, (np.sin(2*np.pi*h*x) + .5*np.sin(2*np.pi*h*2.7*x))*np.exp(-x*70), .22)
    elif a == "stempel":
        x = np.arange(int(.35*SR))/SR; rein(t, np.sin(2*np.pi*85*x)*np.exp(-x*16) + .3*rausch(.35, 100, 1800)[:len(x)]*np.exp(-x*40), .55)
    elif a == "herz": rein(t, dose(PENTA(5 + v)), .09)
    elif a == "zauber": [rein(t + i*.07, dose(PENTA(5 + i), 1), .06, (-1)**i*.5) for i in range(10)]
    elif a == "tusch": [rein(t + i*.09, dose(m, 2), .11) for i, m in enumerate((74, 78, 81, 86))]
    elif a == "oh": [rein(t + i*.28, dose(m), .11) for i, m in enumerate((76, 72))]
def hall(x):
    y = x.copy()
    for d, k in ((.031, .22), (.047, .18), (.071, .14), (.113, .09)): n = int(d*SR); y[n:] += x[:-n]*k
    return y
Y = np.stack([hall(L), hall(Rr)], 1)[:N]; Y[-int(1.5*SR):] *= np.linspace(1, 0, int(1.5*SR))[:, None]; Y = np.tanh(Y / np.percentile(abs(Y), 99.95) * .8)
w = wave.open(sys.argv[2], "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((Y * 32000).astype("<i2").tobytes()); w.close()
