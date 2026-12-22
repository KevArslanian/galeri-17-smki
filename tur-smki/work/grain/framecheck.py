from pathlib import Path as P
import numpy as np,subprocess,os,json
d=P(os.environ['W'])/'grain'
raw=(d/'recording').read_text().splitlines()[0]
track=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',raw,'-vf','crop=132:36:16:662,format=gray','-f','rawvideo','-']),np.uint8).reshape(-1,36,132).astype(np.float32)
events=json.loads((d/'times.json').read_text())
template=track[int(16.6*25),8:30,12:115]
sim=np.abs(track[:,8:30,12:115]-template).mean((1,2))
same=np.where(sim<10)[0]
for a in np.split(same,np.where(np.diff(same)>5)[0]+1):
 if len(a)>5:print('Button',a[0]/25,a[-1]/25,len(a))
print(events)
