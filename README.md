# 💕 Valentine's Day Website for Your Special Someone 💕

A beautiful, interactive, and romantic website to express your love!

## ✨ Features

- **Floating Hearts Animation** - Beautiful hearts floating across the screen
- **Love Letter Section** - A romantic letter expressing your feelings
- **Photo Gallery** - Showcase your memories together with hover effects
- **Timeline** - Your love story timeline
- **100 Reasons I Love You** - Scroll through 100 beautiful reasons
- **Gift Section** - Interactive virtual gifts including:
  - Virtual Rose
  - Love Coupons
  - Star Named After Her
  - Promise Ring
  - Love Playlist
  - Date Ideas Jar
- **Countdown Timer** - Time you've been together
- **Quote Carousel** - Rotating love quotes
- **Music Player** - Background romantic music
- **Easter Egg** - Try the Konami Code! (↑↑↓↓←→←→BA)
- **Responsive Design** - Works perfectly on mobile and desktop

## 🎨 How to Personalize

### 1. Add Your Photos
Place your photos in the `photos/` folder with these names:
- `photo1.jpg` - Your First Date
- `photo2.jpg` - That Special Moment
- `photo3.jpg` - Our Adventure Together
- `photo4.jpg` - Dinner Date Night
- `photo5.jpg` - Sunset Together
- `photo6.jpg` - Our Silly Moments
- `photo7.jpg` - My Favorite Picture Of Us
- `photo8.jpg` - Road Trip Memories

You can also update the captions in `script.js` under the `CONFIG.photos` array.

### 2. Set Your Anniversary Date
Open `script.js` and find the `CONFIG` object at the top:
```javascript
const CONFIG = {
    // Set your relationship start date (YYYY, Month-1, Day)
    // Example: January 15, 2024 would be: new Date(2024, 0, 15)
    relationshipStartDate: new Date(2024, 0, 14),
    
    // Your names
    yourName: "Your Name",
    partnerName: "Her Name",
    ...
};
```

### 3. Add Background Music (Optional)
Place a romantic MP3 file in the `music/` folder named `romantic-song.mp3`

Suggested songs:
- "Perfect" by Ed Sheeran
- "All of Me" by John Legend
- "A Thousand Years" by Christina Perri

### 4. Customize the Love Letter
Open `index.html` and find the `.love-letter` section to edit the letter content.

### 5. Edit the 100 Reasons
Open `script.js` and find the `reasons` array to personalize with your own reasons!

### 6. Update Timeline Events
Edit the timeline section in `index.html` with your actual dates and memories.

## 🚀 How to Open

Simply open `index.html` in any web browser:
- Double-click the file, OR
- Right-click → Open with → Your Browser

For the best experience, use Chrome, Firefox, or Edge.

## 📱 Mobile Friendly

The website is fully responsive and looks great on:
- Desktop computers
- Tablets
- Mobile phones

## 🎁 Gift Ideas Features

Each gift card is interactive:
- **Rose** - Shows a romantic message
- **Coupons** - 10 redeemable love coupons
- **Star** - A star certificate named after her
- **Promise** - Your heartfelt promises
- **Playlist** - Suggested romantic songs
- **Date Jar** - Random date idea picker

## 💡 Tips

1. **Test before showing** - Make sure all photos load correctly
2. **Add your best photos** - Quality matters!
3. **Personalize the letter** - Make it heartfelt and genuine
4. **Check on her phone** - Test on mobile too
5. **Consider hosting it online** - Use GitHub Pages or Netlify for free hosting

## 🌐 Hosting Online (Optional)

To share this website as a link:

1. **GitHub Pages** (Free):
   - Create a GitHub account
   - Create a new repository
   - Upload all files
   - Enable GitHub Pages in settings

2. **Netlify** (Free):
   - Go to netlify.com
   - Drag and drop your folder
   - Get a shareable link instantly!

## ❤️ Final Notes

This website was created with love to help you express your feelings. Remember, it's not just about the website - it's about the thought and love you put into it.

**Happy Valentine's Day! 💕**

---
*Made with ❤️ for love*
