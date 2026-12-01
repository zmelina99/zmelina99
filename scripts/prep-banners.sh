#!/bin/sh
# Builds the water + whale shark base images for the banners (requires ImageMagick).
# The shark is cropped from the lettering-free right side of src/original/*.jpg and
# feathered into a flat deep-teal gradient, leaving a clean left zone for the name,
# which build-assets.mjs adds as live vector text. Output feeds build-assets.mjs.
set -e
cd "$(dirname "$0")/src"
T=$(mktemp -d)

feather() { # W H cropW cropH cropX resizePct placeX placeY featherStart out
  magick -size "$1"x"$2" gradient:'#053b50-#03283a' "$T/bg.png"
  magick original/banner.jpg -crop "$3"x"$4"+"$5"+0 +repage -resize "$6"% "$T/c.png"
  CW=$(magick identify -format %w "$T/c.png"); CH=$(magick identify -format %h "$T/c.png")
  magick -size ${CW}x${CH} xc:black -fill white -draw "rectangle $9,0 $CW,$CH" -blur 0x$(( CW / 14 )) "$T/m.png"
  if [ "${11:-0}" -gt 0 ]; then # also fade the crop's top edge into the water
    magick -size ${CW}x${CH} xc:white \( -size ${CW}x${11} gradient:black-white \) -compose over -composite "$T/v.png"
    magick "$T/m.png" "$T/v.png" -compose multiply -composite "$T/m.png"
  fi
  magick "$T/c.png" "$T/m.png" -alpha off -compose copy_opacity -composite "$T/cm.png"
  magick "$T/bg.png" "$T/cm.png" -geometry +$7+$8 -compose over -composite -quality 90 "${10}"
}
feather 1600 400 1000 420 600 100 600 0 230 banner-base.jpg
feather 1200 560 1000 420 600 70 500 250 200 banner-mobile-base.jpg 110
rm -rf "$T"
