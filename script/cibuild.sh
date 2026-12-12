#!/usr/bin/env bash
set -e # halt script on error

bundle exec bundle-audit check --update
bundle exec jekyll build
bundle exec htmlproofer _site --disable-external --allow-hash-href
