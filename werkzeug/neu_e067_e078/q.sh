#!/bin/bash
# Warteschlange: rendert alle Ordner aus q.txt nacheinander
while true; do n=$(head -1 q.txt); if [ -z "$n" ]; then [ -f q.ende ] && break; sleep 3; continue; fi
 bash go.sh $n > $n/go.log 2>&1; sed -i 1d q.txt; done
