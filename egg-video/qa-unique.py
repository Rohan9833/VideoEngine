# Strong QA: scene uniqueness per beat, no loops, audio, format, captions band
import json,subprocess,os,re
from PIL import Image,ImageDraw
BASE=os.path.expanduser('~/workspace/rohan-engine/egg-video')
VID=f'{BASE}/final-unique.mp4'; meta=json.load(open(f'{BASE}/meta-beasts.json'))
os.makedirs(f'{BASE}/qa-unique',exist_ok=True)
def frame(t,name):
    p=f'{BASE}/qa-unique/{name}.png'
    subprocess.run(['ffmpeg','-y','-v','error','-ss',str(t),'-i',VID,'-frames:v','1','-vf','scale=270:480',p],check=True);return p
def phash(p):
    im=Image.open(p).convert('L');w,h=im.size
    im=im.crop((0,int(h*.06),w,int(h*.62))).resize((16,28))  # exclude caption band
    px=list(im.getdata());avg=sum(px)/len(px)
    return ''.join('1' if x>avg else '0' for x in px)
sim=lambda a,b:1-sum(x!=y for x,y in zip(a,b))/len(a)
hashes=[];rows=[]
for L in meta['lines']:
    p=frame((L['start']+L['end'])/2,f"beat{L['i']:02d}");h=phash(p);hashes.append(h)
    prev=sim(h,hashes[-2]) if len(hashes)>1 else 0
    best=max([(sim(h,hashes[j]),j) for j in range(len(hashes)-1)],default=(0,-1))
    rows.append((L['i'],round(prev,2),round(best[0],2),best[1],L['text'][:50]))
    print(f"beat {L['i']:02d} prevSim={prev:.2f} maxEarlier={best[0]:.2f}@{best[1]:02d} {L['text'][:50]}")
# within-beat motion: start vs end of each beat must differ (no frozen loop)
motion=[]
for L in meta['lines']:
    a=phash(frame(L['start']+.15,f"s{L['i']:02d}"));b=phash(frame(max(L['start']+.3,L['end']-.15),f"e{L['i']:02d}"))
    motion.append(round(1-sim(a,b),2))
print('within-beat change (0=frozen):',motion)
print('MAX prevSim',max(r[1] for r in rows[1:]),'MAX earlierSim',max(r[2] for r in rows[1:]))
# contact sheet
thumbs=[]
for L in meta['lines']:
    im=Image.open(f"{BASE}/qa-unique/beat{L['i']:02d}.png").convert('RGB').resize((180,320))
    d=ImageDraw.Draw(im);d.rectangle([0,0,44,24],fill=(0,0,0));d.text((6,5),str(L['i']),fill=(255,255,0));thumbs.append(im)
sheet=Image.new('RGB',(180*6,320*5))
for i,im in enumerate(thumbs):sheet.paste(im,((i%6)*180,(i//6)*320))
sheet.save(f'{BASE}/qa-unique-sheet.jpg',quality=85)
# format + audio levels per 10s
print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,r_frame_rate,sample_rate,channels','-show_entries','format=duration,size','-of','default=noprint_wrappers=1',VID],capture_output=True,text=True).stdout)
for s in range(0,90,10):
    r=subprocess.run(['ffmpeg','-ss',str(s),'-t','10','-i',VID,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    print(s, re.findall(r'(mean_volume|max_volume): ([-\d.]+) dB',r))
json.dump({'rows':rows,'motion':motion},open(f'{BASE}/qa-unique-report.json','w'),indent=1)

# Rule 30 (notmad42): score key frames /5, below 4 = OUT, fix weakest first
import colorsys
def score30(p):
    im=Image.open(p).convert('RGB'); w,h=im.size
    small=im.resize((90,160)); px=list(small.getdata())
    lum=[sum(c)/3 for c in px]
    # thumbnail: contrast+edge at tiny size
    mean=sum(lum)/len(lum); var=sum((x-mean)**2 for x in lum)/len(lum)
    thumb=min(5,round(1+var**0.5/18))
    # light: clear bright key area vs rest
    bright=sum(1 for x in lum if x>190)/len(lum); dark=sum(1 for x in lum if x<45)/len(lum)
    light=5 if .04<bright<.35 and dark<.45 else 4 if bright>.015 and dark<.6 else 3
    # colors: loud saturated share, target 10-15%
    loud=0
    for r,g,b in px:
        hh,ss,vv=colorsys.rgb_to_hsv(r/255,g/255,b/255)
        if ss>.55 and vv>.45: loud+=1
    share=loud/len(px)
    colors=5 if .08<=share<=.28 else 4 if .04<=share<=.4 else 3
    # shadows: dark areas keep detail (variance in dark pixels), not flat black
    darkpx=[x for x in lum if x<70]
    if darkpx:
        dm=sum(darkpx)/len(darkpx); dv=(sum((x-dm)**2 for x in darkpx)/len(darkpx))**.5
        shadows=5 if dv>16 else 4 if dv>10 else 3
    else: shadows=4
    # depth: top/mid/bottom bands differ (fg/mg/bg) + haze softness
    bands=[]
    for a,b in [(0,.33),(.33,.66),(.66,1)]:
        seg=lum[int(len(lum)*a):int(len(lum)*b)]; bands.append(sum(seg)/len(seg))
    spread=max(bands)-min(bands)
    depth=5 if spread>42 else 4 if spread>26 else 3
    return {'thumbnail':thumb,'light':light,'colors':colors,'shadows':shadows,'depth':depth,'loud%':round(share*100,1)}
scores={}
for L in meta['lines']:
    sc=score30(f"{BASE}/qa-unique/beat{L['i']:02d}.png"); scores[L['i']]=sc
    weak=[k for k,v in sc.items() if k!='loud%' and v<4]
    print(f"rule30 beat{L['i']:02d}",sc,'OUT:'+','.join(weak) if weak else 'PASS')
avg={k:round(sum(s[k] for s in scores.values())/len(scores),2) for k in ['thumbnail','light','colors','shadows','depth']}
print('rule30 averages',avg,'weakest',min(avg,key=avg.get))
json.dump(scores,open(f'{BASE}/qa-rule30.json','w'),indent=1)
