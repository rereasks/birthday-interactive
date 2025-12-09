# How to Deploy to GitHub Pages

1.  **Create a New Repository on GitHub**
    *   Go to GitHub.com.
    *   Create a new repo named `birthday-interactive` (it MUST match this name for the links to work).
    *   Make it **Public**.

2.  **Push your code**
    Run these commands in your terminal (I can run the git init/add/commit for you, but you need to add the remote):

    ```bash
    git init
    git add .
    git commit -m "Initial birthday commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/birthday-interactive.git
    git push -u origin main
    ```

3.  **Deploy**
    Once the code is pushed, just run:
    ```bash
    npm run deploy
    ```

4.  **Send the Link**
    Your site will be live at: `https://YOUR_USERNAME.github.io/birthday-interactive/`
