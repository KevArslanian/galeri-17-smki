import subprocess, json,os
from pathlib import Path
w=Path(os.environ['W'])
d=w/'grain'
times=json.loads((d/'times.json').read_text())
film,measured=(d/'recording').read_text().splitlines()
def ff(*args):subprocess.run(['ffmpeg','-loglevel','error','-y',*map(str,args)],check=True)
length=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',film]))
base=length-float(measured)
audio=float((d/'offset').read_text())
out=w.parent/'outputs'/'Galeri-Piksel.mp4'
print(length,measured,base,audio,times)
edits=[]
for n,(i,a,b) in enumerate(times):
 base=[15.56,37.24,58.52,80.84][n]-a
 start=max(0,a-2.87)
 stop=b+(.85 if not i else .54)
 pos=max(0,start-audio)
 pad=round(1000*max(0,audio-start))
 edits.append(f'[0:v]trim=start={base+start}:end={base+stop},setpts=PTS-STARTPTS[v{n}]')
 edits.append(f'[1:a]atrim=start={pos}:end={stop-audio},asetpts=PTS-STARTPTS,adelay={pad}:all=1,afade=t=in:d=0.15,afade=t=out:st={stop-start-.25}:d=0.24[a{n}]')
edits.append(''.join(f'[v{n}][a{n}]' for n in range(len(times)))+f'concat=n={len(times)}:v=1:a=1[v][a]')
ff('-i',film,'-i',d/'tour-audio.webm','-filter_complex',';'.join(edits),'-map','[v]','-map','[a]','-c:v','libx264','-threads',4,'-preset','fast','-crf',16,'-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',out)
ff('-i',out,'-vf','fps=1.5,scale=221:-2,tile=6x6','-frames:v','1','-q:v',2,d/'cut.jpg')
ff('-i',out,'-map','0:a','-map','0:v','-f','null','-')
