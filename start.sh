#!/bin/bash
echo "启动智贷通前端..."
cd "$(dirname "$0")"
npm install
npm run dev
