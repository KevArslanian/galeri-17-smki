import os, subprocess
from pathlib import Path
w=Path(os.environ['W'])
file,delta=(w/'recording').read_text().splitlines()
delta=float(delta)
duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',file]))
raw=subprocess.check_output(['ffmpeg','-loglevel','error','-ss',str(duration-delta),'-i',file,'-t','3.2','-an','-vf','crop=540:360:370:170,scale=1:1:flags=area,format=gray','-f','rawvideo','-'])
print(duration,delta,[*raw[::3]])
event=next(i for i,n in enumerate(raw) if n<.83*raw[12])
offset=float((w/'offset').read_text())
lag=float((w/'menu').read_text())-(event-1)/25
print('event',event,'capture lag',lag,'audio delay',offset)
assert -.35<lag<1.8
(w/'trim').write_text(str(round(duration-delta-lag,3)))
