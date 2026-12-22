const paths={
 map:'M3 4l6-2 6 3 6-2v17l-6 2-6-3-6 2V4M9 2v17m6-14v17',
 page:'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5',
 back:'M20 12H4m6-6-6 6 6 6',
 forward:'M4 12h16m-6-6 6 6-6 6',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',
 expand:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 close:'M5 5l14 14M19 5 5 19',
 mute:'M11 4 5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6',
 sound:'M11 4 5 9H2v6h3l6 5ZM15 8q4 4 0 8M18 5q7 7 0 14',
 closer:'M4 12h16M12 4v16',
 farther:'M4 12h16',
 options:'M2 6h6m4 0h10M2 12h12m4 0h4M2 18h3m4 0h13M12 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM9 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 room:'M3 21V11a9 9 0 0 1 18 0v10M1 21h22M8 21V10a4 4 0 0 1 8 0v11M8 11h8M12 6v15',
 down:'M12 4v16m-6-6 6 6 6-6',
 check:'m4 12 5 5L20 6',
 retry:'M5 4v6h6M5 10a8 8 0 1 1 0 6',
 source:'M5 3h14v18H5zM8 8h8M8 12h8M8 16h4',
 external:'M13 3h8v8M21 3 10 14M10 5H4v15h15v-6',
 press:'M4 20h16M5 17v-4h14v4H5ZM10 13V9a4 4 0 1 1 4 0v4',
 bookmark:'M5 3h14v18l-7-5-7 5Z',
 text:'M2 19 8 4l6 15M4 14h8m4-3c5-2 6 0 6 3v5m0-5q-8 0-6 4c1 2 6 0 6-2'
}
export const icon=k=>'<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
export const key=(id,label,symbol,compact=false)=>'<button type="button" data-do="'+id+'" title="'+label+'" aria-label="'+label+'">'+icon(symbol)+(compact?'':'<span>'+label+'</span>')+'</button>'
export const number=x=>String(x).padStart(2,'0')
export const rich=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\*([^*]+)\*/g,'<i>$1</i>')
