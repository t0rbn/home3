#!/bin/bash

magick mogrify -resize 64  -write ".icon-64.png" "icon.png"
magick mogrify -resize 192 -write  "icon-192.png" "icon.png"
magick mogrify -resize 256 -write   "icon-256.png" "icon.png"
magick mogrify -resize 512 -write   "icon-512.png" "icon.png"

magick mogrify -resize 64  -write ".icon-maskable-64.png" "icon-maskable.png"
magick mogrify -resize 192 -write  "icon-maskable-192.png" "icon-maskable.png"
magick mogrify -resize 256 -write   "icon-maskable-256.png" "icon-maskable.png"
magick mogrify -resize 512 -write   "icon-maskable-512.png" "icon-maskable.png"

