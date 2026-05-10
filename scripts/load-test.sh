#!/usr/bin/env bash
set -euo pipefail

kubectl -n escalabilidade run load-generator \
  --image=busybox:1.36 \
  --restart=Never \
  --rm \
  -it \
  -- /bin/sh -c 'while true; do wget -q -O- http://escalabilidade-app/work?durationMs=500 >/dev/null; done'
