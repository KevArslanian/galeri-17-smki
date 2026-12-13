"""Run one room builder headless:
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --threads 4 --python-exit-code 1 --python studio/build.py -- H
"""
import importlib, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(HERE, 'lib'), os.path.join(HERE, 'rooms')]
room = sys.argv[sys.argv.index('--') + 1]
importlib.import_module(room.lower()).build()
