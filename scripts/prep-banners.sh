#!/bin/sh
# Tonal grade for the baked-in banner artwork (requires ImageMagick).
# Darkens mid-tones in the left "lettering" zone with a gamma curve, which leaves
# the near-white lettering untouched while deepening the water and coral behind
# it, and warms the sunlit top. Output feeds build-assets.mjs.
set -e
cd "$(dirname "$0")/src"
grade() { # in out textZoneFraction
  W=$(magick identify -format %w "$1"); H=$(magick identify -format %h "$1")
  ZONE=$(awk "BEGIN{print int($W*$3)}"); BLUR=$(awk "BEGIN{print int($W*0.08)}")
  magick "$1" \( +clone -gamma 1.45 -modulate 92,105,100 \) \
    \( -size ${W}x${H} xc:black -fill white -draw "rectangle 0,0 $ZONE,$H" -blur 0x$BLUR \) \
    -composite -quality 92 "$2"
}
grade original/banner.jpg banner.jpg 0.40
grade original/banner-mobile.jpg banner-mobile.jpg 0.46
