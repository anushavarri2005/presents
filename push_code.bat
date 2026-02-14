@echo off
echo Initializing Git repository...
git init
git add .
git commit -m "Initial commit for Yuvi project"
git branch -M main
git remote add origin https://github.com/anushavarri2005/yuvi.git
echo Pushing to GitHub...
git push -u origin main
pause
