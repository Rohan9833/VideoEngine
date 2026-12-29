import json,subprocess,os
BASE=os.path.expanduser('~/workspace/rohan-engine/egg-video')
meta=json.load(open(f'{BASE}/meta-beasts.json'));DUR=meta['duration']
subprocess.run(['ffmpeg','-y','-v','error','-framerate','12','-i',f'{BASE}/frames-unique/f%03d.png',
 '-i',f'{BASE}/voice-beasts.wav','-filter_complex','[0:v]fps=30,scale=1080:1920:flags=lanczos,curves=all=\'0/0.07 0.25/0.31 0.75/0.79 1/1\',eq=contrast=1.09:saturation=1.13:brightness=0.01,unsharp=5:5:0.6,format=yuv420p[vout]',
 '-map','[vout]','-map','1:a','-t',str(DUR),'-c:v','libx264','-preset','veryfast','-crf','17','-r','30',
 '-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-movflags','+faststart',f'{BASE}/final-unique.mp4'],check=True)
print('done',DUR)
