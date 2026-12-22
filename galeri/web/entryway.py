from pathlib import Path
from base64 import b64encode

def entrance(element, title):
    src=Path(__file__).resolve().parent
    art=b64encode((src.parent/'models/corridor/entryway.webp').read_bytes()).decode()
    return (src/'entryway.htm').read_text().replace('__ART__',art).replace('__ID__',element).replace('__TITLE__',title)
