# Ports the four accepted stages into kit palettes (slots wired to engine/kit.js). Re-runnable.
import re,sys,os,shutil,json
SRC='/mnt/project-files'  # the accepted builds
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','palettes')
def sub(s,a,b,n=1):
    assert s.count(a)>=1, 'missing: '+a[:70]
    if n: assert s.count(a)==n, f'count {s.count(a)} != {n}: '+a[:70]
    return s.replace(a,b)
def w(p,s):
    os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w').write(s)
KITJS='<script src="../../engine/kit.js"></script>\n'
SAMPLES="['01','02','03','04','05','06','07','08','09','10','11']"

def p6():
    d=K+'/line-art-explainer'
    s=open(SRC+'/pin6_beehive/build/stage.html').read()
    s=sub(s,'url(inter-latin-wght-normal.woff2)','url(../../engine/fonts/inter-latin-wght-normal.woff2)')
    s=sub(s,'<script src="core.js">',KITJS+'<script src="core.js">')
    w(d+'/stage.html',s)
    c=open(SRC+'/pin6_beehive/build/core.js').read()
    c=sub(c,"const COPY={ // GUESSED copy, edit here","const COPY=KIT.copy({ // GUESSED copy: editable slots")
    c=sub(c,"'Motion study after a Pinterest reference.']\n};","'Motion study after a Pinterest reference.']\n});\nKIT.accentShift('#de0003');")
    c=re.sub(r"const ASSETS=\[.*?\];","const ASSETS="+SAMPLES+";",c,count=1,flags=re.S)
    c=sub(c,"...ASSETS.map((a,i)=>load('a'+i,'assets/'+a+'.jpg'))","...ASSETS.map((a,i)=>load('a'+i,KIT.asset('image_'+a,'../../assets/samples/sample_'+a+'.jpg')))")
    w(d+'/core.js',c)
    for f in ['sec1_5.js','sec6_10.js','main.js']: shutil.copy(SRC+'/pin6_beehive/build/'+f,d+'/'+f)

def p5():
    d=K+'/glass-ai-promo'
    s=open(SRC+'/pin5_ai_promo/build/stage.html').read()
    s=sub(s,'url(outfit-latin-wght-normal.woff2)','url(../../engine/fonts/outfit-latin-wght-normal.woff2)')
    s=sub(s,'<script>\n// pin5 recreate',KITJS+'<script>\n// pin5 recreate')
    s=sub(s,"const COPY={ // GUESSED copy, edit here","const COPY=KIT.copy({ // GUESSED copy: editable slots")
    s=sub(s,"['Edit faster','with Claude']]\n};","['Edit faster','with Claude']]\n});\nKIT.accentShift('#8214eb');")
    s=re.sub(r"const ASSETS=\[.*?\];","const ASSETS="+SAMPLES+";",s,count=1,flags=re.S)
    s=sub(s,"...ASSETS.map((a,i)=>load('a'+i,'assets/'+a+'.jpg')),load('lock','lockup_ink.png'),load('mark','mark.png')",
      "...ASSETS.map((a,i)=>load('a'+i,KIT.asset('image_'+a,'../../assets/samples/sample_'+a+'.jpg'))),load('lock',KIT.asset('logo_lockup','../../assets/brand/lockup_ink.png')),load('mark',KIT.asset('logo_mark','../../assets/brand/mark.png'))")
    w(d+'/stage.html',s)

def p1():
    d=K+'/mono-punch-waitlist'
    s=open(SRC+'/editos-waitlist-recreate/build_v2/stage2.html').read()
    s=sub(s,"url('inter-latin-wght-normal.woff2')","url('../../engine/fonts/inter-latin-wght-normal.woff2')")
    s=sub(s,"url('Anton-Regular.ttf')","url('../../engine/fonts/Anton-Regular.ttf')")
    s=sub(s,"url('space-grotesk-latin-wght-normal.woff2')","url('../../engine/fonts/space-grotesk-latin-wght-normal.woff2')")
    s=sub(s,'{"imports":{"three":"./lib/three.module.min.js","three/addons/":"./lib/addons/"}}','{"imports":{"three":"../../engine/lib/three-r160/three.module.min.js","three/addons/":"../../engine/lib/three-r160/addons/"}}')
    s=sub(s,'<script type="importmap">',KITJS+'<script type="importmap">')
    s=sub(s,"'Join Waitlist'","COPY.button",2)
    s=sub(s,"const EMAIL='reels@gmail.com';","""const COPY=KIT.copy({ // GUESSED copy: editable slots
  email:'reels@gmail.com', button:'Join Waitlist',
  title_1:'Join', title_2:'the', title_big:'WAITLIST', title_3:'now',
  line2_1:'and', line2_2:'Grow', line2_3:'your', line2_accent:'REACH',
  phone_headline:['Raw clips in,','reels out.'], phone_sub:'Type one prompt. Get a finished edit.', phone_button:'Get started'
});
const ACCENT=KIT.accentShift('#f17c04');
const EMAIL=COPY.email;""")
    s=sub(s,"function nChars(f){let n=0;for(const [a,v] of TYPE)if(f>=a)n=v;return n}","function nChars(f){let n=0;for(const [a,v] of TYPE)if(f>=a)n=v;return Math.round(n/15*EMAIL.length)}")
    s=sub(s,"measureText('Join ')","measureText(COPY.title_1+' ')")
    s=sub(s,"measureText('the')","measureText(COPY.title_2)")
    s=sub(s,"rise('Join',","rise(COPY.title_1,")
    s=sub(s,"rise('the',","rise(COPY.title_2,")
    s=sub(s,"slam('WAITLIST',","slam(COPY.title_big,")
    s=sub(s,"rise('now',","rise(COPY.title_3,")
    s=sub(s,"measureText('and ').width,wGrow=c.measureText('Grow').width,wYour=c.measureText('your ').width,wR=c.measureText('REACH')","measureText(COPY.line2_1+' ').width,wGrow=c.measureText(COPY.line2_2).width,wYour=c.measureText(COPY.line2_3+' ').width,wR=c.measureText(COPY.line2_accent)")
    s=sub(s,"word('and',","word(COPY.line2_1,",2)
    s=sub(s,"word('Grow',","word(COPY.line2_2,")
    s=sub(s,"word('your',","word(COPY.line2_3,")
    s=sub(s,"word('REACH',","word(COPY.line2_accent,")
    s=sub(s,"c.fillText('Raw clips in,',0,h*.13);c.fillText('reels out.',0,h*.13+w*.09)","c.fillText(COPY.phone_headline[0]||'',0,h*.13);c.fillText(COPY.phone_headline[1]||'',0,h*.13+w*.09)")
    s=sub(s,"fillText('Type one prompt. Get a finished edit.',","fillText(COPY.phone_sub,")
    s=sub(s,"fillText('Get started',","fillText(COPY.phone_button,")
    s=sub(s,"await loadImg('lockup','lockup.png');await loadImg('mark','mark.png')","await loadImg('lockup',KIT.asset('logo_lockup','../../assets/brand/lockup.png'));await loadImg('mark',KIT.asset('logo_mark','../../assets/brand/mark.png'))")
    # a longer custom button label shrinks to fit the chip (the default label is left exactly as accepted)
    s=sub(s,"if(label&&la>0){c.globalAlpha=la;c.font=`600 ${h*.36}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';","if(label&&la>0){c.globalAlpha=la;c.font=`600 ${h*.36}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';if(label!=='Join Waitlist'){const mw=c.measureText(label).width,lim=w*.8;if(mw>lim)c.font=`600 ${h*.36*lim/mw}px ${FONT}`}")
    w(d+'/stage.html',s); shutil.copy(SRC+'/editos-waitlist-recreate/build_v2/poses.json',d+'/poses.json')

def p3():
    d=K+'/glow-3d-launch'
    s=open(SRC+'/pin3/build/stage.html').read()
    s=sub(s,'<style>html,body{margin:0;background:#000}canvas{display:block}</style>',"<style>@font-face{font-family:Inter;src:url(../../engine/fonts/inter-latin-wght-normal.woff2);font-weight:100 900}\nhtml,body{margin:0;background:#000}canvas{display:block}</style>\n"+KITJS.strip())
    s=sub(s,'{"imports":{"three":"./node_modules/three/build/three.module.js","three/addons/":"./node_modules/three/examples/jsm/"}}','{"imports":{"three":"../../engine/lib/three-r170/three.module.js","three/addons/environments/":"../../engine/lib/three-r170/addons/"}}')
    s=sub(s,"const THEME={ bg:'#080808', bgCool:'#080818', problem:[242,189,43], product:[255,122,26], white:[245,240,230] };",
      "const COL=KIT.colors({problem:'#f2bd2b', product:'#ff7a1a'}); // problem colour (act 1) and product colour (act 2)\nconst BRAND=KIT.copy({brand_a:'edit', brand_b:'OS', spread_word:'CUT'}); // wordmark: first part white, second part in the product colour\nconst THEME={ bg:'#080808', bgCool:'#080818', problem:KIT.rgb(COL.problem), product:KIT.rgb(COL.product), white:[245,240,230] };\n/*TEXTMAP*/")
    s=sub(s,"const WM=[['e',0],['d',0],['i',0],['t',0],['O',1],['S',1]];","const WM=[...[...BRAND.brand_a].map(ch=>[ch,0]),...[...BRAND.brand_b].map(ch=>[ch,1])];")
    s=sub(s,"const w1=ctx.measureText('edit').width,w2=ctx.measureText('OS').width","const w1=ctx.measureText(BRAND.brand_a).width,w2=ctx.measureText(BRAND.brand_b).width")
    s=sub(s,"ctx.fillText('edit',x0,0)","ctx.fillText(BRAND.brand_a,x0,0)")
    s=sub(s,"ctx.fillText('OS',x0+w1,0)","ctx.fillText(BRAND.brand_b,x0+w1,0)")
    s=sub(s,"let s2=str;if(o.chars!=null)s2=str.slice(0,Math.max(0,Math.floor(o.chars)));","const _o=str;str=KIT.t(str);let s2=str;if(o.chars!=null)s2=str.slice(0,Math.max(0,Math.floor(o.chars*str.length/Math.max(1,_o.length))));")
    s=sub(s,"function decode(str,n,seed){let o='';","function decode(str,n,seed){const _o=str;str=KIT.t(str);n*=str.length/_o.length;let o='';")
    s=sub(s,"const sp=C.C_OUTBACK(cl((f-656)/14)),ex=cl((f-692)/7);const xs=[-1,0,1].map(","const SW=[...BRAND.spread_word];const sp=C.C_OUTBACK(cl((f-656)/14)),ex=cl((f-692)/7);const xs=SW.map((_,i)=>i-(SW.length-1)/2).map(",0)
    s=sub(s,"['C','U','T'].forEach((c,i)=>","SW.forEach((c,i)=>",0)
    s=sub(s,"window.ready=Promise.all([document.fonts.ready,window.ready3])","window.ready=Promise.all([document.fonts.load('600 40px Inter'),document.fonts.load('700 40px Inter'),document.fonts.load('400 40px Inter'),document.fonts.load('500 40px Inter'),document.fonts.load('800 40px Inter'),window.ready3])")
    s=sub(s,"const DEEP=c3([235,78,8]),MID=c3([255,120,30]);","const DEFP=COL.product.toLowerCase()==='#ff7a1a',DEEP=c3(DEFP?[235,78,8]:mix(THEME.product,[0,0,0],.14)),MID=c3(DEFP?[255,120,30]:THEME.product);")
    tm=d+'/textmap.json'
    if os.path.exists(tm): s=sub(s,'/*TEXTMAP*/','KIT.textMap('+json.dumps(json.load(open(tm)),ensure_ascii=False,indent=1)+'); // every line the film draws: editable slots (GUESSED copy)')
    w(d+'/stage.html',s)
if len(sys.argv)<2: [f() for f in (p1,p3,p5,p6)]
globals()[sys.argv[1]]() if len(sys.argv)>1 else None
