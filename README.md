# Mech Wars online server

A tiny server that lets players find each other worldwide. Game traffic then goes player to player.

## Put it on the internet (free, about 5 minutes) with Render
1. Upload this `server` folder to a new GitHub repository (the files must be at the top of the repo).
2. On render.com: New > Web Service > connect that repository. Render reads `render.yaml`
   (or use: Build `npm install`, Start `npm start`, plan Free).
3. When it is live you get an address like `mech-wars-server.onrender.com`.
4. Check it: open `https://mech-wars-server.onrender.com/` in a browser. You should see a small JSON text.

Railway, Fly.io, Glitch or any VPS also work: run `npm install` then `npm start`. It uses the `PORT` variable.

## Tell the game to use it
In the game open **Code** and type:

    SERVER: mech-wars-server.onrender.com

Every player must do this once (it is saved). Or share a link: `MechWars_NewYear.html?server=mech-wars-server.onrender.com`.
Type `SERVER: DEFAULT` to go back to the free public PeerJS server.

Note: on Render's free plan the server sleeps after ~15 minutes without use, so the first player may wait about 30 seconds.
