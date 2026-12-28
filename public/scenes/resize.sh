#!/bin/bash

rm -r "resized"
mkdir "resized"

magick mogrify -resize 256 -gravity center -path "resized" "./*"

