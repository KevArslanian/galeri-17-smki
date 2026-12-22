set -e
zsh "$W/run" dawnfilm
cd "$W/dawn"
output="$W/../outputs/Pembentukan-Galeri.mp4"
ffmpeg -hide_banner -loglevel error -y -sseof -8.8 -i formation.webm -vf format=yuv420p -c:v libx264 -preset fast -crf 16 -movflags +faststart "$output"
ffprobe -v error -show_entries stream=duration,codec_name,width,height,avg_frame_rate -of csv=p=0 "$output"
ffmpeg -loglevel error -y -i "$output" -vf 'fps=3,scale=290:-2,tile=4x7' -frames:v 1 proof.jpg
