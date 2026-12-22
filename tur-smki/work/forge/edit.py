from pathlib import Path
import sys,json,os,subprocess
w=Path(os.environ['W'])
events=json.loads((w/'forge/times.json').read_text())
raw,delta=(w/'recording').read_text().splitlines()
start=float((w/'trim').read_text())
audio=float((w/'offset').read_text())
print('Start',start,'Audio',audio)
settings=['-vcodec','libx264','-preset','fast','-threads','4','-pix_fmt','yuv420p','-crf','17','-c:a','aac','-b:a','160k','-movflags','+faststart']
def run(*args):
    subprocess.run(['ffmpeg','-v','error','-y',*args],check=True)
fx=[]
for i,(id,a,b) in enumerate(events):
    begin=max(audio+.005,round(a-1.33,2))
    end=round(b+(.63 if id==0 else .32),2)
    length=end-begin
    fx.append(f'[0:v]trim=start={begin}:end={end},setpts=PTS-STARTPTS[v{i}]')
    fx.append(f'[1:a]atrim=start={begin-audio}:end={end-audio},asetpts=PTS-STARTPTS,afade=t=in:d=0.1,afade=t=out:st={round(length-.24,2)}:d=0.23[a{i}]')
fx.append(''.join(f'[v{i}][a{i}]' for i in range(len(events)))+f'concat=n={len(events)}:v=1:a=1[v][a]')
out=w/'forge/Perakitan-SMKI.mp4'
run('-ss',str(start),'-i',raw,'-i',w/'tour-audio.webm','-filter_complex',';'.join(fx),'-map','[v]','-map','[a]',*settings,out)
run('-i',out,'-vf','fps=1.5,scale=270:-2,tile=5x8','-frames:v','1','-q:v','2',w/'highlight.jpg')
run('-i',out,'-map','0:a','-map','0:v','-f','null','-')
print(out.stat().st_size)
