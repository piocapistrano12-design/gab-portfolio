from PIL import Image, ImageDraw, ImageFont, ImageFilter
import random
random.seed(4)
F='/usr/share/fonts/opentype/inter/Inter-%s.otf'
def f(w,s): return ImageFont.truetype(F%w,s)
M='/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'
# monitor: hardware monitor / stress test
im=Image.new('RGB',(1920,1080),'#0b1226');d=ImageDraw.Draw(im)
d.rectangle([0,0,1920,64],fill='#111a33');d.text((32,16),'System monitor  ·  Stress test',font=f('SemiBold',30),fill='#e6ecff')
cards=[('CPU','62 °C','4.8 GHz  ·  8 cores','#22d3ee'),('GPU','68 °C','99%  ·  1980 MHz','#22d3ee'),('Memory','16 GB','DDR4-3600  ·  XMP','#2fd27a'),('Fans','1240 rpm','Curve: balanced','#e0a458')]
for i,(a,b,c,col) in enumerate(cards):
  x=40+i*465;d.rounded_rectangle([x,100,x+440,330],18,fill='#131c38')
  d.text((x+28,124),a,font=f('Medium',30),fill='#9fb0d8');d.text((x+28,170),b,font=f('Bold',76),fill='white');d.text((x+28,272),c,font=f('Regular',26),fill='#9fb0d8')
  d.rounded_rectangle([x+28,312,x+412,318],3,fill='#1f2a4d');d.rounded_rectangle([x+28,312,x+28+int(384*(.55+.1*i)),318],3,fill=col)
d.rounded_rectangle([40,370,1880,1030],18,fill='#131c38');d.text((72,394),'Load over 30 minutes',font=f('Medium',30),fill='#9fb0d8')
for k in range(6): d.line([72,480+k*100,1848,480+k*100],fill='#1c2647',width=2)
for col,base,amp in [('#22d3ee',640,40),('#e0a458',760,30)]:
  pts=[];y=base
  for x in range(72,1848,8): y=base+amp*__import__('math').sin(x/90)+random.uniform(-12,12);pts.append((x,y))
  d.line(pts,fill=col,width=5)
d.rounded_rectangle([1560,390,1848,446],28,fill='#0f3b33');d.text((1600,400),'PASSED',font=f('Bold',32),fill='#2fd27a')
im.save('/tmp/blr/tex/monitor.png')
# POS UI
im=Image.new('RGB',(1600,1000),'#f5f7fb');d=ImageDraw.Draw(im)
d.rectangle([0,0,1600,90],fill='#1a2238');d.text((36,24),'Counter 1',font=f('SemiBold',38),fill='white');d.text((1300,28),'11:42 AM',font=f('Medium',32),fill='#c3cffb')
cats=['All','Drinks','Bakery','Dairy','Snacks','Household'];x=36
for i,c in enumerate(cats):
  w=d.textlength(c,font=f('Medium',28))+48;d.rounded_rectangle([x,116,x+w,166],25,fill='#1a2238' if i==0 else '#e6eaf3');d.text((x+24,124),c,font=f('Medium',28),fill='white' if i==0 else '#1a2238');x+=w+14
items=[('Iced coffee','₱65','#7a4b2a'),('Pandesal (10)','₱30','#d9a35b'),('Fresh milk 1L','₱98','#e8eef8'),('Eggs (dozen)','₱96','#f0d9b5'),('Rice 2kg','₱120','#f3f0e6'),('Dish soap','₱45','#2fd27a'),('Orange juice','₱55','#f39c34'),('Potato chips','₱38','#e8c547'),('Bottled water','₱20','#7cc8f0')]
for i,(n,p,c) in enumerate(items):
  x=36+(i%3)*330;y=196+(i//3)*250;d.rounded_rectangle([x,y,x+310,y+230],22,fill='white',outline='#e3e7f0',width=2)
  d.rounded_rectangle([x+20,y+20,x+290,y+140],16,fill=c);d.text((x+22,y+154),n,font=f('SemiBold',28),fill='#1a2238');d.text((x+22,y+190),p,font=f('Medium',26),fill='#5b6788')
d.rounded_rectangle([1052,116,1568,968],22,fill='white',outline='#e3e7f0',width=2);d.text((1080,140),'Current order',font=f('SemiBold',34),fill='#1a2238')
order=[('Iced coffee','x2','₱130'),('Pandesal (10)','x1','₱30'),('Fresh milk 1L','x1','₱98'),('Eggs (dozen)','x1','₱96')]
for i,(a,q,p) in enumerate(order):
  y=210+i*70;d.text((1080,y),a,font=f('Medium',28),fill='#1a2238');d.text((1330,y),q,font=f('Regular',28),fill='#5b6788');d.text((1460,y),p,font=f('Medium',28),fill='#1a2238')
d.line([1080,520,1540,520],fill='#e3e7f0',width=2);d.text((1080,546),'Subtotal',font=f('Regular',28),fill='#5b6788');d.text((1450,546),'₱354',font=f('Regular',28),fill='#5b6788')
d.text((1080,610),'Total',font=f('Bold',44),fill='#1a2238');d.text((1410,610),'₱354',font=f('Bold',44),fill='#1a2238')
d.rounded_rectangle([1080,820,1540,930],22,fill='#22d3ee');d.text((1240,850),'Charge',font=f('Bold',40),fill='#0b1433')
d.rounded_rectangle([1080,700,1300,790],18,fill='#e6eaf3');d.text((1140,726),'Cash',font=f('SemiBold',32),fill='#1a2238');d.rounded_rectangle([1320,700,1540,790],18,fill='#e6eaf3');d.text((1365,726),'GCash',font=f('SemiBold',32),fill='#1a2238')
im.save('/tmp/blr/tex/pos.png')
# receipt
im=Image.new('RGB',(400,900),'#fbfaf6');d=ImageDraw.Draw(im);mf=ImageFont.truetype(M,24);mb=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf',28)
d.text((110,30),'SARI MART',font=mb,fill='#222');d.text((90,70),'Official receipt',font=mf,fill='#444')
y=130
for a,p in [('Iced coffee x2','130.00'),('Pandesal','30.00'),('Fresh milk 1L','98.00'),('Eggs dozen','96.00')]:
  d.text((24,y),a,font=mf,fill='#333');d.text((270,y),p,font=mf,fill='#333');y+=44
d.text((24,y+10),'-'*26,font=mf,fill='#555');d.text((24,y+60),'TOTAL',font=mb,fill='#111');d.text((250,y+60),'354.00',font=mb,fill='#111')
d.text((24,y+120),'CASH        500.00',font=mf,fill='#333');d.text((24,y+160),'CHANGE      146.00',font=mf,fill='#333')
for i in range(40): d.rectangle([60+i*7,y+240,60+i*7+random.choice([2,3,4]),y+320],fill='#222')
im=im.filter(ImageFilter.GaussianBlur(.4));im.save('/tmp/blr/tex/receipt.png')
# switch front panel (48 ports)
im=Image.new('RGB',(2400,220),'#1d2128');d=ImageDraw.Draw(im)
d.text((40,80),'48-PORT GIGABIT SWITCH',font=f('SemiBold',30),fill='#9aa3b5')
for i in range(24):
  for r in range(2):
    x=520+i*72+(i//6)*20;y=40+r*88;d.rectangle([x,y,x+60,y+62],fill='#0a0b0e');d.rectangle([x+14,y+44,x+46,y+62],fill='#121419')
    d.rectangle([x+4,y-10 if r==0 else y+66,x+14,y-4 if r==0 else y+72],fill='#2fd27a' if random.random()<.8 else '#e0a458')
im.save('/tmp/blr/tex/switch.png')
# patch panel
im=Image.new('RGB',(2400,120),'#16191f');d=ImageDraw.Draw(im)
for i in range(24):
  x=520+i*72+(i//6)*20;d.rectangle([x,30,x+58,88],fill='#0a0b0e');d.text((x+18,92),str(i+1),font=f('Medium',20),fill='#d0d4dc')
im.save('/tmp/blr/tex/patch.png')
print('ok')
