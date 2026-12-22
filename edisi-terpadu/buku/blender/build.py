import sys,pathlib
sys.path.insert(0,str(pathlib.Path(__file__).parent))
from studio import *
import town
names=sys.argv[sys.argv.index('--')+1:]
for name in names:
    if name.startswith('--'): continue
    begin(name)
    import craft;craft.reset()
    clip=None
    if name=='binding':
        import binding
        binding.book()
        clip=binding.trajectory
    elif name=='carriage':
        import carriage
        carriage.model()
    elif name=='city':
        town.model()
        clip=town.layout
    elif name=='hall':
        town.hall()
    else:
        import rooms
        clip=rooms.construct(name)
        if name not in ('coach','welcome'):
            import display
            display.place(['shop','radio','campus','data','station','market','hallroom','news'].index(name)+1)
    def details(): return {**craft.artwork(),**(clip() if clip else {})}
    export(details)
