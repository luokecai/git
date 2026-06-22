# 🎮 Memory Card Game - Nginx Deployment

A simple, deployable memory card game website built with vanilla HTML, CSS, and JavaScript. Perfect for hosting on Nginx.

## Features

- 🎯 Classic memory card matching game
- 🎨 Beautiful gradient design with smooth animations
- 📱 Fully responsive (works on mobile and desktop)
- ⚡ Zero dependencies - pure vanilla JavaScript
- 🔒 Lightweight and secure
- 🚀 Easy to deploy on Nginx

## Game Rules

1. Click on cards to reveal the emoji
2. Match pairs of identical emojis
3. Complete all 8 matches to win
4. Click "Restart Game" to play again

## Files

- `index.html` - Main game page
- `style.css` - Styling and animations
- `game.js` - Game logic
- `nginx.conf` - Nginx server configuration
- `README.md` - This file

## Quick Deployment

### Prerequisites

- Nginx installed on your server
- SSH/root access to the server

### Installation Steps

1. **Clone or download the files**
   ```bash
   git clone https://github.com/luokecai/git.git
   cd git
   git checkout game-website
   ```

2. **Create game directory**
   ```bash
   sudo mkdir -p /usr/share/nginx/html/memory-card-game
   ```

3. **Copy files to Nginx directory**
   ```bash
   sudo cp index.html style.css game.js /usr/share/nginx/html/memory-card-game/
   ```

4. **Configure Nginx**

   Option A: Use the provided configuration
   ```bash
   sudo cp nginx.conf /etc/nginx/sites-available/default
   ```

   Option B: Add to existing configuration
   ```bash
   # Edit /etc/nginx/nginx.conf and include the relevant parts
   sudo nano /etc/nginx/nginx.conf
   ```

5. **Test and reload Nginx**
   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

6. **Access the game**
   - Open your browser and go to `http://your-server-ip/` or `http://your-domain.com/`

## Using Docker

You can also deploy this with Docker:

```dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY game.js /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t memory-game .
docker run -p 80:80 memory-game
```

## Customization

### Change Game Emojis

Edit `game.js` and modify the `emojis` array:

```javascript
const emojis = ["🍎", "🍌", "🔑", "🍕", "🦄", "⚽", "🚗", "🎩"];
```

### Customize Colors

Edit `style.css` to change the gradient colors. Look for `linear-gradient` values.

### Change Grid Size

To create a different grid size (e.g., 3x3 instead of 4x4):

1. Update `style.css` grid-template-columns: `repeat(3, 100px)`
2. Update `game.js` with different number of emojis

## Troubleshooting

**Game not loading:**
- Check file permissions: `sudo chmod 644 /usr/share/nginx/html/memory-card-game/*`
- Check Nginx error log: `sudo tail -f /var/log/nginx/error.log`

**CORS issues:**
- Usually not an issue for static files, but check browser console (F12) for errors

**Performance:**
- Enable gzip compression in nginx.conf (already included)
- Browser caches assets for 7 days

## License

Free to use and modify!

## Support

For issues or suggestions, please create an issue on GitHub.

---

**Enjoy the game! 🎉**