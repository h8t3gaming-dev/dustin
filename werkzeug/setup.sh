#!/bin/bash
# Einmal pro Sitzung in einem leeren Arbeitsordner ausführen
pip install -q --break-system-packages piper-tts sherpa-onnx soundfile scipy playwright 2>&1 | grep -i error
npm i three@0.188 --silent
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
curl -sSL $B/tts-models/vits-piper-de_DE-thorsten_emotional-medium.tar.bz2 | tar xj
curl -sSL $B/asr-models/sherpa-onnx-whisper-small.tar.bz2 | tar xj
ls -d vits* sherpa*
