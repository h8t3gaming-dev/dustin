#!/bin/bash
# Einmal pro Sitzung in einem leeren Arbeitsordner ausführen
pip install -q --break-system-packages piper-tts sherpa-onnx soundfile scipy playwright 2>&1 | grep -i error
npm i three@0.188 --silent
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
for v in vits-piper-de_DE-thorsten-high vits-coqui-de-css10 sherpa-onnx-supertonic-3-tts-int8-2026-05-11; do curl -sSL $B/tts-models/$v.tar.bz2 | tar xj; done
curl -sSL $B/asr-models/sherpa-onnx-whisper-small.tar.bz2 | tar xj
ls -d vits* sherpa*
