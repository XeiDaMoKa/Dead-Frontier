# <img src="chrome-extension/art/icon48.png" width="38" alt="" /> XeiDeadFrontier

Seven tools for the original Dead Frontier browser game in Fairview. Install the Chrome extension and switch features on and off, or install individual userscripts.

## Install the Chrome extension

1. Download the [current v1.0.0 hotfix ZIP](https://github.com/XeiDaMoKa/Dead-Frontier/releases/download/v1.0.0/XeiDeadFrontier-v1.0.0-hotfix.zip) and extract it to a folder you can keep.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode**.
3. Choose **Load unpacked** and select the extracted folder containing `manifest.json`.
4. Open XeiDeadFrontier from the toolbar to choose your tools, then reload [Dead Frontier](https://fairview.deadfrontier.com/onlinezombiemmo/index.php).

If you're switching from userscripts, disable the matching scripts in your manager to avoid duplicate controls. In the same browser profile, your saved Fairview favorites, ignored items, and Collection Book entries carry over.

To update, extract the new package into the same folder and click **Reload** in `chrome://extensions`.

## Install individual userscripts

Install [Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) or use your existing userscript manager. Open an **Install** link below, confirm it in the manager, and reload the game.

**Favorites** uses the favorite icons from **Layouts**. **Market** can work on its own. Its drag-to-favorite shortcut uses the Marketplace icon from **Layouts**.

## Index

- [Layouts Script](#layouts)
- [Prices Script](#prices)
- [Items Script](#items)
- [Market Script](#market)
- [Missions Script](#missions)
- [Cheapest Script](#cheapest)
- [Favorites Script](#favorites)
- [Sources](#sources)

---

### <a id="layouts"></a>

## <img src="chrome-extension/art/Layouts-Logo.png" width="40" /> Layouts Script

[Install Layouts](https://raw.githubusercontent.com/XeiDaMoKa/Dead-Frontier/main/Layouts.user.js)

### Features
- Comfortaa Font (change code to any Google Font)
- Organizes the side bar layout
- Adds icons to Outpost locations
- Hold icons to add to favorites (includes collection book)
- Dynamic weapon sidebar layout depending on weapons equipped
- Adds colored XP % for next level (red > yellow > green)
- Removes % from status and adds missing value
- Removes 100% text and adds green glow to the image
- Boss Map toggle on top of the page
- OA warning system in page
- Remove Facebook button

![Layouts Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Layouts/img/Layouts-Guide.png)

---

### <a id="prices"></a>

## <img src="chrome-extension/art/Prices-Logo.png" width="40" /> Prices Script

[Install Prices](https://raw.githubusercontent.com/XeiDaMoKa/Dead-Frontier/main/Prices.user.js)

### Features
- Lowest market prices in tooltip on item hover (60sec) (color dependent)
- Displays difference between scrap and market price
- For bullets shows full price for your quantity in the cheapest market price per unit
- Collection Book in tooltip (visit once each category tab to update)

![Prices Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Prices/img/Prices-Guide-1.png)
![Prices Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Prices/img/Prices-Guide-2.png)

---

### <a id="items"></a>

## <img src="chrome-extension/art/Items-Logo.png" width="40" /> Items Script

[Install Items](https://raw.githubusercontent.com/XeiDaMoKa/Dead-Frontier/main/Items.user.js)

### Features
- Fixes the item images for the colored version
- Repositions / Zooms items in their slots
- If an item is missing, add it at the top of the code (or DM me)

![Items Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Items/img/Items-Guide.png)

---

### <a id="market"></a>

## <img src="chrome-extension/art/Market-Logo.png" width="40" /> Market Script

[Install Market](https://raw.githubusercontent.com/XeiDaMoKa/Dead-Frontier/main/Market.user.js)

### Features
- Colors the item names in the market
- Drag & Drop items in the Market Display to normal search
- Drag & Drop on the favorited Market icon from any page (requires Layout script)
- Drag & Drop in the Search bar to search for services
- Shows only the cheapest service per level
- Shows the value of sold items in message headers

![Market Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Market/img/Market-Guide-1.png)
![Market Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Market/img/Market-Guide-2.png)
![Market Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Market/img/Market-Guide-3.png)

---

### <a id="missions"></a>

## <img src="chrome-extension/art/Missions-Logo.png" width="40" /> Missions Script

[Install Missions](https://raw.githubusercontent.com/XeiDaMoKa/Dead-Frontier/main/Missions.user.js)

### Features
- Redesigns the missions layout

![Missions Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Missions/img/Missions-Guide-1.png)
![Missions Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Missions/img/Missions-Guide-2.png)

---

### <a id="cheapest"></a>

## <img src="chrome-extension/art/Cheapest-Logo.png" width="40" /> Cheapest Script

[Install Cheapest](https://raw.githubusercontent.com/XeiDaMoKa/Dead-Frontier/main/Cheapest.user.js)

### Features
- Works only in Inner City inventory
- Highlights the cheapest item in scrap in yellow
- Drop the item in the text area to ignore/un-ignore
- Ignored items highlighted in red when text is hovered

![Cheapest Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Cheapest/img/Cheapest-Guide-1.png)
![Cheapest Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Cheapest/img/Cheapest-Guide-2.png)

---

### <a id="favorites"></a>

## <img src="chrome-extension/art/Favorites-Logo.png" width="40" /> Favorites Script

[Install Favorites](https://raw.githubusercontent.com/XeiDaMoKa/Dead-Frontier/main/Favorites.user.js)

### Features
(This script is just enhancements for the Layout script favorite feature)
- Adds deposit and withdraw to Bank icon
- Each click in the value input is your chosen value (edit code)
- Market icon shows medical , bullets and food (change code for the items you want)
- Green highlist in the Cheapest by points assuming service (edit values in code)
- Compares prices with value to show the cheapest
- Replaces money on hand warning with deposit all button

![Favorites Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Favorites/img/Favorites-Guide-2.png)
![Favorites Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Favorites/img/Favorites-Guide-1.png)
![Favorites Script](https://host.xeidamoka.com/DeadFrontier/Scripts/Favorites/img/Favorites-Guide-3.png)

---

## Sources

[![Website](https://img.shields.io/badge/%F0%9F%8C%90_Website-330066?style=flat)](https://xeidamoka.com/DeadFrontier/Scripts)
[![GitHub](https://img.shields.io/badge/GitHub-003366?style=flat&logo=github&logoColor=white)](https://github.com/XeiDaMoKa/Dead-Frontier)
[![Support](https://img.shields.io/badge/%F0%9F%A7%9F_Support-663300?style=flat)](https://fairview.deadfrontier.com/onlinezombiemmo/index.php?action=pm;sa=send)
[![Issues](https://img.shields.io/badge/%F0%9F%90%9E_Issues-660000?style=flat)](https://github.com/XeiDaMoKa/Dead-Frontier/issues)

---

### Credits
- **XeiDaMoKa**

### Special Thanks
- **Zega**: Inspiration for many script concepts
- **HotRods**: Pending permission
- **AI**: Made some things easy, others not so much
