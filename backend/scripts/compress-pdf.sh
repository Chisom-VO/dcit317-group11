#!/usr/bin/env bash
# Makes a smaller copy of a PDF for low-bandwidth mode. Owner: backend.
#
# Needs Ghostscript (free):
#   Windows: https://ghostscript.com/releases/gsdnld.html  (command is gswin64c instead of gs)
#   macOS:   brew install ghostscript
#   Ubuntu:  sudo apt install ghostscript
#
# Usage: ./compress-pdf.sh input.pdf output.pdf
#
# MVP plan: run this on uploaded PDFs, upload the result to the
# 'resources-compressed' bucket, and fill in compressed_file_path and
# compressed_size_bytes on the resource row.
# TODO (later, optional): automate this with a Supabase Edge Function or a GitHub Action.
set -euo pipefail

if [ $# -ne 2 ]; then
  echo "Usage: $0 input.pdf output.pdf" >&2
  exit 1
fi

# /ebook = 150 dpi images: much smaller, still readable on a phone.
# Use /screen (72 dpi) for even smaller files.
gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook \
   -dNOPAUSE -dQUIET -dBATCH -sOutputFile="$2" "$1"

echo "Done: $(du -h "$1" | cut -f1) -> $(du -h "$2" | cut -f1)"
