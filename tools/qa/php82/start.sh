#!/bin/sh
# PHP 8.2 compatibility test: runs the Local site nobil-local on PHP 8.2 (Local's own php-8.2 binary, built-in server on
# 127.0.0.1:8082, same database) with the live plugin set (prepend.php). The Local site itself keeps running on PHP 7.4.
# Outgoing curl is cut via a dead proxy; WP HTTP is blocked by the offline mu-plugin. Requests need Host: nobil-local.local:
#   sh tools/qa/php82/start.sh &   then   node tools/qa/php82/compare.mjs   (every page 7.4 vs 8.2)   — stop with pkill -f php82/router.php
# PHP notices/deprecations land in wp-content/debug.log (WP_DEBUG on in Local).
D=$(cd "$(dirname "$0")" && pwd); P82="$HOME/Library/Application Support/Local/lightning-services/php-8.2.29+0/bin/darwin/bin/php"
SOCK="$HOME/Library/Application Support/Local/run/${LOCAL_SITE_ID:?set LOCAL_SITE_ID}/mysql/mysqld.sock"; ROOT="$HOME/Local Sites/nobil-local/app/public"
export https_proxy=http://127.0.0.1:9 http_proxy=http://127.0.0.1:9 HTTPS_PROXY=http://127.0.0.1:9
cd "$ROOT" && exec "$P82" -d auto_prepend_file="$D/prepend.php" -d mysqli.default_socket="$SOCK" -d pdo_mysql.default_socket="$SOCK" -d memory_limit=512M -d error_reporting=-1 -d upload_max_filesize=20M -d post_max_size=25M -S 127.0.0.1:8082 "$D/router.php"
