"""Original synthesized soundtrack for the Cercle Rouge film (150 s), synced to index.html."""
import numpy as np, wave, sys
SR=44100; DUR=150.0; N=int(SR*DUR)
L=np.zeros(N); Rt=np.zeros(N)
rng=np.random.default_rng(7)
def add(sig,t0,gain=1.0,pan=0.0):
    i=int(t0*SR); j=min(N,i+len(sig)); 
    if i>=N: return
    s=sig[:j-i]*gain; L[i:j]+=s*(1-max(0,pan)); Rt[i:j]+=s*(1+min(0,pan))
def env(n,a,r): 
    e=np.ones(n); a=int(a*SR); r=int(r*SR); e[:a]=np.linspace(0,1,a) if a else 1; 
    if r: e[-r:]*=np.linspace(1,0,r)
    return e
def tt(d): return np.arange(int(d*SR))/SR
def lp(x,a):  # one-pole lowpass
    y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc+=a*(x[i]-acc); y[i]=acc
    return y
def thump(f=55,d=0.45):
    t=tt(d); fr=f*(1+2.5*np.exp(-t*30)); ph=2*np.pi*np.cumsum(fr)/SR
    return np.sin(ph)*np.exp(-t*9)
def whoosh(d=0.9,up=True):
    t=tt(d); n=rng.standard_normal(len(t)); a=np.linspace(0.02,0.25,len(t)) if up else np.linspace(0.25,0.02,len(t))
    y=np.empty_like(n); acc=0
    for i in range(len(n)): acc+=a[i]*(n[i]-acc); y[i]=acc
    e=np.sin(np.pi*np.clip(t/d,0,1))**2
    return y*e*2.2
def tick(f=2400,d=0.05):
    t=tt(d); return np.sin(2*np.pi*f*t)*np.exp(-t*90)
def bell(f,d=2.5):
    t=tt(d); return (np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*f*2.01*t)+0.2*np.sin(2*np.pi*f*3.02*t))*np.exp(-t*2.2)
def pad(freqs,d,att=2.0,rel=2.0):
    t=tt(d); y=np.zeros(len(t))
    for f in freqs:
        for det in (-0.12,0.0,0.13):
            y+=np.sin(2*np.pi*(f+det)*t+rng.random()*6)+0.25*np.sin(2*np.pi*2*(f+det)*t)
    return y/len(freqs)/3*env(len(t),att,rel)

# --- heartbeat prologue (dot beats every 1.25 s from 0.6)
for k in range(7):
    b=0.6+k*1.25; add(thump(52),b,0.9); add(thump(46),b+0.22,0.55)
# --- pads (D minor progression), each section
CH={'Dm':[73.42,110,146.8,174.6],'Bb':[58.27,116.5,146.8,174.6],'F':[87.31,130.8,174.6,220],'C':[65.41,130.8,164.8,196],'Gm':[98,146.8,196,233.1],'A':[110,138.6,164.8,220]}
seq=[(0,'Dm',9.5),(9,'Bb',6.5),(15,'Dm',12),(27,'F',14),(41,'C',14),(55,'Bb',15),(70,'F',18),(88,'Gm',17),(105,'A',10),(115,'Dm',10),(125,'Bb',11),(135,'F',8),(143,'Dm',7)]
for t0,c,d in seq: add(pad(CH[c],d+1.5,1.5,2.0),t0,0.16)
# --- soft pulse 100 BPM from 15 s to 135 s, muted in countdown
bpm=100; b=15.0
while b<135:
    if not (107.4<b<115.5): 
        add(thump(48,0.3),b,0.35)
        add(tick(7000,0.03)*0.5,b+0.3,0.12,0.3)
    b+=60/bpm
# --- transitions
for tw in [13.8,26.4,35.0,41.5,48.0,55.5,70.2,78.2,88.0,93.8,99.6,105.2,115.0,125.0,131.2,134.4]:
    add(whoosh(0.8),tw-0.4,0.5,rng.uniform(-.4,.4))
# impacts
for ti,g in [(15.0,1.0),(27.0,0.7),(108.3,1.2),(135.3,1.0),(138.0,0.5)]:
    add(thump(40,1.2),ti,g); add(whoosh(1.2,False),ti,0.4)
# --- UI taps (cursor) & typing
taps=[31.2,46.2,57.0,60.4,62.0,62.4,62.8,63.2,67.4,67.9,68.4,68.9,69.4,132.4]
for tp in taps: add(tick(1800,0.06),tp,0.5)
for tp in np.arange(55.9,56.5,0.2).tolist()+np.arange(56.6,57.2,0.15).tolist()+np.arange(58.7,59.9,0.08).tolist(): add(tick(3200,0.025),tp,0.18)
for tp in np.arange(100.2,102.2,0.075): add(tick(2600,0.02),tp,0.12)
# notifications in cascade
for tn,f in [(81.0,880),(81.7,988),(83.8,740)]: add(bell(f,1.2),tn,0.22)
# confirmation chime: Protection active
add(bell(659.3,1.6),31.3,0.25); add(bell(987.8,1.6),31.45,0.18)
# --- SOS hold riser 106.0-107.5
t=tt(1.5); add(np.sin(2*np.pi*np.cumsum(220+440*(t/1.5)**2)/SR)*(t/1.5)*0.6,106.0,0.35)
# countdown ticks 108.6 .. 112.6
for k in range(5): add(tick(1200,0.12),108.6+k,0.7); add(thump(70,0.2),108.6+k,0.4)
# sent: success chord
for f,dt in [(587.3,0),(740,0.08),(880,0.16),(1174.7,0.24)]: add(bell(f,2.5),113.6+dt,0.22)
# Mia est rentrée: warm chord
for f,dt in [(349.2,0),(440,0.12),(523.3,0.24),(698.5,0.36)]: add(bell(f,3.5),122.6+dt,0.16)
# finale resolve
for f,dt in [(293.7,0),(440,0.1),(587.3,0.2)]: add(bell(f,4),139.0+dt,0.15)
# --- master
mix=np.stack([L,Rt],1)
# fade out end, fade in start
fo=int(1.4*SR); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix=np.tanh(mix*1.1)
mix/=np.max(np.abs(mix))+1e-9; mix*=0.89
out=sys.argv[1] if len(sys.argv)>1 else 'soundtrack.wav'
with wave.open(out,'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes())
print('wrote',out)
