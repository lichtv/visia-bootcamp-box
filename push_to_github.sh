#!/bin/bash

# Script tự động khởi tạo git và push repo visia-bootcamp-box lên GitHub
cd "$(dirname "$0")"

echo "🚀 Bắt đầu khởi tạo và push VISIA Bootcamp Box lên GitHub..."

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    git init
    git branch -M main
fi

# Add all files
git add .
git commit -m "feat: initial commit VISIA Bootcamp Box (Vercel Frontend + Google Ecosystem Backend)"

# Check if gh CLI is installed
if command -v gh &> /dev/null; then
    echo "🔑 Đang tự động tạo repo GitHub bằng gh CLI..."
    gh repo create visia-bootcamp-box --public --source=. --remote=origin --push
else
    echo "⚠️ Chưa tìm thấy gh CLI. Vui lòng thêm remote GitHub cá nhân bằng lệnh:"
    echo "   git remote add origin https://github.com/lichtv/visia-bootcamp-box.git"
    echo "   git push -u origin main"
fi

echo "✅ Hoàn tất!"
