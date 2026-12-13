from PIL import Image
im=Image.new("RGB",(1200,1200))
for i,k in enumerate('H B1 B2 B3 B4 B5 B6 B7 F'.split()):
 im.paste(Image.open('posters/'+k+'.jpg').resize((400,400)),(i%3*400,i//3*400))
im.save('qa/contact.jpg',quality=91)
