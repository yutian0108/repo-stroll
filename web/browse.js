'use strict'
;
const seededGuides=new Set(["51bodila--quant-trading-math","ace-music--ace-music-v1-flash","activitywatch--activitywatch","actualbudget--actual","alacritty--alacritty","andrewyng--openworker","ankitects--anki","anshpay--simbox","anthropics--skills","anuken--mindustry","apache--echarts","appflowy-io--appflowy","arjun988--blender-skills","audacity--audacity","backnotprop--plannotator","bitcoin--bitcoin","blender--blender","bunnymarcus--nano-banana-3-api","ccfos--nightingale","celestiaproject--celestia","clementine-player--clementine","colorlibhq--adminlte","comfy-org--comfyui","copilotkit--openbot","dani-garcia--vaultwarden","darktable-org--darktable","erkamyaman--sleepytoken","excalidraw--excalidraw","facebookresearch--universal-brain","fastfetch-cli--fastfetch","files-community--files","fontforge--fontforge","freecad--freecad","godotengine--godot","goldendict--goldendict","google--fonts","google-labs-code--stitch-skills","gplates--gplates","graphiteeditor--graphite","grocy--grocy","gyroflow--gyroflow","halo-dev--halo","handbrake--handbrake","hejingzhouai--geminidock","helix-editor--helix","highlightjs--highlight.js","hkuds--cli-anything","home-assistant--core","huggingface--transformers","hydrogen-music--hydrogen","idvel--rime-ice","immich-app--immich","jaciezyt--bot-avatar","jaksenc--icon-design","jellyfin--jellyfin","jgraph--drawio","jingyaogong--minimind","johnfactotum--foliate","jundot--omlx","kajisho5--ffmpeg-skill","kde--kdenlive","kde--krita","kde--kstars","koala73--worldmonitor","koreader--koreader","kovidgoyal--calibre","langbot-app--langbot","languagetool-org--languagetool","larpcity--larpcity-neo","laurent22--joplin","lichess-org--lila","lizhipay--acg-faka","lmms--lmms","localsend--localsend","loreanxavier--wincompositorguard","love2d--love","luanti-org--luanti","lucide-icons--lucide","magnitudedev--magnitude","manimcommunity--manim","maotoumao--musicfree","maplibre--maplibre-gl-js","matplotlib--matplotlib","mdn--content","mermaid-js--mermaid","microsoft--monaco-editor","microsoft--powertoys","microsoft--vscode","misakago--langcore-live2d-studio","mixxxdj--mixxx","mksglu--context-mode","mlfoundations--open_clip","moriafly--saltplayersource","mrdoob--three.js","musescore--musescore","mvanhorn--last30days-skill","ncase--trust","neovim--neovim","niko1221--strata","nomacs--nomacs","nousresearch--hermes-agent","nushell--nushell","obra--superpowers","obsidianmd--obsidian-skills","obsproject--obs-studio","ocornut--imgui","ollama--ollama","openai--whisper","openframeworks--openframeworks","openra--openra","openscad--openscad","openshot--openshot-qt","openspace--openspace","openstreetmap--id","openttd--openttd","owid--owid-grapher","p-e-w--heretic","papapitufo--atlas","paperjs--paper.js","pathofbuildingcommunity--pathofbuilding-poe2","penpot--penpot","petergpt--cpp-3d-styles","philipwalton--solved-by-flexbox","photoprism--photoprism","picocss--pico","pingdotgg--t3code","pixijs--pixijs","pmndrs--drei","pmndrs--react-three-fiber","processing--p5.js","processing--processing4","qgis--qgis","rawtherapee--rawtherapee","ritonchain--awesome-free-ai-apis","rover1218--pixelperch","rustdesk--rustdesk","scottsloan--bili23-downloader","shengshu-ai--vidu-s3","shintokosei--opusetta","simonw--datasette","simple-icons--simple-icons","sngyai--sequoia-x","sonic-pi-net--sonic-pi","stablyai--orca","stellarium--stellarium","sunshinestream--sunshine","supertux--supertux","tabler--tabler-icons","tailwindlabs--heroicons","tandoorrecipes--recipes","tiann--idroid","tldraw--tldraw","toeverything--affine","tonejs--tone.js","tradermonty--claude-trading-skills","unslothai--unsloth","vastsa--filecodebox","ventoy--ventoy","weave-os--router","weightspacelabs--theta","wesnoth--wesnoth","yunaiv--ruoyi-vue-pro","zim-desktop-wiki--zim-desktop-wiki"])
;
const icons={"Github":"<path d=\"M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656\"></path>","Bookmark":"<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"/>","Compass":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","Search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","Settings2":"<path d=\"M14 17H5\"/><path d=\"M19 7h-9\"/><circle cx=\"17\" cy=\"17\" r=\"3\"/><circle cx=\"7\" cy=\"7\" r=\"3\"/>","Settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","Dices":"<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\"/><path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\"/><path d=\"M6 18h.01\"/><path d=\"M10 14h.01\"/><path d=\"M15 6h.01\"/><path d=\"M18 9h.01\"/>","Flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>","Rocket":"<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\"/><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\"/>","Languages":"<path d=\"m5 8 6 6\"/><path d=\"m4 14 6-6 2-3\"/><path d=\"M2 5h12\"/><path d=\"M7 2h1\"/><path d=\"m22 22-5-10-5 10\"/><path d=\"M14 18h6\"/>","Gem":"<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\"/><path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\"/><path d=\"M2 9h20\"/>","LayoutGrid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","List":"<path d=\"M3 5h.01\"/><path d=\"M3 12h.01\"/><path d=\"M3 19h.01\"/><path d=\"M8 5h13\"/><path d=\"M8 12h13\"/><path d=\"M8 19h13\"/>","CodeXml":"<path d=\"m18 16 4-4-4-4\"/><path d=\"m6 8-4 4 4 4\"/><path d=\"m14.5 4-5 16\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","ChevronUp":"<path d=\"m18 15-6-6-6 6\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","ChevronLeft":"<path d=\"m15 18-6-6 6-6\"/>","ArrowRight":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","ArrowUpRight":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","ArrowLeft":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","ArrowUp":"<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>","RefreshCw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","Star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\"/>","GitFork":"<circle cx=\"12\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\"/><path d=\"M12 12v3\"/>","TrendingUp":"<path d=\"M16 7h6v6\"/><path d=\"m22 7-8.5 8.5-5-5L2 17\"/>","Shuffle":"<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>","Sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","Globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","Copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","BookOpen":"<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>","Clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>","CalendarDays":"<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M8 13h.01\"/><path d=\"M12 13h.01\"/><path d=\"M16 13h.01\"/><path d=\"M8 17h.01\"/><path d=\"M12 17h.01\"/><path d=\"M16 17h.01\"/>","FolderOpen":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>","Ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","Heart":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>","Download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","Upload":"<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>","Trash2":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","PenLine":"<path d=\"M13 21h8\"/><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/>","SlidersHorizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>","Sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","Moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","Keyboard":"<path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/>","Info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","EyeOff":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","CircleCheck":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 9-5.5 5.5L8 12\"/>","CheckCheck":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","Telescope":"<path d=\"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44\"/><path d=\"m13.56 11.747 4.332-.924\"/><path d=\"m16 21-3.105-6.21\"/><path d=\"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z\"/><path d=\"m6.158 8.633 1.114 4.456\"/><path d=\"m8 21 3.105-6.21\"/><circle cx=\"12\" cy=\"13\" r=\"2\"/>","SearchX":"<path d=\"m13.5 8.5-5 5\"/><path d=\"m8.5 8.5 5 5\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","Inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\"/>","SquareArrowOutUpRight":"<path d=\"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6\"/><path d=\"m21 3-9 9\"/><path d=\"M15 3h6v6\"/>","Link":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/><path d=\"m9 15 6-6\"/>","ExternalLink":"<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","CircleAlert":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>","BookMarked":"<path d=\"M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2\"/><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/>","FileText":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","ArrowDownUp":"<path d=\"m3 16 4 4 4-4\"/><path d=\"M7 20V4\"/><path d=\"m21 8-4-4-4 4\"/><path d=\"M17 4v16\"/>","Loader":"<path d=\"M12 2v4\"/><path d=\"m16.2 7.8 2.9-2.9\"/><path d=\"M18 12h4\"/><path d=\"m16.2 16.2 2.9 2.9\"/><path d=\"M12 18v4\"/><path d=\"m4.9 19.1 2.9-2.9\"/><path d=\"M2 12h4\"/><path d=\"m4.9 4.9 2.9 2.9\"/>","CircleHelp":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\"/><path d=\"M12 17h.01\"/>","Palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","Camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>","Music2":"<path d=\"m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18\"/><circle cx=\"9\" cy=\"18\" r=\"4\"/>","Gamepad2":"<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\"/>","Orbit":"<path d=\"M20.341 6.484A10 10 0 0 1 10.266 21.85\"/><path d=\"M3.659 17.516A10 10 0 0 1 13.74 2.152\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><circle cx=\"19\" cy=\"5\" r=\"2\"/><circle cx=\"5\" cy=\"19\" r=\"2\"/>","BookOpenText":"<path d=\"M12 5v16\"/><path d=\"M16 13h2\"/><path d=\"M16 9h2\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/><path d=\"M6 13h2\"/><path d=\"M6 9h2\"/>","Coffee":"<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>","Terminal":"<path d=\"M12 19h8\"/><path d=\"m4 17 6-6-6-6\"/>","Bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>","Volume2":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>","SquarePause":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><line x1=\"10\" x2=\"10\" y1=\"15\" y2=\"9\"/><line x1=\"14\" x2=\"14\" y1=\"15\" y2=\"9\"/>","Pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/>","Play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>","Layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","WandSparkles":"<path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72\"/><path d=\"m14 7 3 3\"/><path d=\"M5 6v4\"/><path d=\"M19 14v4\"/><path d=\"M10 2v2\"/><path d=\"M7 8H3\"/><path d=\"M21 16h-4\"/><path d=\"M11 3H9\"/>","Highlighter":"<path d=\"m9 11-6 6v3h9l3-3\"/><path d=\"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4\"/>","BookA":"<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/><path d=\"m8 13 4-7 4 7\"/><path d=\"M9.1 11h5.7\"/>","ScanText":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 8h8\"/><path d=\"M7 12h10\"/><path d=\"M7 16h6\"/>","Headphones":"<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"/>","LibraryBig":"<rect width=\"8\" height=\"18\" x=\"3\" y=\"3\" rx=\"1\"/><path d=\"M7 3v18\"/><path d=\"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z\"/>","GalleryHorizontalEnd":"<path d=\"M2 7v10\"/><path d=\"M6 5v14\"/><rect width=\"12\" height=\"18\" x=\"10\" y=\"3\" rx=\"2\"/>"};
;
'use strict'
// Rotate whole disciplines before picking another project from the same discipline.
const fields={
 '视觉设计':['Palette','#cc9aff','graphic-design','typography','icon-pack','design-system','vector-graphics'],
 '音乐声音':['Music2','#f3a7c9','music-production','audio-editor','synthesizer','music-player','midi'],
 '摄影影像':['Camera','#ffbb86','photo-editing','video-editor','photography','image-viewer','photo-gallery'],
 '游戏互动':['Gamepad2','#9fc5ff','puzzle-game','board-game','platformer','gamedev','game-engine'],
 '科学自然':['Telescope','#73dabc','astronomy','geography','physics-simulation','cartography','data-visualization'],
 '阅读学习':['BookOpen','#ffcf69','ebook-reader','language-learning','flashcards','learning-resources','education'],
 '创意编程':['Orbit','#caa2fe','creative-coding','generative-art','creative-code','p5js','webgl'],
 '生活效率':['Coffee','#82c7ed','productivity','recipes','personal-knowledge-management','self-hosted','note-taking'],
 '开发工具':['Terminal','#9ad9ae','code-editor','developer-tools','terminal','debugging','cli'],
 'AI 专区':['Bot','#91aaff','artificial-intelligence','llm','machine-learning']
}
const diverse=Object.keys(fields).slice(0,-1)
const aiTest=/(?:^|[^a-z0-9])(?:ai|llms?|gpt\d*|claude|embeddings?|agents?|chatbots?|openai|gemini|diffusion|deepseek|mcp|ai-powered|copilot|transformers?|neural network|machine learning|deep learning|generative ai|artificial intelligence|comfyui|langchain|chatgpt|torch|aigc|whisper|ollama)(?:[^a-z0-9]|$)|大模型|人工智能|智能体|生成式|模型推理/i

const extraByField={},flight=new Map(),backup={}
let field='',deck=[],catalog=[],fieldDay=0
const localDay=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,13))/86400000)}
const cycle=(rs,n)=>{if(!rs.length)return [];const cut=(n%rs.length+rs.length)%rs.length;return rs.slice(cut).concat(rs.slice(0,cut))}
const liveRows=()=>Object.values(extraByField).flatMap(v=>v.rows||[]).concat(Object.values(backup).flat())
let indexedCatalog=null,byId,catalogIDs
function repoIndex(){
 if(indexedCatalog!==catalog){
  indexedCatalog=catalog
  catalogIDs=new Set(catalog.map(r=>r.id))
  byId=new Map([...catalog,...liveRows()].map(r=>[L(r.id),r]))
 }
 return byId
}
function fieldBadge(g){
 const item=Object.hasOwn(fields,g)?fields[g]:zone?.name===g?[zone.symbol,zone.color]:null
 if(!item)return '<span class="meta-end">'+e(g)+'</span>'
 return '<span class="meta-end field-badge" style="--accent:'+item[1]+'">'+ico(item[0],14)+e(g)+'</span>'
}

function initializeFields(list,first){
 indexIntroductions(first)
 if(list?.length>=60)db.collection=list
 catalog=[...db.collection]
 restoreTrail()
 if(pref.keepHistory)for(const key of readLocal('gg.cards',[]))pastCards.add(key)
 const known=new Set(catalog.map(r=>L(r.id)))
 for(const g of Object.keys(fields)){
  const saved=loadField(g)
  saved.rows=selectRows(saved.rows,g,known)
  extraByField[g]=saved
 }
 for(const g of diverse)backup[g]=selectRows(first?.[g]?.rows||[],g,known).map(r=>({...r,online:false,backup:true}))
 repoIndex()
}
function fieldPicks(){
 fieldDay=localDay();resetDeck()
 const order=cycle(diverse,fieldDay)
 const c=order.slice(0,5).map((g,i)=>{
  const rs=catalog.filter(r=>r.group===g)
  return cycle(rs,fieldDay+1+i*2)[0]
 }).filter(Boolean)
 return c.length?c:catalog.slice(0,5)
}
function allFor(g){
 const pool=zonePool(g)
 if(pool)return pool.rows
 const originals=catalog.filter(r=>r.group===g)
 const live=extraByField[g]?.rows||[]
 if(g==='AI 专区')return unique([...live,...originals,...['daily','weekly','fresh'].flatMap(k=>(db.feeds[k]?.items||[]).filter(r=>aiTest.test(r.id+' '+r.raw)).map(r=>({...r,group:g,gain:null})))])
 return [...live,...originals,...(backup[g]||[])]
}
function fieldBar(){
 const holder=$('#fields')
 holder.hidden=!inMix()||!!zone
 if(holder.hidden){holder.innerHTML='';return}
 holder.innerHTML=['',...Object.keys(fields)].map(g=>{
  const [name,accent]=fields[g]||['Layers','#b9a0fb']
  return '<button class="field '+(field===g?'selected':'')+'" '+act('field',g)+' aria-pressed="'+(field===g)+'" style="--accent:'+accent+'">'+ico(name,15)+(g||'全部')+'</button>'
 }).join('')
}
;
'use strict'
// Each field keeps a small rolling buffer. The search cursor outlives the rows.
const moreTopics={
 '视觉设计':'ui-design fonts icons color-palette illustration figma drawing svg design-resources animation',
 '音乐声音':'audio music-visualizer daw sound-design vst synthesizers sound music-theory sheet-music sequencer',
 '摄影影像':'video-editing raw photo-management photo-editor image-editor video-player timelapse photo-album video-processing camera',
 '游戏互动':'game-development godot game-2d roguelike card-game simulation-game sandbox-game retro-games interactive-fiction chess',
 '科学自然':'openstreetmap climate weather astronomy-visualization planetarium ecology maps mathematics physics simulation',
 '阅读学习':'dictionary education-apps study language-tools reading epub spaced-repetition e-learning books learning',
 '创意编程':'threejs shaders procedural-generation processing glsl ascii-art generative graphics fractals visualization',
 '生活效率':'todo calendar finance fitness budgeting task-management home-automation cookbook habits markdown-editor',
 '开发工具':'text-editor git gui terminal-emulator static-site-generator documentation code-formatting database devtools testing',
 'AI 专区':'computer-vision deep-learning natural-language-processing inference speech-recognition'
}
const stream={added:0,failed:0,resume:0,error:'',timer:0,last:'',waiting:'',batch:false}
const attempted={}
const perRequest=8400
const inMix=()=>page==='home'&&pref?.feed==='mix'
const browsing=()=>!!db&&!document.hidden&&(inMix()||randomMode||stream.waiting==='draw')
const streamGroup=()=>inMix()?field:''
function readLocal(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
function saveLocal(key,value){
 try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
function loadField(g){
 const saved=readLocal('gg.field.'+g,{})
 return {at:+saved.at||0,turn:+saved.turn||0,cursors:saved.cursors||{},rows:Array.isArray(saved.rows)?saved.rows:[]}
}
function selectRows(items,g,known,allowAI=g==='AI 专区'){
 const rows=[]
 for(const r of items){
  if(!r?.raw||!/^[a-zA-Z0-9][\w-]*\/[\w.-]+$/.test(r.id)||known.has(L(r.id)))continue
  if(!allowAI&&aiTest.test([r.id,r.raw,...(r.topics||[])].join(' ')))continue
  known.add(L(r.id))
  rows.push({...r,group:g,online:true})
 }
 return rows
}
function searchPlan(g,cache){
 if(cache.spec?.keyword){
  const topic='keyword'
  const q=cache.spec.keyword+' archived:false fork:false'
  return {q,topic,page:cache.turn+1,window:0}
 }
 const tags=cache.spec?.topics||fields[g].slice(2).concat(moreTopics[g].split(' '))
 const index=cache.turn%tags.length
 const topic=tags[index]
 const cursor=cache.cursors[topic]||{page:1,window:0}
 // Rotate broad pages, recent creations and narrower date ranges on deep dives.
 const recent=index%4===2
 let range=recent?'stars:>3':'stars:>15'
 const iso=d=>d.toISOString().slice(0,10)
 if(cursor.window){
  const to=new Date()
  to.setUTCMonth(to.getUTCMonth()-(cursor.window-1)*6)
  const from=new Date(to)
  from.setUTCMonth(from.getUTCMonth()-6)
  range='stars:>3 created:'+iso(from)+'..'+iso(to)
 }else if(recent)range+=' created:>='+iso(new Date(Date.now()-365*86400000))
 const q='topic:'+topic+' archived:false fork:false '+range+(g==='AI 专区'||cache.spec?.allowAI?'':' -topic:ai -topic:llm')
 return {q,topic,page:cursor.page,window:cursor.window}
}
function advancePlan(cache,plan,count){
 const next=plan.page>=10||count<20
 cache.cursors[plan.topic]=next?{page:1,window:(plan.window+1)%36}:{page:plan.page+1,window:plan.window}
 cache.turn++
 cache.at=Date.now()
}
function stock(g){
 return (zonePool(g)||extraByField[g]).rows.reduce((n,r)=>n+(!dealtIDs.has(L(r.id))&&!pastCards.has(L(r.id))&&!presented.has(L(r.id))?1:0),0)
}
function neededField(){
 const g=streamGroup()
 const special=zonePool(g)
 if(special)return !special.done&&(!special.at||stock(g)<24||stream.waiting||stream.batch)?g:''
 const stale=k=>new Date(extraByField[k].at).toDateString()!==dateKey
 if(g)return stock(g)<60||stale(g)||stream.waiting||stream.batch?g:''
 const groups=cycle(diverse,fieldDay).map(k=>({k,n:stock(k),at:attempted[k]||extraByField[k].at}))
 const need=groups.filter(b=>b.n<18||stale(b.k)||stream.waiting||stream.batch)
 return need.sort((a,b)=>a.at-b.at||a.n-b.n)[0]?.k||''
}
function planFill(delay=0){
 clearTimeout(stream.timer)
 if(!browsing())return
 stream.timer=setTimeout(fillBuffer,delay)
}
async function fillBuffer(){
 if(!browsing())return
 const g=neededField()
 if(!g){refreshStatus();planFill(60000);return}
 const special=zonePool(g)
 // Selecting a new area is an explicit search. Later pages share the usual
 // rate limit with discovery. A server-requested cooldown applies to both.
 const initial=special&&!special.started&&stream.error!=='limit'
 if(flight.has(g)||flight.size&&!initial)return
 const wait=initial?0:Math.max(stream.resume,readLocal('gg.nextSearch',0))-Date.now()
 if(wait>0){refreshStatus();planFill(wait+30);return}
 // Reserve search capacity for manual queries and coordinate visible app windows.
 const start=async()=>{
  if(!browsing()||g!==neededField()||special!==zonePool(g)||flight.has(g))return
  if(!initial&&(flight.size||readLocal('gg.nextSearch',0)>Date.now()))return
  if(special)special.started=true
  stream.resume=Date.now()+perRequest
  saveLocal('gg.nextSearch',stream.resume)
  const cache=special||extraByField[g],plan=searchPlan(g,cache)
  attempted[g]=Date.now()
  const request=api('search',{q:plan.q,page:plan.page},19000,special?.controller.signal)
  flight.set(g,request);refreshStatus()
  let count=0
  try{
   const data=await request
   if(special&&special!==zonePool(g))return
   const known=new Set((special?cache.rows:[...catalog,...liveRows()]).map(r=>L(r.id)))
   const rows=selectRows(data.items,g,known,special?.spec.allowAI).filter(r=>!dealtIDs.has(L(r.id))&&!presented.has(L(r.id)))
   count=rows.length
   advancePlan(cache,plan,data.items.length)
   // Evict consumed rows first. IDs already used by R are tracked independently.
   const score=r=>Number(dealtIDs.has(L(r.id)))*2+Number(presented.has(L(r.id))||pastCards.has(L(r.id)))
   cache.rows=[...rows,...cache.rows].sort((a,b)=>score(a)-score(b)).slice(0,100)
   if(special){
    cache.empty=count?0:cache.empty+1
    cache.done=cache.spec.keyword?plan.page>=10||data.items.length<22:cache.empty>=cache.spec.topics.length
    if(cache.done&&!count){
     if(stream.waiting||stream.batch)toast('这个分区暂时没有新项目了')
     stream.waiting='';stream.batch=false
    }
   }else{
    indexedCatalog=null
    saveLocal('gg.field.'+g,cache)
   }
   stream.added+=count;stream.last=g;stream.failed=0;stream.error=''
  }catch(ex){
   if(special&&special!==zonePool(g))return
   stream.failed++
   stream.error=ex.message==='limit'?'limit':'offline'
   const backoff=stream.error==='limit'?65000:Math.min(120000,perRequest*2**Math.min(stream.failed-1,4))
   stream.resume=Date.now()+backoff
   if(stream.error==='limit')saveLocal('gg.nextSearch',stream.resume)
   else if(navigator.onLine&&!special)cache.turn++
  }finally{
   flight.delete(g)
   if(count&&browsing()){continueBrowsing();primeDiscovery()}
   refreshStatus()
  }
 }
 try{
  if(initial)await start()
  else if(navigator.locks)await navigator.locks.request('gg.search',{ifAvailable:true},lock=>lock?start():null)
  else await start()
 }finally{
  const current=zonePool(streamGroup())
  planFill(current&&!current.started?0:Math.max(500,stream.resume-Date.now()+40))
 }
}
function streamText(){
 const pool=zonePool(streamGroup())
 if(pool?.done)return '当前分区 · '+unique([...shown,...pool.rows]).length+' 个项目'
 if(stream.error==='limit')return 'GitHub 限流 · 自动重试'
 if(stream.error)return '正在使用缓存 · 自动重试'
 if(flight.has(streamGroup()))return '正在补充'+streamGroup()
 if(flight.size)return '正在补充'+flight.keys().next().value
 if(stream.added)return '本次新增 '+stream.added+' 个'
 return '自动补充已开启'
}
function streamBadge(){
 return '<span class="stream-state" title="浏览时自动从 GitHub 补充项目"><i></i><span></span></span>'
}
function refreshStatus(){
 const waiting=!!(stream.waiting||stream.batch)
 const pool=zonePool(streamGroup())
 if(pool&&!shown.length)renderAreaEmpty(pool)
 $$('.stream-state').forEach(el=>{
  el.dataset.state=stream.error?'retry':flight.size?'loading':'ready'
  el.lastElementChild.textContent=streamText()
 })
 const msg=$('#panel .stream-wait')
 if(msg){msg.hidden=!stream.waiting;msg.textContent=stream.error?streamText()+'，恢复后继续。':'正在找下一个新项目…'}
 const foot=$('#foot .stream-caption')
 if(foot&&!panel.open)foot.textContent=pool?.done&&!shown.length?'':pool?.done&&stock(field)===0?'本次分区已逛完，可以换个关键词继续。':waiting||!shown.length||atEnd()?'正在等下一批新项目，准备好后会自动显示。':'继续向下滚动，自动加载更多'
}
window.addEventListener('online',()=>{
 if(stream.error==='offline'){stream.resume=0;stream.error='';stream.failed=0}
 planFill()
})
document.addEventListener('visibilitychange',()=>{
 if(browsing())continueBrowsing()
 planFill()
})
window.addEventListener('storage',ev=>{
 if(!db||!ev.key?.startsWith('gg.field.'))return
 const g=ev.key.slice(9)
 if(!Object.hasOwn(fields,g))return
 const fresh=loadField(g)
 if(fresh.at<=extraByField[g].at)return
 extraByField[g]=fresh
 indexedCatalog=null
 if(browsing())continueBrowsing()
})
;
'use strict'
const presented=new Set(),pastCards=new Set()
let deckPass=0,followingList=false
function resetDeck(){
 deck=[];presented.clear();deckPass=0;followingList=false
 stream.batch=false;stream.waiting=''
}
function chooseCards(){
 const old=new Set(lib.history.map(r=>L(r.id)))
 const featured=new Set(features.map(r=>L(r.id)))
 const groups=field?[field]:cycle(diverse,deckPass*2)
 const bins=groups.map(g=>{
  const rows=allFor(g).filter(r=>!presented.has(L(r.id))&&(!pref.unread||!old.has(L(r.id))))
  // Stable rank from four flags. Compute it just once per candidate.
  const focus=zone?.name===g&&zone.focus
  const buckets=Array.from({length:focus?32:16},()=>[])
  for(const r of cycle(rows,fieldDay+deckPass)){
   const id=L(r.id)
   const score=8*Number(old.has(id)||dealtIDs.has(id))+4*Number(pastCards.has(id))+2*Number(!field&&featured.has(id))+Number(!r.online)
   buckets[score+(focus&&!focus(r)?16:0)].push(r)
  }
  return buckets.flat()
 })
 const out=[],size=field?18:27
 while(out.length<size){
  const before=out.length
  for(const rows of bins){
   const r=rows.shift()
   if(!r||presented.has(L(r.id)))continue
   presented.add(L(r.id));out.push(r)
   if(out.length===size)break
  }
  if(out.length===before)break
 }
 if(out.length){
  deckPass++
  for(const r of out){
   const key=L(r.id)
   pastCards.delete(key);pastCards.add(key)
   if(pastCards.size>540)pastCards.delete(pastCards.values().next().value)
  }
  if(pref.keepHistory)saveLocal('gg.cards',[...pastCards])
 }
 return out
}
function mixedDeck(){
 if(!deck.length)deck=chooseCards()
 return deck
}
function newBatch(){
 if(!inMix())return
 const next=chooseCards()
 if(!next.length&&zonePool(field)?.done){toast('这个分区暂时没有新项目了');return}
 stream.batch=!next.length
 if(next.length){
  deck=next
  redraw(true)
 }else{refreshStatus();toast('正在找新项目，准备好后自动换一批')}
 planFill()
}
function atEnd(){
 return inMix()&&$('#foot').getBoundingClientRect().top<innerHeight+780
}
function appendCards(){
 if(!inMix()||stream.batch)return false
 const rows=chooseCards()
 planFill()
 if(!rows.length){refreshStatus();return false}
 if(!shown.length)cards.replaceChildren()
 deck=deck.concat(rows)
 shown=shown.concat(rows)
 const start=cards.childElementCount
 cards.insertAdjacentHTML('beforeend',rows.map(project).join(''))
 for(let i=start;i<cards.childElementCount;i++){
  const card=cards.children[i]
  observer.observe(card.querySelector('[data-summary]'))
  watchImages(card)
 }
 if(followingList&&panel.open&&!randomMode)browse=shown
 refreshStatus()
 return true
}
const endWatch=new IntersectionObserver(events=>{
 if(events.some(ev=>ev.isIntersecting)&&inMix()&&!panel.open&&atEnd())appendCards()
},{rootMargin:'0px 0px 780px'})
function mixFooter(){
 const holder=$('#foot')
 holder.innerHTML=streamBadge()+'<span class="stream-caption"></span>'
 endWatch.observe(holder)
 refreshStatus()
 planFill()
}
function fieldChange(v){
 if(v&&!Object.hasOwn(fields,v)||field===v)return
 field=v;resetDeck();loadFeed()
}
function loadMix(){
 redraw()
 primeDiscovery()
 planFill()
}
function continueBrowsing(){
 if(!browsing())return
 if(stream.waiting){
  if(stream.waiting==='draw'&&remainingPool().length)randomPick()
  else if(stream.waiting==='step'&&panel.open)step(1)
 }else if(inMix()&&!panel.open){
  if(stream.batch)newBatch()
  else if(atEnd())appendCards()
 }
}
;
'use strict'
// The local English model passes through strings containing Chinese. Send it
// only English prose and keep the original text available to the reader.
const hasHan=s=>/[\u3400-\u9fff]/.test(s)
const mixedRuns=/[^\u3400-\u9fff，。！？；：、（）【】「」《》\r\n]+/gu
function proseIn(run,literals=[]){
 let clean=run.replace(/https?:\/\/[^\s]+|`[^`]*`|:[a-z0-9_+-]+:|\b\w+(?:[./_]\w+)+\b/gi,' ')
 for(const code of literals)if(code)clean=clean.replaceAll(code,' ')
 const words=clean.match(/[A-Za-z]{2,}/g)||[]
 if(words.length===0)return false
 if(words.length===1)return /^(?:installation|install|usage|overview|features|download|support|license|examples|documentation|contributing|note|warning|run|use|see|read|build|preview|requirements|setup|important|update|quickstart)$/i.test(words[0])
 if(/^(?:npm|pnpm|yarn|git|pip|cargo|docker)\s/i.test(clean.trim())&&words.length<=3)return false
 return words.some(w=>/[a-z]/.test(w))&&!/^(?:Maple Mono|Nerd Fonts?|Visual Studio Code|IntelliJ IDEA|Android Studio|Mac OS|GitHub Actions|GitHub Pages|Source Code Pro)$/i.test(clean.trim())
}
function hasEnglishProse(text,literals=[]){
 if(!text||!/[a-z]{2}/i.test(text))return false
 if(!hasHan(text))return true
 for(const m of text.matchAll(mixedRuns))if(proseIn(m[0],literals))return true
 return false
}
function splitLongRun(text){
 const chunks=[]
 let rest=text
 while(rest.length>960){
  const prefix=rest.slice(0,960)
  const end=Math.max(prefix.lastIndexOf('. '),prefix.lastIndexOf('! '),prefix.lastIndexOf('? '))
  const split=end>360?end+1:prefix.lastIndexOf(' ')
  const cut=split>0?split:960
  chunks.push(rest.slice(0,cut))
  rest=rest.slice(cut)
 }
 if(rest)chunks.push(rest)
 return chunks
}
async function translateProse(job){
 const {text,literals}=job
 const mixed=hasHan(text)
 const runs=mixed?text.matchAll(mixedRuns):[Object.assign([text],{index:0})]
 let offset=0,out=''
 for(const run of runs){
  const raw=run[0]
  if(mixed&&!proseIn(raw,literals))continue
  const body=mixed?raw.trim().replace(/^[|•·\s]+|[|•·\s]+$/g,''):raw.trim()
  if(!body)continue
  const start=run.index+raw.indexOf(body)
  const converted=[]
  for(const chunk of splitLongRun(body)){
   if(![...job.targets].some(el=>!el||el.isConnected))return text
   const source=chunk.trim()
   if(!source)continue
   const keep=literals.filter(t=>source.includes(t))
   let zh=curatedTranslation(source)
   if(!zh){
    const alert=source.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i)
    const sentence=alert?source.slice(alert[0].length):source
    const tag=alert?({NOTE:'说明',TIP:'提示',IMPORTANT:'重要',WARNING:'警告',CAUTION:'注意'})[alert[1].toUpperCase()]+'。':''
    const data=sentence?await api('translate',{text:sentence,literals:keep},18000):{text:''}
    zh=tag+data.text.replaceAll('▁',' ').replace(/\s+([。，：！？、])/g,'$1').trim()
   }
   if(!zh||zh===source&&proseIn(source,keep)&&!curatedTranslation(source))return text
   converted.push(zh)
  }
  const end=start+body.length
  const result=converted.join(' ')
  const short=result.replace(/[。！？.!?]+$/,'')
  // Bilingual headings frequently contain the author's exact translation.
  const duplicate=mixed&&short.length>=2&&hasHan(short)&&(
   text.slice(end).replace(/^[\s|·•:：—-]+/,'').startsWith(short)||
   text.slice(0,start).replace(/[\s|·•:：—-]+$/,'').endsWith(short))
  out+=text.slice(offset,start)+(duplicate?'':result)
  offset=end
 }
 const result=(out+text.slice(offset)).trim()
 return (mixed?result.replace(/^[\s|·•:：—]+|[\s|·•:：—]+$/g,''):result)||text
}
// Only a matching repository and source string can reuse an offline introduction.
const suppliedIntros=new Map()
function indexIntroductions(fields){
 suppliedIntros.clear()
 for(const group of Object.values(fields||{}))for(const r of group.rows||[]){
  if(r.id&&r.raw&&r.introZh)suppliedIntros.set(L(r.id),{raw:r.raw,zh:r.introZh})
 }
}
function suppliedIntro(repo,raw){
 const intro=repo.id&&suppliedIntros.get(L(repo.id))
 return intro?.raw===raw?intro.zh:''
}
const descriptionText=r=>r.raw||r.desc||''
function localizedDescription(r){
 const raw=descriptionText(r)
 if(!raw)return ''
 // Preserve hand-written introductions while repairing untranslated snapshots.
 if(r.desc&&r.desc!==raw&&hasHan(r.desc)&&(r.tip||!hasEnglishProse(r.desc)))return r.desc
 const reviewed=curatedTranslation(raw)||suppliedIntro(r,raw)
 if(reviewed)return reviewed
 if(r.translation&&r.translation!==raw&&hasHan(r.translation))return r.translation
 return cachedSummary(r)||''
}
function needTranslation(r){
 return !localizedDescription(r)&&hasEnglishProse(descriptionText(r))
}
function translateDescription(r,node,priority){
 const raw=descriptionText(r)
 return translate(raw,node,priority,readmeLiterals(raw,[],r))
}
;
'use strict'
// Keep foreground work ahead of speculative requests on the local HTTP connection pool.
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const previewJobs=new Map(),quickReads=new Map()
function localCache(name,table,limit){
 const ready=new Promise(resolve=>{
   try{
    const req=indexedDB.open(name,1)
    req.onupgradeneeded=()=>req.result.createObjectStore(table).createIndex('stored','stored')
    req.onsuccess=()=>resolve(req.result)
    req.onerror=req.onblocked=()=>resolve(null)
   }catch{resolve(null)}
 })
 async function get(id){
  const db=await ready
  if(!db)return
  return new Promise(resolve=>{
   try{
    const req=db.transaction(table).objectStore(table).get(id)
    req.onsuccess=()=>resolve(req.result)
    req.onerror=()=>resolve()
   }catch{resolve()}
  })
 }
 async function put(id,value){
  const storage=await ready
  if(!storage)return
  try{
   const store=storage.transaction(table,'readwrite').objectStore(table)
   if(!pref.keepHistory)return
   store.put(value,id)
   const size=store.count()
   size.onsuccess=()=>{
    let remove=size.result-limit
    if(remove<=0)return
    const oldest=store.index('stored').openCursor()
    oldest.onsuccess=()=>{
     const row=oldest.result
     if(!row||!remove)return
     row.delete();remove--;row.continue()
    }
   }
  }catch{}
 }
 async function clear(){
  const storage=await ready
  try{storage?.transaction(table,'readwrite').objectStore(table).clear()}catch{}
 }
 return {get,put,clear}
}
const previews=localCache('gg.reader.cache','previews',400)
const translations=localCache('gg.translations.v1','sentences',3000)
function forgetReadingCache(){
 preparedRead=null;recentReaders.clear();quickReads.clear();transCache.clear();previews.clear();translations.clear()
}
function keepRead(id,info){
 const value={info,stored:Date.now()}
 quickReads.set(id,value)
 if(quickReads.size>120)quickReads.delete(quickReads.keys().next().value)
 if(pref.keepHistory)previews.put(id,value)
}
async function requestRead(id,valid,background){
 if(!valid())return
 const active=previewJobs.get(id)
 if(active){if(!background)active.background=false;return active.promise}
 // A slow hover or skipped project must not hold up the item on screen.
 if(previewJobs.size>=2){
  if(background)return
  const [oldId,old]=[...previewJobs].find(([,job])=>job.background)||previewJobs.entries().next().value
  previewJobs.delete(oldId)
  old.controller.abort()
 }
 const job={controller:new AbortController(),background}
 job.promise=api('preview?id='+encodeURIComponent(id),null,15500,job.controller.signal).then(info=>{
  if(info?.blocks?.length)keepRead(id,info)
  return info
 }).finally(()=>{if(previewJobs.get(id)===job)previewJobs.delete(id)})
 previewJobs.set(id,job)
 return job.promise
}
let lastOpen=-Infinity
async function readProject(r,valid,background=false,retry=false){
 const id=r.id,now=performance.now()
 const rapid=!background&&!retry&&now-lastOpen<160
 if(!background)lastOpen=now
 if(!retry){
  const cached=quickReads.get(id)||(pref.keepHistory?await Promise.race([previews.get(id),pause(75)]):null)
  if(cached?.info?.blocks?.length){
   quickReads.set(id,cached)
   if(quickReads.size>120)quickReads.delete(quickReads.keys().next().value)
   if(Date.now()-cached.stored>86400000&&valid())requestRead(id,valid,true).catch(()=>{})
   return cached.info
  }
 }
 if(!valid())return
 if(rapid&&(r.online||r.backup)&&!previewJobs.has(id))await pause(32)
 return requestRead(id,valid,background)
}
let warmTimer,hoverTimer
function warmNext(gen){
 clearTimeout(warmTimer)
 warmTimer=setTimeout(()=>{
  const valid=()=>gen===previewGen&&panel.open&&!document.hidden
  if(!valid())return
  const target=browse[pos+1]||(randomMode?nextDraw(walkScope()):null)
  if(!target)return
  const anchor=$('.panelbody')
  // The introduction can be ready while a slow README is still in flight.
  if(!pref.english&&needTranslation(target))translateDescription(target,anchor,0)
  readProject(target,valid,true).then(info=>{
   if(!info?.blocks?.length||!valid()||recentReaders.get(target.id)?.blocks===info.blocks)return
   const rows=linesFrom(info.blocks)
   preparedRead={blocks:info.blocks,rows}
   if(readingMode==='en')return
   const next=rows.find(row=>row.english&&row.tag!=='h'&&!curatedTranslation(row.text)&&!suppliedIntro(target,row.text))
   if(next&&valid())translate(next.text,anchor,0,readmeLiterals(next.text,next.literals,target))
  }).catch(()=>{})
 },190)
}
document.addEventListener('pointerover',event=>{
 const card=event.target.closest('.card')
 if(!card||card.contains(event.relatedTarget))return
 clearTimeout(hoverTimer)
 hoverTimer=setTimeout(()=>{
  const valid=()=>card.isConnected&&card.matches(':hover')&&!panel.open&&!document.hidden
  const r=shown.find(r=>r.id===card.dataset.v)
  if(valid()&&r&&!previewJobs.size)readProject(r,valid,true).catch(()=>{})
 },230)
})
// Use an idle moment to get the first online random project ready. Choosing it
// does not advance the trail. Later draws are prefetched from the detail panel.
let primed=false,primeTimer
function primeDiscovery(){
 if(primed||!inMix()||panel.open||document.hidden)return
 clearTimeout(primeTimer)
 primeTimer=setTimeout(()=>{
  if(primed||panel.open||!inMix()||document.hidden||previewJobs.size)return
  const scope=walkScope()
  if(!(scope?[scope]:diverse).some(g=>(zonePool(g)||extraByField[g]).rows.length))return
  const r=nextDraw(scope)
  if(!r)return
  primed=true
  readProject(r,()=>!document.hidden&&inMix()&&walkScope()===scope&&!panel.open,true).catch(()=>{})
 },450)
}
// One translation is enough to saturate the local model. Discard work for detached panels.
const pendingText=[]
let translating=false
// The same English sentence may contain different project names or inline code.
const translationKey=(text,literals)=>JSON.stringify(hasHan(text)?[text,literals,'mixed-v2']:[text,literals])
function cachedSummary(r){
 const raw=descriptionText(r)
 if(raw&&transCache.size)return transCache.get(translationKey(raw,readmeLiterals(raw,[],r)))
}
function finishText(job,out){
 if(out&&out!==job.text){
  transCache.set(job.key,out)
  if(transCache.size>1800)transCache.delete(transCache.keys().next().value)
 }
 transPending.delete(job.key)
 job.resolve(out||job.text)
}
async function scheduleText(job){
 if(job.keep){
  const hit=await Promise.race([translations.get(job.key),pause(50)])
  if(typeof hit?.text==='string'&&hit.text)return finishText(job,hit.text)
 }
 pendingText.push(job)
 processText()
}
function translate(text,element=null,priority=3,literals=[]){
 const reviewedText=curatedTranslation(text)
 if(reviewedText)return Promise.resolve(reviewedText)
 const key=translationKey(text,literals)
 if(transCache.has(key))return Promise.resolve(transCache.get(key))
 const pending=transPending.get(key)
 if(pending){
  pending.priority=Math.max(priority,pending.priority)
  pending.targets.add(element)
  processText()
  return pending.result
 }
 let resolve
 const result=new Promise(done=>resolve=done)
 const job={key,text,result,resolve,priority,targets:new Set([element]),literals,keep:!!element&&pref.keepHistory}
 transPending.set(key,job)
 scheduleText(job)
 return result
}
async function processText(){
 if(translating)return
 translating=true
 while(pendingText.length){
  // Don't run the cards behind the dialog ahead of the next project.
  // A queued card can still be promoted if the user opens that exact item.
  const foreground=job=>[...job.targets].some(el=>!el||el.isConnected&&panel.contains(el))
  let index=-1
  for(let i=pendingText.length-1;i>=0;i--){
   const job=pendingText[i]
   if(panel.open&&job.priority===1&&!foreground(job)&&[...job.targets].some(el=>el?.isConnected))continue
   if(index<0||job.priority>=pendingText[index].priority)index=i
  }
  if(index<0)break
  const [job]=pendingText.splice(index,1),{text}=job
  let out=text
  if([...job.targets].some(el=>!el||el.isConnected)){
   try{
    out=await translateProse(job)
    if(job.keep&&pref.keepHistory&&out&&out!==text)translations.put(job.key,{text:out,stored:Date.now()})
   }catch{}
  }
  finishText(job,out)
 }
 translating=false
}
// Native lazy loading can schedule dozens of remote avatars at once. The initials stay visible
// until a decoded image is available, and offscreen cards leave the work queue.
const visibleAvatars=new Set()
let fetchingAvatar=false
const imageWatch=new IntersectionObserver(events=>{
 for(const {target,isIntersecting} of events){
  if(isIntersecting)visibleAvatars.add(target)
  else visibleAvatars.delete(target)
 }
 processAvatars()
},{rootMargin:'80px'})
async function processAvatars(){
 if(fetchingAvatar)return
 fetchingAvatar=true
 while(visibleAvatars.size){
  const img=[...visibleAvatars].find(el=>el.closest('dialog[open]'))||visibleAvatars.values().next().value
  visibleAvatars.delete(img);imageWatch.unobserve(img)
  if(!img.isConnected||!img.dataset.src)continue
  try{img.src=img.dataset.src;await img.decode();img.classList.remove('pending')}catch{}
 }
 fetchingAvatar=false
}
function watchImages(root){
 for(const img of root.querySelectorAll('img[data-src]'))imageWatch.observe(img)
}
;
'use strict'
const tech={
 'open source':'开源的，源代码按许可公开，允许查看、修改或再分发。','open-source':'开源的','source code':'源代码','free':'免费的；自由的。在 free software 中常强调使用和修改的自由。','graphic':'图形；图像的','graphics':'图形；计算机图形学','render':'渲染，把模型或数据绘制成可见画面。','rendering':'渲染；绘制','design':'设计；设计方案','design system':'设计系统，一套共用的视觉规范与组件。','digital products':'数字产品','at scale':'大规模地；在规模化场景下','build':'构建、制作；编译生成的版本','repository':'仓库，用来存放项目文件与版本历史。','repo':'repository 的简写，代码仓库。','fork':'从项目派生一份独立的仓库；派生版本','issue':'项目中记录的问题、需求或讨论条目','pull request':'合并请求，请维护者审阅并合入代码修改。','branch':'代码分支','commit':'提交；一次保存到版本历史的改动','release':'发布；发行版本','license':'授权许可；许可证','contribute':'参与贡献；提交改动','contribution':'贡献；提交的改动','maintainer':'项目维护者','readme':'项目说明文件','documentation':'文档；使用说明','based on':'以……为基础；基于','built on':'建立在……之上','powered by':'由……提供支持；采用……驱动','out of the box':'开箱即用，无需另外配置。','getting started':'入门指南；开始使用','set up':'设置；搭建','feel at home':'感到自在；用起来很熟悉','real-time':'实时的','real time':'实时','cross-platform':'跨平台的','self-hosting':'自行部署与维护服务','self-hosted':'可自行部署的；自托管的','platform':'平台；运行环境','feature':'功能；特性','framework':'框架','library':'程序库；资源库','package':'软件包；打包','interface':'界面；接口','user interface':'用户界面','workflow':'工作流程','prototype':'原型；制作原型','canvas':'画布','infinite':'无限的；无边界的','layer':'图层；层级','vector':'矢量；向量','vector graphics':'矢量图形','raster':'栅格；位图','node':'节点','node-based':'基于节点的','compositing':'图像合成','wireframe':'线框图，用简化的形状表示界面结构。','whiteboard':'白板','hand-drawn':'手绘的','layout':'布局；版式','collaborative':'协作的；可多人共同编辑的','collaboration':'协作；合作','typography':'字体排印；文字排版','editor':'编辑器；编辑','application':'应用程序；应用','pixel':'像素','embedded':'嵌入式的；嵌入的','embed':'嵌入','embed the editor':'嵌入编辑器','diagram':'示意图；图表','lightweight':'轻量的，资源占用较少。','plugin':'插件','component':'组件','assets':'项目资源文件，如图片、字体和音频。','map':'地图；将一组值映射到另一组值','deploy':'部署；发布到运行环境','support':'支持；兼容','file':'文件','tool':'工具','plugin':'插件','software':'软件','user-friendly':'易用的；对用户友好的','audio':'音频；声音的','track':'音轨；曲目；跟踪','music notation':'乐谱记写；记谱法','notation':'标记法；记谱法','frame':'帧；框架','virtual':'虚拟的','engine':'引擎，执行核心功能的程序。','sketch':'草图；画出草图','command line':'命令行','command-line':'命令行的','code':'代码；编写代码','nondestructive':'非破坏性的；编辑时保留原始数据。'
}
const reviewed=new Map([
 ['Penpot is the open-source design platform for teams that build digital products at scale.','Penpot 是一个开源设计平台，面向大规模开发数字产品的团队。'],
 ['Your procedural toolbox for 2D content creation','用程序化方法创作二维内容的工具箱'],
 ['Graphite is a free, open source vector and raster graphics engine, available now in alpha.','Graphite 是一款免费的开源图形引擎，同时支持矢量图和位图，目前处于早期测试阶段。'],
 ['Get creative with a fully nondestructive editing workflow that combines layer-based compositing with node-based generative design.','它把图层合成与基于节点的生成式设计结合起来，让你在保留原始素材的同时自由创作。'],
 ['Music notation and composition software','记谱与作曲软件'],
 ['Features','主要功能'],['Installation','安装'],['Contributing','参与贡献'],['Documentation','文档'],['Getting Started','快速入门'],['License','许可协议'],['Overview','概览'],
 ['Krita is a free and open source digital painting application.','Krita 是一款免费的开源数字绘画应用。'],
 ['It is for artists who want to create professional work from start to end.','它面向希望独立完成从起稿到成品全过程的专业创作者。'],
 ['An open source virtual whiteboard with a hand-drawn style, collaborative and end-to-end encrypted.','一块带手绘风格的开源电子白板，支持多人协作和端到端加密。'],
 ['Stellarium is a free open source planetarium for your computer.','Stellarium 是一款免费的开源电脑天文馆软件。'],
 ['It shows a realistic sky in 3D, just like what you see with the naked eye, binoculars or a telescope.','它用三维画面还原真实的天空，就像用肉眼、双筒望远镜或天文望远镜看到的一样。'],
 ['MuseScore Studio is an open source and free music notation software.','MuseScore Studio 是一款免费开源的制谱软件。'],
 ['Audacity is an easy-to-use, multi-track audio editor and recorder for Windows, macOS, GNU/Linux and other operating systems.','Audacity 是一款易用的多轨音频编辑与录音软件，支持 Windows、macOS、GNU/Linux 等系统。']
])
const wordStorage='gg.words.v2'
let words=[],readingMode='both',speechRate=1,playing=null,utterance=null,studyBlocks=[],looked=null,lookToken=0,zhWatch,focusScroll=0
let wordFilter='',wordTab='all',practice=[],quizIndex=0,quizCorrect=0
const englishPattern=/[A-Za-z]+(?:[-’'][A-Za-z]+)*/g
const normalized=t=>t.trim().toLowerCase().replaceAll('’',"'").replace(/\s+/g,' ')
const dictCache=new Map()
const segments=new Intl.Segmenter('en',{granularity:'sentence'})
let wordIndex=new Map()
const wordSpans=new Map()
// Keep the most recent reading surfaces, never a detached whole dialog.
// setBook invalidates their highlighted words, even for edits in another window.
const recentReaders=new Map()
let preparedRead=null
function setBook(items){
 words=items
 wordIndex=new Map(items.map(w=>[w.key,w]))
 wordSpans.clear()
 recentReaders.clear()
}
function storedWords(){try{const data=JSON.parse(localStorage.getItem(wordStorage)||'[]');return Array.isArray(data)?data:[]}catch{return []}}
function updateBook(items){
 try{localStorage.setItem(wordStorage,JSON.stringify(items));setBook(items);return true}
 catch{toast('本机存储空间不足，请先导出生词。');return false}
}
function initStudy(){
 setBook(storedWords())
 readingMode=localStorage.getItem('gg.reader')||'both'
 speechRate=Number(localStorage.getItem('gg.rate'))||1
 window.speechSynthesis?.getVoices()
 document.addEventListener('pointerdown',ev=>{
  if($('#lookup')&&!ev.target.closest('#lookup,.en-text'))closeLookup()
 })
 document.addEventListener('pointerup',ev=>{
  if(ev.target.closest('.en-text'))setTimeout(selectionLookup,20)
 })
 document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'&&$('#lookup')&&!panel.open)closeLookup()
 })
 window.addEventListener('storage',ev=>{if(ev.key===wordStorage||ev.key===null){setBook(storedWords());if(page==='words'&&!panel.open)renderWords(false)}})
 window.addEventListener('resize',closeLookup)
 $('#word-import').addEventListener('change',ev=>{importWords(ev.target.files[0]);ev.target.value=''})
 document.addEventListener('input',ev=>{if(ev.target.id==='word-filter'){wordFilter=ev.target.value;renderWords(true)}})
 modal.addEventListener('close',stopAudio)
}
const definitions=new Map()
async function loadEntries(keys){
 const missing=keys.filter(k=>!definitions.has(k))
 if(!missing.length)return
 try{
  const entries=await api('lookup',{keys:missing},3000)
  for(const [word,entry] of Object.entries(entries))definitions.set(word,entry)
  while(definitions.size>3000)definitions.delete(definitions.keys().next().value)
 }catch{} // Legacy builds and damaged indexes can still use the compressed shards.
}
async function dictionary(k){
 if(!/^[a-z]/.test(k))return null
 if(definitions.has(k))return definitions.get(k)
 const initial=k[0]
 if(!dictCache.has(initial)){
  if(dictCache.size>=4)dictCache.delete(dictCache.keys().next().value)
  const load=fetch('/lex-'+initial+'.gz').then(res=>{
   if(!res.ok)throw Error()
   return new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json()
  })
  dictCache.set(initial,load)
 }
 try{
  const dict=await dictCache.get(initial)
  return Object.hasOwn(dict,k)?dict[k]:null
 }catch{dictCache.delete(initial);return null}
}
async function lookupTerm(value){
 const k=normalized(value).replace(/'s$/,'')
 const stems=[...new Set([k.replace(/ies$/,'y'),k.replace(/s$/,''),k.replace(/(?:ed|ing)$/,''),k.replace(/(?:ed|ing)$/,'e')])].filter(s=>s!==k&&s.length>=3)
 if(/^[a-z]/.test(k)&&k.length<=120)await loadEntries([k,...stems])
 let row=await dictionary(k),base=row?.[2]||''
 if(!row){
  for(const stem of stems){
   if(await dictionary(stem)){base=stem;row=['','',stem,'变形'];break}
  }
 }
 const lemma=base?await dictionary(base):null
 const domain=Object.hasOwn(tech,k)?tech[k]:Object.hasOwn(tech,base)?tech[base]:''
 const nameHint=detail&&[detail.id.split('/')[1],detail.title].filter(Boolean).some(v=>normalized(v)===k)
 let meaning=domain||lemma?.[1]||row?.[1]||(nameHint?'项目名称 · '+detail.desc:'')
 const ipa=row?.[0]||lemma?.[0]||''
 if(!meaning&&k.includes(' ')){
  const valueZh=await translate(value)
  if(valueZh!==value)meaning=valueZh
 }
 return {term:value,key:k,meaning:meaning||'暂无词条，可能是名称或缩写。',ipa,base,form:row?.[3]||'',special:!!domain,extra:domain?(lemma?.[1]||row?.[1]||''):''}
}
function sentenceParts(t){
 const alert=t.match(/^\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i)?.[0]||''
 const parts=Array.from(segments.segment(t.slice(alert.length)),p=>p.segment.trim()).filter(Boolean)
 if(alert)parts[0]=(alert+(parts[0]||'')).trim()
 return parts
}
function linesFrom(blocks){
 const out=[]
 for(const [tag,txt,inline=[]] of blocks){
  const t=txt.replace(/\s+([,.:;!?])/g,'$1').replace(/\s+/g,' ').trim()
  if(!t||/[•·|]/.test(t)&&(t.split(/[•·|]/).length>=4)||/^(https?:\/\/\S+|---|\.{3})$/i.test(t))continue
  const literals=inline.filter(s=>s.length<=200).slice(0,48)
  const hasEnglish=hasEnglishProse(t,literals)
  if(!hasEnglish||tag==='h')out.push({text:t,tag,english:hasEnglish,literals})
  else for(const s of sentenceParts(t)){
   if(s.length<2)continue
   out.push({tag,text:s,english:hasEnglishProse(s,literals),literals:literals.filter(v=>s.includes(v))})
  }
 }
 return out
}
function tokens(s){
 let last=0,html=''
 for(const m of s.matchAll(englishPattern)){
  const token=m[0]
  let span=wordSpans.get(token)
  if(!span){
   const mark=wordIndex.has(normalized(token))
   const safe=e(token)
   span='<span class="lookup-term'+(mark?' memorized':'')+'" data-a="lookup" data-v="'+safe+'">'+safe+'</span>'
   if(wordSpans.size>=6000)wordSpans.clear()
   wordSpans.set(token,span)
  }
  html+=e(s.slice(last,m.index))+span
  last=m.index+m[0].length
 }
 return html+e(s.slice(last))
}
function controls(){
 $('#reader-controls').innerHTML='<div class="row read-settings"><div class="options reader-modes">'+[['both','双语'],['en','原文'],['zh','中文']].map(([k,t])=>'<button '+act('read-mode',k)+' class="'+(readingMode===k?'on':'')+'" aria-pressed="'+(readingMode===k)+'">'+t+'</button>').join('')+'</div>'+
 '<button class="pace" '+act('rate')+' title="切换朗读语速">'+ico('Headphones',15)+speechRate+'×</button></div>'+
 '<div class="read-tip">'+(readingMode==='zh'?'切换到双语或原文，点词查看释义。':'点词查义，划选短语，点击喇叭听原句。')+'</div>'
}
function showReadme(blocks,missing=false){
 const raw=detail.raw||'',id=detail.id
 const saved=!missing&&blocks?.length&&recentReaders.get(id)
 const reuse=!!saved&&saved.blocks===blocks&&saved.raw===raw&&saved.title===detail.title
 let rows
 if(reuse)rows=saved.rows
 else if(preparedRead&&preparedRead.blocks===blocks){rows=preparedRead.rows;preparedRead=null}
 else rows=linesFrom(blocks||[])
 if(!reuse&&(!rows.length||!rows.some(x=>x.english&&x.text.length>=18)&&raw.length>18&&hasEnglishProse(raw))){
  if(raw)rows=[{tag:'h',text:'项目简介',english:false},...linesFrom([['p',raw]]),...rows]
 }
 let holder=$('#preview')
 if(reuse){
  holder.replaceWith(saved.holder)
  holder=saved.holder
  holder.querySelector('.from-book')?.classList.remove('from-book')
 }
 if(!rows.length){
  holder.innerHTML='<div class="blank">暂无可预览的说明。'+external(url(detail)+'#readme','前往仓库查看 '+ico('ArrowUpRight',14))+'</div>';return
 }
 studyBlocks=rows
 $('#readme-focus').hidden=false
 holder.dataset.fallback=String(missing||!blocks?.length)
 $('.panelbody').onscroll=evt=>{
  const card=$('#lookup')
  if(card&&Math.abs(evt.currentTarget.scrollTop-Number(card.dataset.top))>12)closeLookup()
 }
 drawText(reuse)
 if(!missing&&blocks?.length){
  recentReaders.delete(id)
  recentReaders.set(id,{rows,holder,blocks,raw,title:detail.title})
  if(recentReaders.size>8)recentReaders.delete(recentReaders.keys().next().value)
 }
}
async function translateRow(i,el){
 if(!el?.isConnected||!studyBlocks[i])return
 const row=studyBlocks[i],t=row.text,gen=previewGen
 let zh=row.zh||curatedTranslation(t)||suppliedIntro(detail,t)
 if(!zh&&t.length<24&&(/^([\w.-]+)$/.test(t)&&t.toLowerCase()===detail.id.split('/')[1].toLowerCase()))zh=t
 const literals=readmeLiterals(t,row.literals,detail)
 const requested=!zh
 if(requested)zh=await translate(t,el,2,literals)
 if(gen!==previewGen||!el.isConnected||studyBlocks[i]!==row)return
 el.classList.remove('waiting')
 if(requested&&zh===t&&proseIn(t,literals)){
  el.hidden=false
  el.innerHTML='<span class="translation-fallback">'+e(t)+'</span><button class="text-btn" '+act('retry-line',i)+'>重试翻译</button>'
  return
 }
 row.zh=zh
 el.textContent=zh
 el.hidden=zh===t&&readingMode==='both'
}
function drawText(reuse=false){
 const holder=$('#preview'),hasEn=studyBlocks.some(r=>r.english)
 zhWatch?.disconnect()
 $('#reader-controls').hidden=!hasEn
 if(hasEn)controls()
 holder.className='mode-'+readingMode
 const pending=readyBlocks?'<button class="text-btn" '+act('preview-ready')+'>README 已就绪，点击阅读</button>':'正在读取 README，可以先读简介。'
 if(!reuse)holder.innerHTML=(holder.dataset.fallback==='loading'?'<div class="read-tip">'+pending+'</div>':holder.dataset.fallback==='true'?'<div class="read-tip">暂时读不到 README，以下是仓库简介。<button class="text-btn" '+act('preview-retry')+'>重新读取</button></div>':'')+
 studyBlocks.map((r,i)=>{
  const heading=r.tag==='h'
  const read='<div data-line="'+i+'" class="pair'+(heading?' heading':'')+(!r.english?' native':'')+'">'
  if(!r.english)return read+'<div>'+e(r.text)+'</div></div>'
  // Write known translations into the first layout, including return trips.
  const hit=curatedTranslation(r.text)||suppliedIntro(detail,r.text)||
   (transCache.size&&transCache.get(translationKey(r.text,readmeLiterals(r.text,r.literals,detail))))
  if(hit)r.zh=hit
  const chinese=hit?'<div class="zh-line" lang="zh-CN"'+(hit===r.text&&readingMode==='both'?' hidden':'')+'>'+e(hit)+'</div>':
   '<div class="zh-line waiting" lang="zh-CN">翻译中…</div>'
  return read+'<div class="original-row"><div class="en-text" lang="en" tabindex="0">'+tokens(r.text)+'</div>'+icon('listen','Volume2','朗读原句',i,16,'listen')+'</div>'+
  chinese+'</div>'
 }).join('')
 if(readingMode!=='en'){
  zhWatch=new IntersectionObserver((entries,observer)=>entries.forEach(entry=>{
   if(observer!==zhWatch||!entry.isIntersecting||!entry.target.isConnected)return
   const el=entry.target
   observer.unobserve(el)
   translateRow(+el.dataset.line,el.querySelector('.zh-line'))
  }),{root:$('.panelbody'),rootMargin:'130px'})
  for(const el of holder.querySelectorAll('.pair:not(.native)')){
   const row=studyBlocks[+el.dataset.line]
   if(!row.zh)zhWatch.observe(el)
   else if(reuse)el.querySelector('.zh-line').hidden=row.zh===row.text&&readingMode==='both'
  }
 }
}
function closeLookup(){
 if(!document.getElementById('lookup'))return
 lookToken++
 $('#lookup').remove()
 $$('.looking').forEach(el=>el.classList.remove('looking'))
 looked=null
}
function cleanupReader(){
 closeLookup()
 if(playing||utterance)stopAudio()
 zhWatch?.disconnect();zhWatch=null
 // A cached preview must not retain the old dialog, notes or action buttons.
 $('#preview')?.remove()
 studyBlocks=[]
 panel.classList.remove('reading')
}
function focusLabel(open){
 return ico(open?'ArrowLeft':'BookOpenText',16)+(open?'返回详情':'专注阅读')+keycap('E')
}
function focusReading(){
 closeLookup()
 const body=$('.panelbody')
 const open=!panel.classList.contains('reading')
 if(open)focusScroll=body.scrollTop
 panel.classList.toggle('reading',open)
 $('#readme-focus').innerHTML=focusLabel(open)
 $('.readme-bar strong').innerHTML=ico('BookOpen',18)+(open?e(detail.id):'README')
 body.scrollTop=open?0:focusScroll
}
function stopAudio(){
 if(playing?.isConnected){playing.classList.remove('speaking');playing.innerHTML=ico('Volume2',16)}
 playing=null;utterance=null
 window.speechSynthesis?.cancel()
}
function speak(t,button){
 const same=button===playing
 stopAudio()
 if(same)return
 const synth=window.speechSynthesis
 const voices=synth?.getVoices().filter(v=>v.localService&&/^en[-_]/.test(v.lang))
 if(!voices?.length){toast('未检测到本机英语语音，请检查 Windows 英语语音包。');return}
 const line=new SpeechSynthesisUtterance(t)
 line.voice=voices.find(v=>/zira/i.test(v.name))||voices[0]
 line.lang=line.voice.lang;line.rate=speechRate
 playing=button;utterance=line
 button.classList.add('speaking');button.innerHTML=ico('SquarePause',17)
 line.onend=()=>{if(line===utterance)stopAudio()}
 line.onerror=ev=>{if(line===utterance){stopAudio();if(ev.error!=='canceled')toast('朗读失败，请检查本机英语语音。')}}
 synth.speak(line)
}
function selectionLookup(){
 const range=window.getSelection()
 if(!panel.open||!range||range.isCollapsed||!range.rangeCount)return
 const parent=n=>(n?.nodeType===1?n:n?.parentElement)?.closest('.en-text')
 const a=parent(range.anchorNode),b=parent(range.focusNode)
 const t=range.toString().trim().replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g,'')
 if(!a||a!==b||t.length>100||!/[a-z]/i.test(t)||t.split(' ').length>10)return
 const rect=range.getRangeAt(0).getBoundingClientRect()
 openLookup(t,a,rect)
}
function positionLookup(card,rect){
 const w=card.offsetWidth,h=card.offsetHeight,scope=panel.getBoundingClientRect()
 const x=Math.max(scope.left+10,Math.min(innerWidth-w-12,rect.left+rect.width/2-w/2))
 const top=rect.bottom+h<innerHeight-25?rect.bottom+10:Math.min(innerHeight-h-10,Math.max(12,rect.top-h-10))
 card.style.left=x+'px';card.style.top=top+'px'
}
function saveTermButton(){
 const found=wordIndex.has(looked.key)
 return '<button class="small-btn take'+(found?' on':'')+'" '+act('save-word')+'>'+ico(found?'Check':'BookA',15)+(found?'已加入生词本':'加入生词本')+'</button>'
}
async function openLookup(term,el,rect=el.getBoundingClientRect()){
 closeLookup()
 const i=Number(el.closest('.pair').dataset.line),source=studyBlocks[i]
 const rev=++lookToken
 el.classList.add('looking')
 const card=document.createElement('aside')
 card.id='lookup';card.dataset.top=String($('.panelbody').scrollTop);card.setAttribute('aria-label','查词')
 card.innerHTML='<div class="row"><b>'+e(term)+'</b></div><span>正在查词…</span>'
 panel.append(card);positionLookup(card,rect)
 const data=await lookupTerm(term)
 if(rev!==lookToken||!card.isConnected)return
 looked={...data,source:detail.id,sentence:source.text,zh:source.zh||curatedTranslation(source.text)||'',time:Date.now(),known:false,index:i}
 card.innerHTML='<div class="row meaning-title"><b>'+e(term)+'</b>'+icon('say-word','Volume2','听发音','',16)+icon('dismiss-lookup','X','关闭词义','',16)+'</div>'+
 (data.ipa?'<span class="phonetics">/'+e(data.ipa)+'/</span>':'')+
 (data.base?'<span class="lemma">'+e(data.form)+' · 原形 '+e(data.base)+'</span>':'')+
 (data.special?'<div class="gloss-label">项目中的常用含义</div>':'')+
 '<div class="sense">'+e(data.meaning)+'</div>'+
 (data.extra&&data.extra!==data.meaning?'<div class="other-sense">'+e(data.extra.split('\n')[0])+'</div>':'')+
 linkedPhrase(source.text,term)+'<div class="row lookup-footer">'+saveTermButton()+'<button class="text-btn" '+act('word-page')+'>生词本 '+ico('ChevronRight',14)+'</button></div>'
 positionLookup(card,rect)
}
function toggleWord(){
 if(!looked)return
 const w=looked,found=wordIndex.get(w.key)
 if(!updateBook(found?words.filter(x=>x.key!==w.key):[w,...words]))return
 $('#lookup .take').outerHTML=saveTermButton()
 $$('.lookup-term').filter(el=>normalized(el.dataset.v)===w.key).forEach(el=>el.classList.toggle('memorized',!found))
 if(!found&&!w.zh)translate(w.sentence).then(zh=>{
  const current=storedWords()
  const item=current.find(x=>x.time===w.time&&x.key===w.key)
  if(item&&zh!==item.sentence){item.zh=zh;updateBook(current)}
 })
}

function marked(w,blank=false){
 const lower=w.sentence.toLowerCase(),i=lower.indexOf(w.term.toLowerCase())
 if(i<0)return e(w.sentence)
 return e(w.sentence.slice(0,i))+'<mark>'+(blank?'________':e(w.sentence.slice(i,i+w.term.length)))+'</mark>'+e(w.sentence.slice(i+w.term.length))
}
function wordRows(){
 const q=wordFilter.toLowerCase().trim()
 if(!q&&wordTab==='all')return words
 return words.filter(w=>(wordTab==='all'||(wordTab==='known')===!!w.known)&&(!q||[w.term,w.meaning,w.source,w.sentence,w.base].join(' ').toLowerCase().includes(q)))
}
let visibleWords=[],wordLimit=0
const wordEnd=new IntersectionObserver(entries=>{
 if(page!=='words'||!entries.some(x=>x.isIntersecting)||wordLimit>=visibleWords.length)return
 appendWords()
},{rootMargin:'720px 0px'})
function appendWords(){
 const batch=visibleWords.slice(wordLimit,wordLimit+24)
 wordLimit+=batch.length
 cards.insertAdjacentHTML('beforeend',batch.map(wordCard).join(''))
 if(wordLimit>=visibleWords.length)wordEnd.disconnect()
}
function renderWords(partial,retain=false){
 const limit=retain?wordLimit:24
 const heading=$('#headline'),bar=$('#toolbar')
 if(!partial){
  observer.disconnect();navbar();hero.hidden=true;bar.hidden=false
  $('#status').innerHTML=''
  heading.innerHTML='<div class="head word-head"><h1>'+ico('BookA',26)+'生词本 <span>'+words.length+'</span></h1><div class="row"><button class="small-btn" '+act('word-import')+'>'+ico('Upload',15)+'导入</button><button class="small-btn" '+act('word-export')+'>'+ico('Download',15)+'导出</button>'+(words.length?'<button class="primary" '+act('practice')+'>'+ico('Layers',16)+'复习</button>':'')+'</div></div>'
  bar.innerHTML='<div class="tabs word-tabs">'+[['all','全部',words.length],['review','待复习',words.filter(x=>!x.known).length],['known','已掌握',words.filter(x=>x.known).length]].map(([k,t,n])=>'<button '+act('word-tab',k)+' class="tab '+(wordTab===k?'on':'')+'">'+t+' '+n+'</button>').join('')+'</div><label class="filterbox">'+ico('Search',16)+'<input id="word-filter" value="'+e(wordFilter)+'" placeholder="搜索单词、释义或原句"></label>'
 }
 shown=[]
 wordEnd.disconnect()
 visibleWords=wordRows()
 wordLimit=0
 cards.className='study-list'
 cards.replaceChildren()
 if(visibleWords.length){
  do{appendWords()}while(wordLimit<limit&&wordLimit<visibleWords.length)
  if(wordLimit<visibleWords.length)wordEnd.observe($('#foot'))
 }else cards.innerHTML=words.length?empty('SearchX','当前没有匹配的生词','可以切换分组或搜索其他单词。'):empty('BookA','从喜欢的项目里学英语','打开项目的 README，点一个英文单词或划选短语，就能把它和原句一起收在这里。','sample','试读一段设计项目')
 $('#foot').innerHTML='生词保存在本机当前浏览器中，可导出备份。'
}
function wordCard(w){
  const k=w.key
  return '<article class="word-card"><div class="row word-line"><h2>'+e(w.term)+'</h2>'+icon('word-sound','Volume2','听单词',k,17)+
   (w.ipa?'<span class="phonetics">/'+e(w.ipa)+'/</span>':'')+
   '<button class="small-btn '+(w.known?'known':'')+'" '+act('word-known',k)+'>'+ico(w.known?'CircleCheck':'Check',14)+(w.known?'已掌握':'标为掌握')+'</button>'+icon('word-remove','Trash2','移出生词本',k,16)+'</div>'+
   '<p class="sense">'+e(w.meaning)+'</p><div class="example"><div class="row"><p lang="en">'+marked(w)+'</p>'+icon('word-sentence','Volume2','朗读例句',k,15)+'</div>'+
   (w.zh?'<p>'+e(w.zh)+'</p>':'')+'</div>'+
   '<div class="row provenance"><button class="text-btn" '+act('source-project',k)+'>'+ico('Github',15)+e(w.source)+' '+ico('ChevronRight',14)+'</button><span>'+timeStamp(w.time)+'</span></div></article>'
}
function review(){
 if(quizIndex>=practice.length){
  modal.innerHTML='<div class="row dialog-top"><h2>本轮复习完成</h2>'+icon('closeModal','X','关闭')+'</div><p>本轮共复习 '+practice.length+' 个词，记住了 '+quizCorrect+' 个，剩余 '+(practice.length-quizCorrect)+' 个可继续巩固。</p><div class="confirm row"><button class="primary" '+act('closeModal')+'>完成</button></div>'
  renderWords(false);return
 }
 const w=practice[quizIndex]
 modal.innerHTML='<div class="row dialog-top"><h2>回忆原句</h2><span>'+(quizIndex+1)+' / '+practice.length+'</span>'+icon('closeModal','X','结束复习')+'</div><div class="quiz-box"><p class="question">'+marked(w,true)+'</p><p class="sense">'+e(w.meaning)+'</p><div class="solution" hidden><div class="row"><h2>'+e(w.term)+'</h2>'+icon('word-sound','Volume2','听发音',w.key)+'</div><p>'+e(w.zh||w.sentence)+'</p></div></div><div class="row confirm"><button class="primary" '+act('answer')+'>显示答案</button></div>'
 if(!modal.open)modal.showModal()
}
function exportWords(){
 if(!words.length){toast('生词本还是空的');return}
 const a=document.createElement('a')
 a.download='逛逛GitHub-生词本-'+new Date().toLocaleDateString('sv-SE')+'.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'GuangGuangWords',words},null,2)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
async function importWords(file){
 if(!file)return
 try{
  if(file.size>8e6)throw Error()
  const data=JSON.parse(await file.text())
  if(data.app!=='GuangGuangWords'||!Array.isArray(data.words))throw Error()
  const map=new Map(words.map(w=>[w.key,w]))
  for(const w of data.words){
   if(!w||typeof w.term!=='string'||!w.term||w.term.length>100||!/^[-a-z0-9]+\/[\w.-]+$/i.test(w.source)||typeof w.sentence!=='string'||typeof w.meaning!=='string')throw Error()
   const key=normalized(w.term)
   if(!map.has(key))map.set(key,{key,term:w.term,meaning:w.meaning.slice(0,500),sentence:w.sentence.slice(0,950),known:!!w.known,source:String(w.source),zh:String(w.zh||'').slice(0,1200),ipa:String(w.ipa||'').slice(0,120),time:+w.time||Date.now()})
  }
  const n=map.size-words.length
  if(updateBook([...map.values()])){renderWords(false);toast('已导入 '+n+' 条新词')}
 }catch{toast('请选择从生词本导出的 JSON 备份')}
}
function studyAction(a,v,btn){
 const w=wordIndex.get(v)
 switch(a){
 case 'reader-focus':focusReading();break
 case 'retry-line':{
  const line=btn.closest('.zh-line')
  line.textContent='翻译中…';line.classList.add('waiting')
  translateRow(Number(v),line)
  break
 }
 case 'read-mode':readingMode=v;localStorage.setItem('gg.reader',v);stopAudio();closeLookup();drawText(true);break
 case 'rate':
  speechRate=({1:0.8,0.8:0.65,0.65:1.2})[speechRate]||1
  localStorage.setItem('gg.rate',String(speechRate));controls();break
 case 'lookup':
  if(window.getSelection()?.isCollapsed)openLookup(v,btn)
  break
 case 'listen':speak(studyBlocks[+v].text,btn);break
 case 'say-word':if(looked)speak(looked.term,btn);break
 case 'phrase':if(looked){
  const parent=$('#preview [data-line="'+looked.index+'"] .en-text')
  if(parent)openLookup(v,parent,parent.getBoundingClientRect())
 }break
 case 'dismiss-lookup':closeLookup();break
 case 'save-word':toggleWord();break
 case 'word-page':wordTab='all';wordFilter='';move('words');break
 case 'word-tab':wordTab=v;renderWords(false);break
 case 'sample':openProject('penpot/penpot',features);break
 case 'word-known':updateBook(words.map(x=>x===w?{...x,known:!x.known}:x));renderWords(false,true);break
 case 'word-sound':if(w)speak(w.term,btn);break
 case 'word-sentence':if(w)speak(w.sentence,btn);break
 case 'word-remove':
  modal.innerHTML='<div class="row dialog-top"><h2>移除 '+e(w.term)+'？</h2>'+icon('closeModal','X','取消')+'</div><p>这个词和例句都会从生词本中移除。</p><div class="row confirm"><button class="secondary" '+act('closeModal')+'>取消</button><button class="primary" '+act('delete-word',v)+'>移除</button></div>'
  modal.showModal();break
 case 'delete-word':updateBook(words.filter(x=>x!==w));modal.close();renderWords(false,true);break
 case 'source-project':{
  const item=record(w.source)||{id:w.source,desc:'生词出处',raw:w.sentence}
  randomMode=false;browse=[item];pos=0
  showProject(item).then(()=>{
   if(!panel.open||detail?.id!==item.id||$('#readme-focus')?.hidden)return
   const idx=studyBlocks.findIndex(r=>r.text===w.sentence)
   if(idx<0){toast('原文可能已更新，已保留生词本中的例句');return}
   if(!panel.classList.contains('reading'))focusReading()
   const source=$('#preview [data-line="'+idx+'"]')
   source.classList.add('from-book')
   requestAnimationFrame(()=>source.scrollIntoView({block:'center'}))
  })
  break
 }
 case 'word-export':exportWords();break
 case 'word-import':$('#word-import').click();break
 case 'practice':{
  const eligible=wordRows(),pending=eligible.filter(r=>!r.known)
  if(!eligible.length){toast('当前分组没有可复习的单词');return}
  practice=shuffled(pending.length?pending:eligible).slice(0,10)
  quizIndex=0;quizCorrect=0;review();break
 }
 case 'answer':
  $('.solution').hidden=false
  $('.question').innerHTML=marked(practice[quizIndex])
  $('#modal .confirm').innerHTML='<button class="secondary" '+act('assess','no')+'>再练练</button><button class="primary" '+act('assess','yes')+'>记住了</button>'
  break
 case 'assess':{
  const known=v==='yes'
  stopAudio()
  if(known)quizCorrect++
  updateBook(words.map(r=>r.key===practice[quizIndex].key?{...r,known}:r))
  quizIndex++;renderWords(false);review();break
 }
 }
}
;
'use strict'
// Only the visible label changes. Keep the GitHub topic slug for searches.
const topicNames={
 'coding-font':'编程字体','font':'字体','fonts':'字体','ligature':'连字','ligatures':'连字','monospace':'等宽','monospace-font':'等宽字体','opentype':'OpenType 字体格式','typography':'字体排印','variable-font':'可变字体','nerd-fonts':'Nerd Fonts 图标',
 'art':'艺术','digital-art':'数字艺术','generative-art':'生成艺术','creative-coding':'创意编程','pixel-art':'像素艺术','drawing':'绘画','draw':'绘图','graphics-editor':'图形编辑器','image-processing':'图像处理','image-manipulation':'图像编辑','photography':'摄影','photo-editor':'照片编辑器','photo-editing':'照片编辑','image':'图像','video':'视频','video-editor':'视频编辑器','audio':'音频','music':'音乐','music-notation':'乐谱记谱','sheet-music':'乐谱','music-composition':'音乐创作','animation':'动画','graphic-design':'平面设计','design-tools':'设计工具','design-systems':'设计系统','ui-design':'界面设计','icons':'图标','icon-pack':'图标包','vector-graphics':'矢量图形','illustration':'插画',
 'game':'游戏','games':'游戏','gamedev':'游戏开发','game-development':'游戏开发','open-source-game':'开源游戏','browser-game':'网页游戏','multiplayer':'多人游戏','sprites':'精灵图','game-engine':'游戏引擎',
 'learning':'学习','language-learning':'语言学习','education':'教育','book':'书籍','ebook':'电子书','ebook-reader':'电子书阅读器','productivity':'效率工具','time-tracking':'时间记录','time-tracker':'时间记录工具','note-taking':'笔记','map':'地图','maps':'地图','mapping':'制图','gis':'地理信息系统','geospatial':'地理空间','astronomy':'天文','visualization':'可视化','data-visualization':'数据可视化','data-science':'数据科学',
 'open-source':'开源','cross-platform':'跨平台','self-hosted':'可自行部署','developer-tools':'开发工具','developer-experience':'开发体验','cli':'命令行工具','command-line':'命令行','frontend':'前端','backend':'后端','dashboard':'仪表盘','awesome-list':'精选资源','documentation':'文档','tutorial':'教程','artificial-intelligence':'人工智能','machine-learning':'机器学习','deep-learning':'深度学习','computer-vision':'计算机视觉','large-language-models':'大语言模型','llm':'大语言模型','text-to-image':'文生图','image-generation':'图像生成','agent-skills':'智能体技能'
}
function topicLabel(topic){
 const slug=topic.toLowerCase()
 if(Object.hasOwn(topicNames,slug))return topicNames[slug]
 const term=slug.replaceAll('-',' ')
 if(Object.hasOwn(tech,term)){
  const short=tech[term].split(/[，；。]/,1)[0]
  if(short.length<=9)return short
 }
 return topic
}
// Extra glosses take precedence over a general dictionary when reading project pages.
Object.assign(tech,{
 'monospace':'等宽的。等宽字体中的拉丁字符通常占用相同宽度。','monospace font':'等宽字体','ligature':'连字，将相邻字符组合成一个字形。','ligatures':'连字，例如把 -> 显示成一个箭头形的字形。','glyph':'字形','glyphs':'字形','fine-grained':'细粒度的，可以精细控制的','font weight':'字重，字体笔画的粗细','terminal':'终端，在这里指使用命令行的窗口。',
 'key strength':'主要优势；核心长处','lies in':'在于。后面通常接名词或动名词，说明优势或原因所在。','lie in':'在于','take advantage of':'利用；充分发挥','ownership':'所有权；自主掌控权','infrastructure':'基础设施；支撑工作所需的工具和系统','in complete control of':'完全掌控……','in control of':'掌控……','open standards':'开放标准','real-time collaboration':'实时协作','top-tier':'一流的；顶级的','feel at home':'感到自在；对某套工具觉得熟悉、用得顺手。','expressed as':'表示为；以……形式呈现','scale':'规模；缩放。作动词时也可指扩大规模。','ship':'发布、交付产品或功能','shipping':'发布、交付产品或功能','wireframes':'原型线框图，用来描述界面结构与布局。','user experience':'用户体验','set of':'一组；一套','a set of':'一套；一组','feature-packed':'功能丰富的','feature-complete':'功能完备的','focus on':'专注于，后面可以接名词或动名词。','reinvent the wheel':'重复造轮子，比喻从头重做本来就有成熟方案的事。','no strings attached':'不附带任何条件','spaced repetition':'间隔重复，逐渐拉长复习间隔的记忆方法。','designed for':'为……设计；面向……','designed to':'旨在……；设计用途是……','in order to':'为了……','as well as':'以及；也','in addition to':'除……之外还','for example':'例如','built with':'用……构建；基于……开发','compatible with':'与……兼容','works with':'能与……配合使用；支持……','allows you to':'让你可以……','on top of':'在……基础上','with a focus on':'侧重于……','with one click':'只需单击一次；一键','from scratch':'从零开始','end-to-end':'端到端的','end-to-end encrypted':'经过端到端加密的','get started':'开始使用；入门','a number of':'许多；若干','get creative':'发挥创意','contributor':'为项目提供代码、文档等的人','source':'来源；在 source code 中指源代码。','digital painting':'数字绘画','grid':'网格；栅格','stroke':'描边；笔画','path':'路径；矢量图中的线条轨迹','sprite':'精灵图；二维游戏中的图形对象','responsive':'响应式的；能随屏幕大小调整布局的','open':'开放的；打开','data visualization':'数据可视化','motion tracking':'运动跟踪','3d pipeline':'三维制作流程','rigging':'绑定，为模型设置便于控制动作的骨骼等结构。','icon library':'图标库','infinite canvas':'无限画布','local network':'局域网'
})
const chunks=Object.keys(tech).filter(k=>k.includes(' ')).sort((a,b)=>b.length-a.length)
function phrasesIn(t){
 const lower=normalized(t)
 return chunks.filter(s=>{
  const i=lower.indexOf(s)
  return i>=0&&!/[a-z]/.test(lower[i-1]||'')&&!/[a-z]/.test(lower[i+s.length]||'')
 }).filter((v,i,ls)=>!ls.slice(0,i).some(x=>x.includes(v)))
}
function linkedPhrase(s,term){
 const chunk=phrasesIn(s).find(x=>x.split(' ').includes(normalized(term)))
 if(!chunk)return ''
 return '<button class="chunk" '+act('phrase',chunk)+'>'+ico('BookOpenText',14)+'搭配 · '+e(chunk)+ico('ChevronRight',14)+'</button>'
}
// Only reuse a reviewed sentence when the whole original matches.
for(const [en,zh] of [
 ["Penpot’s key strength lies in giving you full ownership of your design infrastructure.","Penpot 的主要优势在于，你可以完全掌控自己的设计基础设施。"],
 ["Built on open source and designed for self-hosting, it puts teams in complete control of their design environment supporting strict compliance and governance requirements.","Penpot 以开源软件为基础，支持自行部署。团队可以完全掌控设计环境，满足严格的合规与治理要求。"],
 ["Whether used in the browser or deployed on your own servers, Penpot works with open standards like SVG, CSS, HTML, and JSON.","不论是在浏览器里使用，还是部署到自己的服务器上，Penpot 都支持 SVG、CSS、HTML 和 JSON 等开放标准。"],
 ["Real-time collaboration strengthens this foundation, helping teams scale and bring design closer to the product through top-tier capabilities.","实时协作进一步巩固了这一基础。完善的协作功能让团队在扩大规模时，也能让设计更贴近最终产品。"],
 ["Additionally, developers feel at home using Penpot, because design is expressed as code, enabling a direct translation and shipping products faster.","此外，开发者用起 Penpot 也很顺手。设计以代码呈现，可以直接转化为实现，加快产品交付。"],
 ["Sketch diagrams, wireframes or whatever you like at excalidraw.com, or embed the editor in your own app with the @excalidraw/excalidraw React component.","你可以在 excalidraw.com 随手画图表、线框图或任何想画的东西，也可以用 @excalidraw/excalidraw 这个 React 组件把编辑器嵌入自己的应用。"],
 ["Krita is used by comic book artists, illustrators, concept artists, matte and texture painters and in the digital VFX industry.","漫画家、插画师、概念设计师、数字绘景师、纹理画师以及数字特效从业者都在用 Krita。"],
 ["Godot Engine is a feature-packed, cross-platform game engine to create 2D and 3D games from a unified interface.","Godot 是一款功能丰富的跨平台游戏引擎，在同一个界面中就能制作二维和三维游戏。"],
 ["It provides a comprehensive set of common tools, so that users can focus on making games without having to reinvent the wheel.","它提供了齐全的常用工具，让用户能专注于制作游戏，省去重复造轮子的工夫。"],
 ["Games can be exported with one click to a number of platforms, including the major desktop platforms (Linux, macOS, Windows), mobile platforms (Android, iOS), as well as Web-based platforms and consoles.","游戏可以一键导出到多个平台，包括 Linux、macOS、Windows 等桌面系统，Android、iOS 等移动系统，以及网页和游戏主机。"],
 ["Godot is completely free and open source under the very permissive MIT license.","Godot 完全免费，采用宽松的 MIT 许可证开源。"],
 ["No strings attached, no royalties, nothing.","没有附加条件，也不收取版税。"],
 ["The users' games are theirs, down to the last line of engine code.","游戏完全属于创作者，连引擎代码也包含在内。"],
 ["This repo contains the source code for the computer version of Anki.","这个仓库存放着 Anki 电脑版的源代码。"],
 ["Anki is a spaced repetition program.","Anki 是一款利用间隔重复帮助记忆的软件。"],
 ["Blender is the free and open source 3D creation suite.","Blender 是一套免费、开源的三维创作软件。"],
 ["It supports the entirety of the 3D pipeline—modeling, rigging, animation, simulation, rendering, compositing, motion tracking and video editing.","它覆盖三维制作的完整流程，包括建模、绑定、动画、模拟、渲染、合成、运动跟踪和视频剪辑。"],
 ["LocalSend is a free, open-source app that allows you to securely share files and messages with nearby devices over your local network without needing an internet connection.","LocalSend 是一款免费开源的应用，无需连接互联网，就能通过局域网与附近的设备安全分享文件和消息。"],
 ["Fastfetch is a neofetch -like tool for fetching system information and displaying it in a visually appealing way.","Fastfetch 和 Neofetch 类似，可以读取系统信息并以美观的方式展示。"],
 ["It is written mainly in C, with a focus on performance and customizability.","它主要用 C 语言编写，侧重性能和可定制性。"],
 ["Lucide is an open-source icon library that provides 1600+ vector (svg) files for displaying icons and symbols in digital and non-digital projects.","Lucide 是一个开源图标库，提供超过 1600 个矢量文件，可用于数字产品和印刷等场景。"],
 ["Each icon is designed on a 24x24 grid with a 2px stroke.","每个图标都在 24 × 24 的网格上设计，描边宽度为 2 像素。"],
 ["tldraw provides a feature-complete infinite canvas engine designed to be the foundation for any canvas app.","tldraw 提供了一个功能完备的无限画布引擎，可以作为各类画布应用的基础。"],
 ["Create custom shapes, tools, bindings and UI components for a custom experience.","你可以定制形状、工具、绑定关系和界面组件，打造独特的使用体验。"],
 ["Aseprite is a program to create animated sprites.","Aseprite 是一款用来制作精灵动画的软件。"],
 ["Apache ECharts is a free, powerful charting and visualization library offering easy ways to add intuitive, interactive, and highly customizable charts to your commercial products.","Apache ECharts 是一个免费、功能强大的图表与可视化库。用它可以轻松为商业产品添加直观、可交互且高度可定制的图表。"],
 ["It is written in pure JavaScript and based on zrender, which is a whole new lightweight canvas library.","它完全用 JavaScript 编写，底层采用了全新的轻量级 Canvas 绘图库 zrender。"],
 ["OBS Studio is software designed for capturing, compositing, encoding, recording, and streaming video content, efficiently.","OBS Studio 可以高效地采集、合成、编码、录制视频，并进行直播推流。"],
 ["It's distributed under the GNU General Public License v2 (or any later version) - see the accompanying COPYING file for more details.","本软件按 GNU 通用公共许可证第 2 版或更高版本分发，详情见随附的 COPYING 文件。"],
 ["MapLibre GL JS is an open-source library for publishing maps on your websites or webview based apps.","MapLibre GL JS 是一个开源地图库，可以在网站或基于 WebView 的应用中展示地图。"],
 ["Fast displaying of maps is possible thanks to GPU-accelerated vector tile rendering.","借助 GPU 加速渲染矢量瓦片，地图可以快速显示。"],
 ["It originated as an open-source fork of mapbox-gl-js, before their switch to a non-OSS license in December 2020.","它最初是 mapbox-gl-js 的开源分支。后来，mapbox-gl-js 在 2020 年 12 月改用了非开源许可证。"],
 ["An open source multi-tool for exploring and publishing data","一款用于探索和发布数据的开源多功能工具"],
 ["Datasette is a tool for exploring and publishing data.","Datasette 是一款探索和发布数据的工具。"],
 ["It helps people take data of any shape or size and publish that as an interactive, explorable website and accompanying API.","不论数据的结构和规模如何，它都能帮你把数据发布成交互式网站，供人浏览和探索，同时提供相应的 API。"],
 ["We're currently working on Audacity 4, which means an entirely new UI and also refactorings aplenty.","我们正在开发 Audacity 4，除了全新的用户界面，还会对大量代码进行重构。"],
 ["As such, the master branch is currently not particularly friendly to new contributors.","因此，想首次参与贡献的人目前可能不太容易上手 master 分支的代码。"],
 ["The aim of the project is to create an easy-to-use, lightweight, cross-browser, general-purpose 3D library.","这个项目的目标是打造一个轻量、易用、兼容多种浏览器的通用 3D 库。"],
 ["The current builds only include WebGL and WebGPU renderers but SVG and CSS3D renderers are also available as addons.","当前构建版本只内置 WebGL 和 WebGPU 渲染器。SVG 和 CSS3D 渲染器可以通过扩展组件添加。"],
 ["Generate diagrams from Markdown-like text.","用类似 Markdown 的文本生成图表。"],
 ["You may choose one of the following methods:","可以任选以下一种方法。"],
 ["The Excalidraw editor (npm package) supports:","Excalidraw 编辑器的 npm 包支持以下功能。"],
 ["Mermaid v13 is a rewrite of Mermaid, and the code in this repository has a new layout.","Mermaid v13 是重写后的版本，仓库里的代码也重新组织过了。"],
 ["Files that older forks, branches and pull requests touch have moved.","旧的派生仓库、分支和合并请求所涉及的文件已经移动了位置。"],
 ["Pull requests still go to develop.","合并请求仍然提交到 develop 分支。"],
 ["Precompiled packages for stable releases are available for Windows, macOS and Linux on the latest releases page.","在最新发布页上，可以下载适用于 Windows、macOS 和 Linux 的稳定版预编译软件包。"],
 ["On most Linux distributions, FreeCAD is also directly installable from the software center application.","在大多数 Linux 发行版上，也可以从软件中心直接安装 FreeCAD。"]
])reviewed.set(en,zh)
// Keep the author's alignment detail alongside the English feature list.
const mapleIntro='Maple Mono: Open source monospace font with round corner, ligatures and Nerd-Font icons for IDE and terminal, fine-grained customization options.'
const mapleChinese='Maple Mono 是一款开源的圆角等宽字体，支持编程连字，可在开发环境和终端中显示 Nerd Font 图标。'
reviewed.set(mapleIntro,mapleChinese+'字体细节可按需调整。')
reviewed.set(mapleIntro+' 带连字和控制台图标的圆角等宽字体，中英文宽度完美2:1，细粒度的自定义选项',mapleChinese+'一个汉字正好占两个英文字母的宽度，字体细节也可按需调整。')
reviewed.set('Maple Mono','Maple Mono')
reviewed.set('[!WARNING] This branch hosts V8, which is still under development and has not been officially released.','注意。当前分支是 V8 开发版，尚未正式发布。')
reviewed.set('For the stable version, use the v7 branch.','如需稳定版，请使用 v7 分支。')
reviewed.set('🪄 Smart ligatures - Extensive smart ligatures, character variants, OpenType stylistic sets, and built-in status-label ligatures make code easier to read and more expressive.','🪄 智能连字。丰富的连字、字符变体、OpenType 样式集和内置状态标签连字，让代码更易读，也更有表现力。')
reviewed.set('📏 Three widths - Default, narrow, and slim character widths.','📏 三种字宽可选，分别是默认、窄和超窄。')
reviewed.set('🔨 Highly customizable - Configure OpenType features, tag ligatures, line height, character width, and weight mapping, or generate a custom font from source.','🔨 支持深度定制。可以配置 OpenType 特性、标签连字、行高、字宽和字重映射，也可以从源码生成自己的字体。')
reviewed.set('☁️ Rounded glyphs - Rounded throughout, with redesigned @ $ % & Q -> and refined italic connections ( f i j k l x y ).','☁️ 圆角字形。整套字体采用圆角设计，重新设计了 @ $ % & Q -> 等字形，并优化了斜体字母 f i j k l x y 的衔接。')
reviewed.set('🔣 Extended Unicode coverage - Box-drawing characters, Braille, mathematical operators (U+2200–U+22FF), chess and card symbols, terminal status and progress symbols, and Claude Code loading indicators.','🔣 支持更多 Unicode 字符，包括制表符号、盲文、数学运算符（U+2200–U+22FF）、国际象棋与扑克牌符号、终端状态与进度符号，以及 Claude Code 的加载指示符。')
reviewed.set('Maple Mono is an open-source monospace font designed to make coding more comfortable and efficient.','Maple Mono 是一款开源等宽字体，旨在让写代码更舒适、更高效。')
reviewed.set('I created it to improve my own productivity, and hope it helps more people enjoy writing code.','我最初设计它是为了提高自己的工作效率，也希望能让更多人享受写代码的乐趣。')
reviewed.set('Highlights','主要亮点')
reviewed.set('Ligatures & Variants','连字与字形变体')
reviewed.set('✨ Variable weight - Adjust the weight continuously, with carefully refined italic glyphs for flexible typography.','✨ 可变字重。笔画粗细可以连续调整，斜体字形也经过精细打磨，排版更灵活。')
reviewed.set('🎨 Nerd Font icons - Integrates Nerd Fonts natively for clear, readable interfaces across development tools and terminals.','🎨 内置 Nerd Font 图标，让开发工具和终端的界面更清晰易读。')
reviewed.set('🀄 CJK with 2:1 alignment - Simplified Chinese, Traditional Chinese, Japanese, and Korean glyphs are exactly twice the Latin width, keeping multilingual text and Markdown tables aligned.','🀄 中日韩文字与拉丁字母按 2∶1 对齐。简体中文、繁体中文、日文和韩文的字形宽度正好是拉丁字母的两倍，让多语言文本和 Markdown 表格保持对齐。')
function curatedTranslation(t){
 if(reviewed.has(t))return reviewed.get(t)
 const heading=/^What is ([\w.+#-]+(?: [\w.+#-]+){0,4})\?$/i.exec(t)
 if(heading&&/^[A-Z]/.test(heading[1]))return '什么是 '+heading[1]+'？'
}
function readmeLiterals(text,inline,repo){
 const name=repo.title||repo.id.split('/')[1]
 const terms=(inline||[]).slice()
 for(const v of [name,name.replaceAll('-',' ')]){
  if(v.length<2||!/[a-zA-Z]/.test(v))continue
  const i=text.toLowerCase().indexOf(v.toLowerCase())
  if(i>=0&&(!i||!/\w/.test(text[i-1]))&&!/\w/.test(text[i+v.length]||'')){
   const original=text.slice(i,i+v.length)
   if(/[A-Z]/.test(original)||v.includes('-')||text===original)terms.push(original)
  }
 }
 return [...new Set(terms)].slice(0,48)
}
;
'use strict'
// Back and forward follow the same path. The set of drawings survives cache eviction.
const routeKey='gg.trail.v2'
const deltaKey='gg.trail.delta',positionKey='gg.trail.position'
let trailDelta=[],rewriteTrail=false
let trail={items:[],cursor:-1,dealt:[],recent:[]},trailWarning=false
const dealtIDs=new Set()
const walkScope=streamGroup
let plannedDraw=null
function restoreTrail(){
 if(!pref.keepHistory)return
 const next=readLocal(routeKey,null)
 if(next&&Array.isArray(next.items)&&Array.isArray(next.dealt)&&Array.isArray(next.recent)&&Number.isInteger(next.cursor)&&next.cursor<next.items.length&&next.cursor>=-1){
  trail=next
  trailDelta=[];lastDeltaLength=0;rewriteTrail=false
  dealtIDs.clear()
  for(const id of trail.dealt)dealtIDs.add(id)
  for(let i=0;i<(trail.archives||0);i++)for(const id of readLocal('gg.drawn.'+i,[]))dealtIDs.add(id)
  if(trail.rev){
   const delta=readLocal(deltaKey,null)
   if(delta?.rev===trail.rev&&Array.isArray(delta.items)&&delta.items.every(r=>typeof r?.id==='string')){
    for(const item of delta.items){
     const id=L(item.id)
     if(!dealtIDs.has(id)){trail.dealt.push(id);dealtIDs.add(id)}
     trail.items.push(item)
    }
    trail.items=trail.items.slice(-750)
    trailDelta=delta.items
    lastDeltaLength=trailDelta.length
    if(Array.isArray(delta.recent))trail.recent=delta.recent
    trail.cursor=trail.items.length-1
   }
   const position=readLocal(positionKey,null)
   if(position?.rev===trail.rev&&position.n===trailDelta.length&&Number.isInteger(position.cursor)&&position.cursor>=0&&position.cursor<trail.items.length)trail.cursor=position.cursor
  }
 }
}
let lastDeltaLength=0
function saveTrailState(){
 // A full checkpoint plus at most 31 appended projects. Q/R within past
 // positions changes only the cursor. The revision fences out obsolete tails.
 if(!trail.rev||rewriteTrail||trailDelta.length>=32){
  const rev=crypto.randomUUID()
  if(!saveLocal(routeKey,{...trail,rev}))return false
  trail.rev=rev;trailDelta=[];lastDeltaLength=0;rewriteTrail=false
  localStorage.removeItem(deltaKey)
  localStorage.removeItem(positionKey)
  return true
 }
 if(trailDelta.length!==lastDeltaLength){
  if(!saveLocal(deltaKey,{rev:trail.rev,items:trailDelta,recent:trail.recent}))return false
  lastDeltaLength=trailDelta.length
 }
 return saveLocal(positionKey,{rev:trail.rev,n:trailDelta.length,cursor:trail.cursor})
}
function writeTrail(){
 if(!pref.keepHistory)return
 // Avoid serializing the whole lifetime history on every keystroke.
 if(trail.dealt.length>=2000){
  const n=trail.archives||0
  if(saveLocal('gg.drawn.'+n,trail.dealt.slice(0,1000))){
   trail.archives=n+1;trail.dealt.splice(0,1000);rewriteTrail=true
  }
 }
 if(!saveTrailState()&&!trailWarning){toast('本地存储空间不足，新项目只在当前窗口去重。');trailWarning=true}
}
function eraseTrail(){
 forgetReadingCache()
 for(let i=0;i<(trail.archives||0);i++)localStorage.removeItem('gg.drawn.'+i)
 trail={items:[],cursor:-1,dealt:[],recent:[]}
 trailDelta=[];lastDeltaLength=0;rewriteTrail=false
 localStorage.removeItem(deltaKey);localStorage.removeItem(positionKey)
 plannedDraw=null;dealtIDs.clear();pastCards.clear()
 localStorage.removeItem('gg.cards')
 localStorage.removeItem(routeKey)
}
function snapshot(r){
 const item={id:r.id,group:r.group||'',lang:r.lang||'',stars:r.stars,forks:r.forks,raw:r.raw?.slice(0,400)}
 item.desc=(localizedDescription(r)||r.desc||r.raw||'').slice(0,340)
 return item
}
function appendTrail(r){
 const id=L(r.id)
 if(!dealtIDs.has(id)){dealtIDs.add(id);trail.dealt.push(id)}
 if(trail.cursor+1!==trail.items.length)rewriteTrail=true
 trail.items.splice(trail.cursor+1)
 const item=snapshot(r)
 trail.items.push(item)
 if(pref.keepHistory)trailDelta.push(item)
 if(trail.items.length>750)trail.items.shift()
 trail.cursor=trail.items.length-1
 if(r.group)trail.recent=trail.recent.filter(g=>g!==r.group).concat(r.group)
 plannedDraw=null
}
function activeTrail(){
 // Navigation only needs full metadata for the visible project and the next prefetch.
 const route=trail.items.slice()
 const lookup=repoIndex()
 for(const i of [trail.cursor,trail.cursor+1]){
  if(!route[i])continue
  const id=L(route[i].id)
  route[i]=zone?.pool?.rows.find(r=>L(r.id)===id)||lookup.get(id)||lib.history.find(r=>L(r.id)===id)||saved(id)||route[i]
 }
 return route
}
function walkTo(i){
 stream.waiting=''
 if(i<0||i>=trail.items.length){refreshStatus();toast('已是第一个项目');return}
 trail.cursor=i;writeTrail()
 randomMode=true;followingList=false
 browse=activeTrail()
 pos=i
 showProject(browse[i])
 planFill()
}
function randomBack(){
 stream.waiting=''
 if(randomMode&&panel.open){walkTo(trail.cursor-1);return}
 restoreTrail()
 if(!trail.items.length){toast('还没有随机记录，按 R 开始逛');return}
 walkTo(trail.cursor)
}
// An unseen candidate in the least recently visited field wins. Shuffle
// only the tied (never visited) fields. Most draws need to scan just one.
function remainingPool(scope=walkScope(),firstOnly=false){
 const old=new Set(lib.history.map(r=>L(r.id)))
 for(const r of lib.saved)old.add(L(r.id))
 let groups=scope?[scope]:diverse
 if(firstOnly&&!scope){
  const recent=trail.recent.filter(g=>diverse.includes(g))
  groups=shuffled(diverse.filter(g=>!recent.includes(g))).concat(recent)
 }
 const fresh=[],fallback=[]
 for(const group of groups){
  const rows=[],unseen=[]
  for(const r of allFor(group)){
   const id=L(r.id)
   if(dealtIDs.has(id))continue
   if(!old.has(id))unseen.push(r)
   else rows.push(r)
  }
  if(unseen.length){
   fresh.push({group,rows:unseen})
   if(firstOnly)return fresh
  }else if(rows.length&&(!firstOnly||!fallback.length))fallback.push({group,rows})
 }
 return fresh.length?fresh:fallback
}
// Score projects only within the next eligible field. Missing metadata is
// neutral. Stars and forks have diminishing returns so small tools can win.
const qualityCache=new WeakMap()
function qualityScore(r){
 const day=Math.floor(Date.now()/86400000)
 const blocks=quickReads.get(r.id)?.info?.blocks
 const known=qualityCache.get(r)
 if(known?.day===day&&known.blocks===blocks)return known.value
 const text=(r.raw||r.desc||'').trim()
 const logCount=n=>Math.log10(1+Math.max(0,Number(n)||0))
 let score=Math.min(23,5.6*logCount(r.stars))+Math.min(7,2.6*logCount(r.forks))
 const push=Date.parse(r.pushed)
 const age=day-push/86400000
 score+=!Number.isFinite(push)?4:age<=90?13:age<=365?9:age<=730?4:age<=1460?0:-5
 if(r.license&&!/^(?:NOASSERTION|NONE|OTHER)$/i.test(r.license))score+=5
 if(/^https?:\/\//i.test(r.site))score+=6
 if(r.tip)score+=4
 score+=Math.min(3,r.topics?.length||0)
 const length=text.replace(/https?:\/\/\S+/g,'').replace(/[\u3400-\u9fff]/g,'xx').length
 score+=length>=48?7:length>=20?4:length>=10?1:-5
 if(blocks?.length){
  const body=blocks.map(row=>row[1]).join(' ')
  if(body.length>=360)score+=3
  if(/\b(?:install\w*|quick ?start|getting started|usage|examples?|documentation|tutorial|demo)\b|安装|文档|示例|教程/i.test(body))score+=3
 }else if(seededGuides.has(L(r.id).replace('/','--')))score+=6
 if(r.archived||r.disabled||/\b(?:no longer maintained|deprecated|unmaintained|moved to|archived)\b|停止维护|不再维护|已归档/i.test(text))score-=36
 if(/\b(?:my first (?:app|project|repo)|hello[- ]world|practice project|test repo(?:sitory)?|work in progress|wip|toy project)\b|练手项目|课程作业|测试仓库/i.test(text))score-=20
 qualityCache.set(r,{day,blocks,value:score})
 return score
}
function qualityPick(rows){
 if(rows.length===1)return rows[0]
 const ranked=rows.map(row=>({row,score:qualityScore(row)})).sort((a,b)=>b.score-a.score)
 const best=ranked[0].score
 // Reserve a small part of the draw for active projects outside the
 // leaders, provided they have a license and a public site or guide.
 if(rows.length>3&&Math.random()<0.16){
  const since=Date.now()-365*86400000
  const alternatives=ranked.filter(({row:r,score})=>
   score>=Math.max(34,best-26)&&score<best-5&&Date.parse(r.pushed)>=since&&
   r.license&&!/^(?:NOASSERTION|NONE|OTHER)$/i.test(r.license)&&
   (/^https?:\/\//i.test(r.site)||seededGuides.has(L(r.id).replace('/','--'))))
  if(alternatives.length)return alternatives[Math.floor(Math.random()*alternatives.length)].row
 }
 // Weight a changing shortlist instead of replaying a fixed top chart.
 const pool=ranked.slice(0,Math.max(3,Math.ceil(Math.sqrt(rows.length)))).filter(x=>best-x.score<=15)
 const weights=pool.map(x=>Math.exp((x.score-best)/8))
 let cursor=Math.random()*weights.reduce((n,v)=>n+v,0)
 for(let i=0;i<pool.length;i++)if((cursor-=weights[i])<=0)return pool[i].row
 return pool[0].row
}
function nextDraw(scope){
 if(plannedDraw?.scope===scope&&!dealtIDs.has(L(plannedDraw.item.id)))return plannedDraw.item
 const [bin]=remainingPool(scope,true)
 if(!bin)return null
 const focused=zone?.name===scope&&zone.focus?bin.rows.filter(zone.focus):[]
 const choices=focused.length?focused:bin.rows
 const item=qualityPick(choices)
 plannedDraw={scope,item}
 return item
}
function waitForProject(kind){
 if(zonePool(walkScope())?.done){toast('这个分区暂时没有新项目了，换个领域试试');return}
 const first=!stream.waiting
 stream.waiting=kind
 if(!panel.open&&first)toast('正在补充新项目，准备好后自动打开')
 refreshStatus();planFill()
}
function randomPick(){
 if(!panel.open||!randomMode)restoreTrail()
 if(panel.open&&!randomMode&&detail&&L(trail.items[trail.cursor]?.id||'')!==L(detail.id)){appendTrail(detail);writeTrail()}
 const forward=trail.items[trail.cursor+1]
 if(forward&&(panel.open||!walkScope()||allFor(walkScope()).some(r=>L(r.id)===L(forward.id)))){walkTo(trail.cursor+1);return}
 const next=nextDraw(walkScope())
 if(!next){waitForProject('draw');return}
 appendTrail(next)
 walkTo(trail.cursor)
}
function trailBar(){
 return '<div class="row trail-bar"><button class="trail-nav" '+act('prev')+' title="退回上一个随机项目">'+ico('ChevronLeft',17)+'<kbd>Q</kbd> 上一个</button>'+
 '<span>'+(pos<browse.length-1?(pos+1)+' / '+browse.length:'已逛 '+dealtIDs.size)+'</span><button class="trail-nav" '+act('next')+' title="继续向前">'+(pos<browse.length-1?'下一个':'随机下一个')+' <kbd>R</kbd>'+ico('ChevronRight',17)+'</button></div>'
}
;
'use strict'
// Built-in areas reuse the normal feed. Narrower interests share the same
// navigation and fetching logic, with a temporary pool of their own.
const areas=new Map()
function area(name,description,aliases,links,topics='',pattern=null,parent='',allowAI=false){
 const [symbol,color]=fields[parent||name]
 const tags=topics?topics.split(' '):[...fields[name].slice(2),...moreTopics[name].split(' ')]
 const terms=[name,...aliases.split(' '),...tags].map(foldInterest)
 areas.set(name,{name,title:name,description,symbol,color,terms:[...new Set(terms)],links:links.split('|'),topics:topics?tags:null,pattern,allowAI})
}
function foldInterest(s){
 return s.normalize('NFKC').toLowerCase().trim().replace(/[._\s-]+/g,' ').replace(/([a-z0-9])([\u3400-\u9fff])/g,'$1 $2').replace(/([\u3400-\u9fff])([a-z0-9])/g,'$1 $2')
}
area('视觉设计','界面设计 · 字体排印 · 图标与配色',
 '设计 設計 视觉 平面 美工 设计师 设计系统 设计素材 海报 网页设计 平面设计 字体 矢量 插画 图标 配色 界面 交互设计 design designer typography ui ux figma sheji',
 '艺术创作|绘画工具|创意编程|摄影影像')
area('音乐声音','编曲 · 录音 · 合成器与播放器',
 '音乐 音樂 声音 乐器 乐谱 音频 音效 音乐制作 编曲 作曲 录音 播客 混音 歌曲 钢琴 music sound musician synth piano podcast yinyue',
 '摄影影像|创意编程|游戏互动')
area('摄影影像','相册管理 · 照片后期 · 视频剪辑',
 '摄影 攝影 照片 拍照 摄像 相册 摄影师 相机 暗房 图片 图像 照相 后期 视频 剪辑 影像 滤镜 摄影摄像 摄影后期 影视 录屏 电影 photo photos photograph photographer camera video film sheying',
 '照片后期|艺术创作|视觉设计|音乐声音')
area('游戏互动','独立游戏 · 桌游 · 游戏引擎',
 '游戏 遊戲 游戏开发 游戏制作 独立游戏 手游 桌游 互动 棋牌 休闲 模拟器 game games gaming unity godot youxi',
 '像素艺术|创意编程|音乐声音')
area('科学自然','天文 · 地理 · 数学与数据可视化',
 '科学 科研 研究 自然 科普 地理 物理 化学 数学 地图 地球 气候 天气 可视化 数据可视化 生物 science research math physics geography gis visualization',
 '天文星空|机器人|阅读学习|创意编程')
area('阅读学习','外语学习 · 电子书 · 知识与课程',
 '学习 學習 阅读 读书 书籍 教育 教学 语言 英语 英文 外语 翻译 背单词 电子书 词典 论文 课程 教程 单词 学英语 learn learning education english read reading ebook books book study xuexi',
 '科学自然|生活效率|开发工具')
area('创意编程','交互图形 · 动画 · 3D 创作',
 '创意 编程艺术 交互艺术 动画 动效 三维 建模 图形学 图形 渲染 可视化 3d creative coding generative animation blender threejs shader',
 '生成艺术|艺术创作|视觉设计|游戏互动')
area('生活效率','笔记 · 时间管理 · 个人工具',
 '生活 效率 生产力 日常 办公 实用 自托管 管理 笔记 文档 日历 待办 记账 食谱 菜谱 美食 烹饪 写作 自动化 知识管理 productivity notes todo personal workflow writing',
 '阅读学习|开发工具|摄影影像')
area('开发工具','代码编辑 · 终端 · 调试与构建',
 '开发 开发者 工具 编程 程序员 代码 程序 软件 前端 后端 数据库 编辑器 命令行 终端 运维 测试 dev developer development programming code tools editor terminal git',
 '创意编程|生活效率|AI 专区')
area('AI 专区','大语言模型 · 机器学习 · 智能体',
 'ai a-i ai专区 人工智能 智能 智能体 智慧 大模型 大语言模型 机器学习 深度学习 模型 神经网络 生成式 生成式人工智能 计算机视觉 自然语言处理 ai工具 gpt chatgpt openai claude agent agents aigc ml llms llm mcp deepseek ollama transformers',
 'AI 绘画|机器人|开发工具|科学自然')
area('艺术创作','数字绘画 · 插画 · 像素与生成艺术',
 '艺术 藝術 美术 艺术家 创作 艺术设计 数字艺术 视觉艺术 艺术创作 art arts artist artwork digital-art yishu',
 '绘画工具|像素艺术|生成艺术|视觉设计',
 'digital-art generative-art drawing pixel-art creative-coding painting art illustration vector-graphics',
 /绘画|画板|插画|像素画|艺术|绘图|矢量图|\b(?:art|artists?|paint(?:ing)?|illustration|drawing|sketching|creative coding|vector graphics|krita|aseprite|inkscape|graphite|openframeworks|processing4|p5\.js|paper\.js|blender)\b/i,'视觉设计')
area('绘画工具','数位画板 · 笔刷 · 矢量绘图',
 '绘画 绘制 画图 画笔 画板 画画 画 手绘 素描 涂鸦 油画 数字绘画 绘图 插画 painting drawing paint sketch illustration',
 '艺术创作|像素艺术|生成艺术|视觉设计',
 'drawing painting digital-painting illustration vector-graphics sketching',
 /画板|绘图|绘画|插画|矢量图|\b(?:paint(?:ing)?|illustration|drawing|sketching|krita|aseprite|inkscape|graphite|excalidraw|tldraw|paper\.js)\b/i,'视觉设计')
area('像素艺术','像素画 · 精灵图 · 复古游戏素材',
 '像素 像素风 像素画 pixel pixelart pixel-art sprites',
 '艺术创作|绘画工具|游戏互动',
 'pixel-art pixel-editor pixelart sprite-editor spritesheet',
 /像素画|像素艺术|\b(?:aseprite|pixel[ -]?art|sprite editor)\b/i,'视觉设计')
area('生成艺术','用代码创作图案、动画与互动作品',
 '生成艺术 算法艺术 代码艺术 生成式艺术 generative-art generativeart p5js',
 '艺术创作|创意编程|绘画工具',
 'generative-art creative-coding generative-design fractals p5js',
 /生成艺术|创意编程|\b(?:generative art|creative coding|p5\.js|processing4|openframeworks|paper\.js|fractals?)\b/i,'创意编程')
area('照片后期','RAW 处理 · 照片编辑 · 色彩调整',
 '照片处理 照片编辑 修图 后期处理 图片编辑 照片后期 修片 调色 photo-editing photo-editor raw darkroom',
 '摄影影像|视觉设计|绘画工具',
 'photo-editing photo-editor raw-image-processing image-editor photography',
 /照片|修图|暗房|\b(?:photo editing|photo editor|rawtherapee|darktable|photography|raw images?)\b/i,'摄影影像')
area('AI 绘画','文生图 · 图像生成 · 创作工作流',
 'ai绘画 ai画画 ai作画 ai绘图 ai生图 人工智能绘画 图像生成 文生图 生图 扩散模型 diffusion ai-art stable-diffusion comfyui text-to-image',
 'AI 专区|艺术创作|绘画工具',
 'text-to-image stable-diffusion comfyui image-generation ai-art',
 /文生图|图像生成|AI 绘画|\b(?:text.to.image|stable.diffusion|comfyui|image.generation|ai.art)\b/i,'AI 专区',true)
area('天文星空','观星 · 星图 · 宇宙与行星模拟',
 '天文 天文学 天体 星空 观星 天文摄影 宇宙 星球 太空 星图 星座 航天 astronomy astrophysics space planetarium stars',
 '科学自然|摄影影像|阅读学习',
 'astronomy astrophysics planetarium space sky-map astrophotography',
 /天文|星空|星图|宇宙|\b(?:astronomy|stellar|planetarium|stellarium|celestia|kstars|openspace|astrophysics)\b/i,'科学自然')
area('机器人','机器人控制 · 仿真 · 自动化',
 '机器人 机器狗 机械臂 机器人学 robot robots robotics ros',
 '科学自然|AI 专区|开发工具',
 'robotics robot ros2 ros robot-simulation',
 /机器人|机械臂|\b(?:robots?|robotics|ros2)\b/i,'科学自然',true)

// Permit a single typo in longer English words, but never guess a two-letter
// acronym from the middle of a project name such as "mail" or "paint".
function nearTerm(a,b){
 if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1||!/^[a-z]+$/.test(a)||!/^[a-z]+$/.test(b))return false
 if(a.length>b.length)return nearTerm(b,a)
 let i=0
 while(i<a.length&&a[i]===b[i])i++
 if(a.length!==b.length)return a.slice(i)===b.slice(i+1)
 return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
function interestQuery(q){
 return q.length<=42&&/^[\p{L}\p{N}][\p{L}\p{N}\s._+#-]*$/u.test(q)&&!q.includes('..')
}
function findAreas(q){
 if(!interestQuery(q))return []
 const t=foldInterest(q).replace(/^(?:我)?(?:想要|想学|想找|想|要|喜欢)?(?:看看|逛逛|看|逛|找|推荐)?(?:一些)?(?:关于)?/,'')
  .replace(/(?:相关的?|方面的?|方向的?|领域的?|类型的?|类的?|的)?(?:开源)?(?:项目|作品|仓库|分区|专区|领域|方向|类|相关)$/,'').trim()
 if(!t)return []
 const ranked=[]
 for(const spec of areas.values()){
  let score=foldInterest(spec.name)===t?110:0
  for(const term of spec.terms){
   if(t===term){score=Math.max(score,100);break}
   if(term.length<2)continue
   const han=/[\u3400-\u9fff]/.test(term)
   if(han?t.includes(term):(' '+t+' ').includes(' '+term+' '))score=Math.max(score,65+Math.min(term.length,10))
   else if(t.length>=(han?1:3)&&term.startsWith(t))score=Math.max(score,44)
   else if(t.length>=2&&han&&term.includes(t))score=Math.max(score,38)
   else if(score<80&&nearTerm(t,term))score=80
  }
  if(score)ranked.push({spec,score})
 }
 ranked.sort((a,b)=>b.score-a.score)
 const best=ranked[0]
 if(best?.score>=80){
  // A confident match gets closely related suggestions, not accidental
  // prefixes such as "art" in "artificial intelligence".
  const related=ranked.filter(({score})=>score>=65)
  const links=best.spec.links.filter(k=>!related.some(x=>x.spec.name===k))
  const count=best.spec.name==='艺术创作'?3:2
  return related.concat(links.map(k=>({spec:areas.get(k),score:0}))).slice(0,count)
 }
 return ranked.slice(0,2)
}
let zone=null
const activeZone=()=>inMix()&&zone
const zonePool=g=>zone?.name===g?zone.pool:null
function customArea(q){
 return {name:'关键词分区',title:q,description:'按关键词浏览 GitHub 项目',symbol:'Compass',color:'#bca2ff',links:[],keyword:q,
  topics:[],allowAI:aiTest.test(q),pattern:null}
}
function topicFocus(name,q){
 if(name==='艺术创作'||name==='绘画工具'||name==='像素艺术'){
  return row=>/绘画|插画|画板|像素画|数字艺术|艺术创作|\b(?:painting|drawing app|artwork|artists?|illustrations?|digital.art|pixel.art.editor|krita|aseprite|inkscape|graphite|pixelorama|libresprite|piskel|pixieditor|blender|p5\.js|processing4|openframeworks|paper\.js)\b/i.test([row.id,row.raw,row.desc].join(' '))
 }
 if(name!=='摄影影像')return null
 const video=/视频|剪辑|影[视片]|电影|录屏|video|film/i.test(q)
 const pattern=video?/视频|剪辑|电影|录屏|影视|video|movie|film|media server/i:/摄影|照片|相册|相机|暗房|修图|photo|camera|darktable|rawtherapee|image.edit/i
 return row=>pattern.test([row.id,row.raw,row.desc,...row.topics||[]].join(' '))
}
function areaExamples(spec,q){
 const focus=topicFocus(spec.name,q)
 if(spec.topics&&!focus)return localZoneRows(spec,3)
 const candidates=spec.topics?localZoneRows(spec):allFor(spec.name)
 const relevant=focus?candidates.filter(focus):match(candidates,q,3)
 return unique([...relevant,...candidates]).slice(0,3)
}
function localZoneRows(spec,limit=Infinity){
 const term=spec.keyword&&foldInterest(spec.keyword)
 const rows=[]
 for(const r of fullList()){
  const content=[r.id,r.title,r.desc,r.raw,...r.topics||[]].join(' ')
   .replace(/\bstate[ -]of[ -]the[ -]art\b|:art:|\b(?:diagram|graph|chart|circuit) drawing\b/gi,' ')
  if((spec.name==='艺术创作'||spec.name==='绘画工具')&&/\b(?:wireframes?|chord[- ]diagram|music-notation)\b/i.test(content))continue
  if(!spec.allowAI&&aiTest.test(content))continue
  if(spec.pattern?spec.pattern.test(content):foldInterest(content).includes(term)){
   rows.push({...r,group:spec.name,gain:null})
   if(rows.length===limit)break
  }
 }
 return rows
}
function openArea(name,keyword=''){
 const spec=areas.get(name)||(interestQuery(keyword)?customArea(keyword):null)
 if(!spec)return
 zone?.pool?.controller.abort()
 const pool=spec.topics?{rows:localZoneRows(spec),turn:0,at:0,cursors:Object.create(null),spec,empty:0,done:false,controller:new AbortController()}:null
 zone={...spec,pool,focus:topicFocus(spec.name,search.value)}
 field=spec.name;pref.feed='mix';lang='';group=''
 plannedDraw=null;resetDeck()
 move('home')
}
function leaveArea(){
 if(zone){zone.pool?.controller.abort();zone=null;field='';plannedDraw=null;resetDeck()}
 move('home')
}
function areaIcon(spec,size=18){
 return '<span class="area-icon" style="--accent:'+spec.color+'">'+ico(spec.symbol,size)+'</span>'
}
function areaButton(spec,primary=false){
 const action=spec.keyword?act('keyword',spec.keyword):act('area',spec.name)
 return '<button class="area-option'+(primary?' primary-area':'')+'" '+action+'>'+areaIcon(spec)+
  '<span class="who"><b class="title">'+(spec.keyword?'逛「'+e(spec.title)+'」分区':e(spec.title))+'</b><span>'+e(spec.description)+'</span></span>'+
  (primary?'<kbd>↵</kbd>':ico('ChevronRight',16))+'</button>'
}
function areaChips(names){
 return names.map(name=>{
  const spec=areas.get(name)
  return '<button class="area-link" '+act('area',name)+' style="--accent:'+spec.color+'">'+ico(spec.symbol,15)+e(name)+'</button>'
 }).join('')
}
function zoneHeader(head,bar){
 head.innerHTML='<div class="zone-head">'+areaIcon(zone,26)+'<div><h1>'+e(zone.title)+'</h1><p>'+e(zone.description)+'</p></div>'+
  '<button class="small-btn" '+act('home')+'>'+ico('ArrowLeft',16)+'全部领域</button></div>'
 bar.innerHTML='<div class="area-chips">'+(zone.links.length?areaChips(zone.links):
  '<button class="area-link" '+act('refine')+'>'+ico('Search',15)+'换个关键词</button>')+'</div>'+
  '<div class="controls">'+streamBadge()+'<button class="small-btn" '+act('reshuffle')+'>'+ico('Shuffle',16)+'换一批</button><div class="sep"></div>'+modeTabs()+'</div>'
}
function renderAreaEmpty(pool){
 if(pref.unread&&pool.rows.length)cards.innerHTML=empty('EyeOff','这些项目你已经看过了','可以关闭「只看没逛过的」，再看看这个分区。','show-all','显示全部')
 else if(pool.done)cards.innerHTML=empty('SearchX','暂时没有匹配的项目','试试更短的关键词，或者换一个英文名称。','refine','换个关键词')
 else if(stream.error)cards.innerHTML=empty('Info',stream.error==='limit'?'GitHub 暂时限流':'暂时连不上 GitHub','恢复后会自动补充这个分区。','home','先逛其他领域')
 else cards.innerHTML='<div class="loading"><span class="spin">'+ico('Loader',24)+'</span>正在为「'+e(zone.title)+'」找项目…</div>'
}
;
'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ico=(n,z=18)=>'<svg class="i" aria-hidden="true" width="'+z+'" height="'+z+'" '+(n==='Github'?'viewBox="0 0 16 16" fill="currentColor"':'viewBox="0 0 24 24" stroke-width="1.85" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"')+'>'+icons[n]+'</svg>'
const act=(a,v='')=>'data-a="'+a+'" data-v="'+e(v)+'"'
const icon=(a,n,title,v='',z=18,cls='')=>'<button class="icon '+cls+'" '+act(a,v)+' aria-label="'+e(title)+'" title="'+e(title)+'">'+ico(n,z)+'</button>'
const keycap=k=>'<kbd class="keycap" aria-hidden="true">'+e(k)+'</kbd>'
function panelKey(action,symbol,title,key){
 const arrow=ico(symbol)
 return '<button class="icon panel-key" '+act(action)+' aria-label="'+title+'" aria-keyshortcuts="'+(key==='Esc'?'Escape':key)+'" title="'+title+' ('+key+')">'+
  (action==='prev'?arrow+keycap(key):keycap(key)+arrow)+'</button>'
}
const url=r=>'https://github.com/'+r.id
const external=(u,body,cls='',extra='')=>'<a target="_blank" rel="noopener noreferrer" href="'+e(u)+'" class="'+cls+'" '+extra+'>'+body+'</a>'
function safeSite(u){try{let v=new URL(u);if(/^https?:$/.test(v.protocol)&&!v.username&&!v.password)return v.href}catch{}return ''}
const fmt=n=>Number(n).toLocaleString('en-US')
const short=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'m':n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':fmt(n)
const two=n=>String(n).padStart(2,'0'), stamp=d=>two(d.getMonth()+1)+' 月 '+two(d.getDate())+' 日'
const timeStamp=t=>{const d=new Date(t),now=new Date();return (d.toDateString()===now.toDateString()?'今天 ':((d.getFullYear()!==now.getFullYear()?d.getFullYear()+'-':'')+two(d.getMonth()+1)+'-'+two(d.getDate())+' '))+two(d.getHours())+':'+two(d.getMinutes())}
const unique=rs=>{const keys=new Set;return rs.filter(r=>{const k=r.id.toLowerCase();if(keys.has(k))return false;keys.add(k);return true})}
const colors={JavaScript:'#f1e05a',TypeScript:'#438cf1',Python:'#4b9bd1',Rust:'#e7ad91',Go:'#00b8d4',Java:'#c98a55','C++':'#f34b7d',C:'#8b8b8b','C#':'#52b54f',Dart:'#19b5ab',HTML:'#ef653c',Kotlin:'#aa7af6',Shell:'#89e051',PHP:'#8187bf',Vue:'#41b883',Lua:'#7676ea',Ruby:'#d84c58','Jupyter Notebook':'#da5b0b',Swift:'#f05138',Clojure:'#68b963'}
const dot=r=>'<i class="ldot" style="--dot:'+(colors[r.lang]||(/^#[a-fA-F0-9]{6}$/.test(r.color)?r.color:'#979cad'))+'"></i>'
const navs={home:['Compass','发现'],saved:['Bookmark','收藏夹'],words:['BookA','生词本'],history:['History','足迹']}
const tabs={mix:['Layers','多元发现'],trends:['Flame','热门趋势'],fresh:['Rocket','近期新星'],zh:['Languages','中文项目'],collection:['Gem','宝藏库']}
const periods={daily:'今日',weekly:'本周',monthly:'本月'}
const defaults={feed:'mix',period:'daily',theme:'dark',mode:'grid',motion:true,english:false,keepHistory:true}
let page='home',db,lib,pref,filter='',lang='',group='',sort='recent',dateKey='',features=[],slide=0,shown=[],browse=[],pos=0,detail=null
let batch='',busy=false,error='',seq=0,results=null,query='',searchPage=1,toastTimer,saveQueue=Promise.resolve(),previewGen=0
let chosen=-1,unread=false,randomMode=false,transCache=new Map(),transPending=new Map()
const hero=$('#hero'),cards=$('#cards'),panel=$('#panel'),modal=$('#modal'),menu=$('#menu'),search=$('#search'),suggest=$('#suggest')
const L=id=>id.toLowerCase()
let savedRows,savedIndex
function saved(id){
 if(savedRows!==lib.saved){
  savedRows=lib.saved
  savedIndex=new Map(savedRows.map(row=>[L(row.id),row]))
 }
 return savedIndex.get(L(id))
}
const key=()=>pref.feed==='trends'?pref.period:pref.feed
const activeKey=()=>key()+(lang?'|'+lang:'')
const fullList=()=>unique([...db.collection,...liveRows(),...(zone?.pool?.rows||[]),...Object.values(db.feeds).flatMap(f=>f.items),...lib.saved,...lib.history,...(results?.items||[])])
const record=id=>detail?.id===id?detail:shown.find(r=>r.id===id)||features.find(r=>r.id===id)||fullList().find(r=>r.id===id)
const label=r=>r.title||r.id.split('/')[1]
const summary=r=>(pref.english?r.raw:localizedDescription(r))||r.desc||r.raw||'作者暂未填写简介，打开查看项目说明。'
function toast(msg){
 const root=panel.open?panel:modal.open?modal:document.body
 const t=root.querySelector(':scope > .toast')||Object.assign(document.createElement('div'),{className:'toast'})
 if(!t.isConnected){t.setAttribute('role','status');root.append(t)}
 t.textContent=msg;t.hidden=false;clearTimeout(t.timer);t.timer=setTimeout(()=>t.hidden=true,2400)
}
async function api(path,body,ms=26000,signal=null){
 const deadline=AbortSignal.timeout(ms)
 const opts={signal:signal?AbortSignal.any([deadline,signal]):deadline}
 if(body)Object.assign(opts,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 if(path==='library'&&opts.body&&new Blob([opts.body]).size<48000)opts.keepalive=true
 const r=await fetch('/api/'+path,opts),v=await r.json()
 if(!r.ok)throw new Error(v.error||'network')
 return v
}
// Preserve ordering with note, preference, and bookmark writes. Coalesce adjacent
// views only. The server acknowledges them without sending the whole library.
let viewBatch=null
function queueView(row){
 if(viewBatch&&viewBatch.rows.length<32){
  viewBatch.rows.push(row)
  return saveQueue
 }
 const batch={rows:[row]}
 let release
 const ready=new Promise(resolve=>{release=resolve})
 const timer=setTimeout(release,32)
 batch.flush=()=>{clearTimeout(timer);release()}
 viewBatch=batch
 saveQueue=saveQueue.then(async()=>{
  await ready
  if(viewBatch===batch)viewBatch=null
  const {rows}=batch
  const response=await api('library',{op:'views',rows})
  if(Array.isArray(response.history)){lib=response;return true}
  const seen=new Set()
  const entries=[]
  for(let i=rows.length-1;i>=0;i--){
   const id=L(rows[i].id)
   if(!seen.has(id)){seen.add(id);entries.push({...rows[i],time:response.at})}
  }
  lib.history=entries.concat(lib.history.filter(r=>!seen.has(L(r.id)))).slice(0,250)
  return true
 }).catch(()=>{toast('足迹保存失败，请重新打开逛逛 GitHub');return false})
 return saveQueue
}
function persist(op,values={}){
 if(op==='view')return queueView(values.row)
 viewBatch?.flush()
 viewBatch=null
 const body={op,...values}
 saveQueue=saveQueue.then(async()=>{
  lib=await api('library',body)
  return true
 }).catch(()=>{toast('写入失败，请重新打开逛逛 GitHub');return false})
 return saveQueue
}
function prefs(p){
 Object.assign(pref,p);applyTheme()
 return persist('prefs',{prefs:p})
}
function applyTheme(){
 document.documentElement.dataset.theme=pref.theme
 document.documentElement.classList.toggle('still',!pref.motion)
}
const observer=new IntersectionObserver(entries=>entries.forEach(async ent=>{
 if(!ent.isIntersecting)return
 const node=ent.target
 observer.unobserve(node)
 const r=shown.find(r=>r.id===node.dataset.summary)
 if(!r||pref.english||!needTranslation(r))return
 const translated=await translateDescription(r,node,1)
 if(!pref.english&&node.isConnected)node.textContent=translated
}),{rootMargin:'180px'})
function avatar(r){
 const owner=r.id.split('/')[0]
 const local=catalogIDs.has(r.id)
 return '<span class="avatar" aria-hidden="true">'+e(owner[0].toUpperCase())+'<img alt="" decoding="async" '+(local?'loading="lazy" src':'class="pending" data-src')+'="/avatar/'+encodeURIComponent(owner)+'"></span>'
}
function mark(r,heroButton=false,inPanel=false){
 const is=!!saved(r.id),text=is?'取消收藏':'收藏到本地'
 const shortcut=inPanel?' aria-keyshortcuts="S"':''
 return '<button class="'+(heroButton?'secondary':'icon bm')+(is?' saved':'')+'" '+act('save',r.id)+' aria-label="'+text+' '+e(label(r))+'" aria-pressed="'+is+'" title="'+text+(inPanel?' (S)':'')+'"'+shortcut+'>'+ico('Bookmark',heroButton?17:20)+(inPanel?keycap('S'):'')+(heroButton?(is?'已收藏':'收藏'):'')+'</button>'
}
function navbar(){
 $('#nav').innerHTML=Object.entries(navs).map(([k,[n,t]])=>'<button '+act('nav',k)+(page===k?' class="on" aria-current="page"':'')+'>'+ico(n,18)+t+'</button>').join('')
}
function picks(){
 const d=new Date(),idx=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,13))/86400000)
 dateKey=d.toDateString()
 features=fieldPicks()
 slide=0
}
function banner(animate=false){
 hero.hidden=page!=='home'||!!activeZone()
 if(hero.hidden)return
 const r=features[slide],d=new Date()
 hero.innerHTML='<div class="feature '+(animate?'appear':'')+'"><div class="kicker"><strong>'+ico('Sparkles',17)+'今日精选</strong><i></i>'+stamp(d)+'&nbsp; 星期'+'日一二三四五六'[d.getDay()]+'</div>'+
 '<h1 class="'+(label(r).length>16?'long':'')+'">'+e(label(r))+'</h1><p>'+e(r.desc)+'</p>'+
 '<div class="cta"><button class="primary" '+act('feature')+'>查看项目 '+ico('ArrowRight',17)+'</button>'+mark(r,true)+'</div></div>'+
 '<div class="pages">'+icon('slide','ChevronLeft','上一项',-1,17)+'<div class="dots">'+features.map((o,i)=>'<button '+act('dot',i)+' aria-label="'+e(label(o))+'" class="'+(i===slide?'on':'')+'"></button>').join('')+'</div>'+icon('slide','ChevronRight','下一项',1,17)+'</div>'+
 [[27,14],[42,32],[52,11],[63,78],[91,72],[78,17]].map(([x,y],i)=>'<i class="glow" style="left:'+x+'%;top:'+y+'%;animation-delay:-'+i*1.7+'s"></i>').join('')
}
function menus(name,n,t,on=false){
 return '<button class="select '+(on?'active':'')+'" '+act('menu',name)+' aria-haspopup="true" aria-expanded="false" aria-label="'+e(t)+'">'+(n?ico(n,16):'')+e(t)+ico('ChevronDown',14)+'</button>'
}
function modeTabs(){
 return '<div class="options">'+['grid','list'].map((m,i)=>icon('mode',i?'List':'LayoutGrid',i?'列表视图':'卡片视图',m,17,pref.mode===m?'on':'')).join('')+'</div>'
}
function toolbar(){
 const bar=$('#toolbar'),head=$('#headline')
 head.innerHTML=''
 bar.hidden=false
 if(activeZone())return zoneHeader(head,bar)
 if(page==='home'){
  const libtab=pref.feed==='collection',mixed=pref.feed==='mix'
  bar.innerHTML='<div class="tabs">'+Object.entries(tabs).map(([k,[n,t]])=>'<button '+act('tab',k)+' class="tab '+(k===pref.feed?'on':'')+'" aria-pressed="'+(k===pref.feed)+'">'+ico(n,19)+t+'</button>').join('')+'</div>'+
  '<div class="controls">'+(pref.feed==='trends'?menus('period','CalendarDays',periods[pref.period]):'')+
  (mixed?streamBadge()+'<button class="small-btn" '+act('reshuffle')+'>'+ico('Shuffle',16)+'换一批</button>':libtab?menus('group' ,'SlidersHorizontal',group||'全部分类',!!group):menus('lang','CodeXml',lang||'全部语言',!!lang))+
  (mixed?'':libtab?icon('shuffle','Shuffle','打乱顺序'):icon('refresh','RefreshCw','刷新当前榜单','',17,busy?'spin':''))+
  '<div class="sep"></div>'+modeTabs()+'</div>'
 }else if(page==='search'){
  head.innerHTML='<div class="head"><div class="row">'+icon('home','ArrowLeft','返回发现')+'<h1>搜索结果</h1></div>'+modeTabs()+'</div>'
  bar.innerHTML='<div class="head-sub">“'+e(query)+'” · '+(busy?'正在搜索 GitHub…':(results?.local?'本地匹配 ':'已找到 ')+shown.length+' 个项目')+'</div>'+external('https://github.com/search?type=repositories&q='+encodeURIComponent(query),'在 GitHub 搜索 '+ico('ArrowUpRight',16),'text-btn')
  const nearby=findAreas(query).map(x=>x.spec.name)
  const custom=interestQuery(query)&&!nearby.length?'<button class="area-link" '+act('keyword',query)+'>'+ico('Compass',15)+'按这个关键词逛</button>':''
  if(nearby.length||custom)head.insertAdjacentHTML('beforeend','<div class="area-chips search-areas"><span>相关分区</span>'+areaChips(nearby)+custom+'</div>')
 }else{
  const savedTab=page==='saved',n=lib[page].length
  head.innerHTML='<div class="head"><h1>'+ico(navs[page][0],25)+(savedTab?'我的收藏':'浏览足迹')+'<span>'+n+'</span></h1><div class="row">'+(savedTab?'<button class="small-btn" '+act('import')+'>'+ico('Upload',16)+'导入</button><button class="small-btn" '+act('export')+'>'+ico('Download',16)+'导出</button>':(n?'<button class="small-btn" '+act('clear')+'>'+ico('Trash2',16)+'清空足迹</button>':''))+'</div></div>'
  bar.innerHTML='<label class="filterbox">'+ico('Search',16)+'<input id="filter" autocomplete="off" placeholder="筛选'+(savedTab?'收藏、笔记':'浏览足迹')+'" value="'+e(filter)+'"></label><div class="controls">'+(savedTab?menus('sort','ArrowDownUp',sort==='recent'?'最近收藏':'星标最多'):'')+modeTabs()+'</div>'
 }
}
function stats(r,more=true){
 const langPart=r.lang?'<span class="stat lang">'+dot(r)+'<span>'+e(r.lang)+'</span></span>':''
 const stars=r.stars!=null?'<span class="stat stars" title="'+fmt(r.stars)+' 个星标">'+ico('Star',15)+short(r.stars)+'</span>':''
 const forks=r.forks!=null?'<span class="stat" title="'+fmt(r.forks)+' 次派生">'+ico('GitFork',15)+short(r.forks)+'</span>':''
 let extra=''
 if(more){
  if(page==='history')extra='<span class="meta-end">'+timeStamp(r.time)+'</span>'
  else if(page==='home'&&r.gain!=null)extra='<span class="stat gain" title="'+(pref.feed==='zh'?'本周':periods[pref.period])+'新增 '+fmt(r.gain)+' 个星标">'+ico('TrendingUp',16)+'+'+fmt(r.gain)+'</span>'
  else if(r.group)extra=fieldBadge(r.group)
  else if(page==='home'&&r.created)extra='<span class="meta-end">'+e(r.created.slice(5))+' 创建</span>'
 }
 return '<div class="metadata">'+langPart+stars+forks+extra+'</div>'
}
function project(r){
 const name=r.id.split('/')[1],owner=r.id.split('/')[0]
 return '<article class="card" '+act('open',r.id)+' title="'+e(r.id)+'"><div class="by">'+avatar(r)+'<div class="who"><button class="title" '+act('open',r.id)+'>'+e(name)+'</button><span>'+e(owner)+'</span></div>'+mark(r)+'</div>'+
 '<p class="desc" data-summary="'+e(r.id)+'">'+e(summary(r))+'</p>'+
 (page==='saved'&&r.note?'<p class="note-mini">'+e(r.note)+'</p>':'')+stats(r)+'</article>'
}
function empty(n,t,body='',a='',label=''){
 return '<div class="empty">'+ico(n,39)+'<h3>'+e(t)+'</h3>'+(body?'<p>'+e(body)+'</p>':'')+(a?'<button '+act(a)+' class="secondary">'+e(label)+'</button>':'')+'</div>'
}
function match(rs,q,limit=Infinity){
 const words=q.trim().toLowerCase().split(/\s+/).filter(Boolean)
 if(!words.length)return rs.slice(0,limit)
 const matches=[]
 for(const r of rs){
  const content=[r.id,r.lang,r.desc,r.raw,r.translation,r.note,r.group,r.title,...r.topics||[]].join(' ').toLowerCase()
  if(words.every(w=>content.includes(w)))matches.push(r)
  if(matches.length>=limit)break
 }
 return matches
}
function listing(){
 if(page==='home'){
  if(pref.feed==='mix')shown=mixedDeck()
  else if(pref.feed==='collection')shown=db.collection.filter(r=>!group||group===r.group)
  else shown=db.feeds[activeKey()]?.items||[]
  if(pref.unread){
   const seen=new Set(lib.history.map(x=>L(x.id)))
   const oldCount=shown.length
   shown=shown.filter(r=>!seen.has(L(r.id)))
   unread=oldCount-shown.length
  }else unread=0
 }else if(page==='search')shown=results?.items||[]
 else{
  shown=match(lib[page],filter)
  if(page==='saved'&&sort==='stars')shown.sort((a,b)=>(b.stars||0)-(a.stars||0))
 }
}
function redraw(partial=false){
 endWatch.disconnect();imageWatch.disconnect();visibleAvatars.clear()
 if(!partial)fieldBar()
 if(page==='words'){renderWords(partial);return}
 wordEnd.disconnect()
 visibleWords=[]
 wordLimit=0
 listing()
 if(!partial){navbar();banner();toolbar()}
 const status=$('#status'),footer=$('#foot'),data=db.feeds[activeKey()]
 status.innerHTML='';footer.innerHTML=''
 if(error)status.innerHTML='<div class="banner">'+ico('Info',17)+e(error)+'<button '+act('retry')+'>重试</button></div>'
 if(page==='home'&&pref.unread&&unread)status.innerHTML+='<div class="banner">'+ico('EyeOff',16)+'已隐藏 '+unread+' 个看过的项目<button '+act('show-all')+'>显示全部</button></div>'
 cards.className='grid '+(pref.mode==='list'?'list':'')
 observer.disconnect()
 cards.innerHTML=shown.map(project).join('')
 if(!shown.length){
  if(inMix())cards.innerHTML='<div class="loading">正在准备更多'+e(field)+'项目…</div>'
  else if(busy)cards.innerHTML='<div class="loading"><span class="spin">'+ico('Loader',26)+'</span>正在从 GitHub 获取项目…</div>'
  else if(page==='home'&&unread)cards.innerHTML=empty('CheckCheck','这一页已经逛完了','可以换个榜单，或随机探索其他作品。','random','随便逛逛')
  else if(page==='search'||filter)cards.innerHTML=empty('SearchX','没有找到匹配的项目','换一个关键词，或试试作者名和项目名。')
  else if(page==='saved')cards.innerHTML=empty('Bookmark','这里可以留住喜欢的项目','点一下项目右上角的书签，就能收藏并记下想法。','home','去发现项目')
  else if(page==='history')cards.innerHTML=empty('History',pref.keepHistory?'还没有浏览记录':'已暂停记录足迹',pref.keepHistory?'看过的项目会按时间排在这里。':'你可以在设置中重新开启。',pref.keepHistory?'home':'settings',pref.keepHistory?'去逛逛':'打开设置')
  else cards.innerHTML=empty('Telescope','暂时没有项目','试试其他时间范围或语言。','reset','重置筛选')
 }
 watchImages(cards)
 $$('[data-summary]').forEach(node=>observer.observe(node))
 if(page==='home'){
  if(pref.feed==='mix')mixFooter()
  else if(pref.feed==='collection')footer.innerHTML='手选作品 · '+shown.length+' 个项目 · 数据采集于 '+stamp(new Date(db.collection[0].at*1000))
  else if(data){
   const source=key()==='fresh'?'GitHub Search · 近 7 天创建':key()==='zh'?'GitHub Trending · 本周中文项目':'GitHub Trending'
   footer.innerHTML=external(data.link,source+' '+ico('ArrowUpRight',14))+'<span>·</span>'+timeStamp(data.at*1000)+' 更新<span>·</span>'+shown.length+' 个项目'
  }
 }else if(page==='search'&&shown.length&&!results?.local&&!busy&&searchPage<10&&results.more){
  footer.innerHTML='<button class="small-btn" '+act('more')+'>加载更多 '+ico('ChevronDown',14)+'</button>'
 }
}
async function loadFeed(force=false){
 const s=++seq
 error='';busy=false
 if(page==='home'&&pref.feed==='mix'){loadMix();return}
 if(page!=='home'||pref.feed==='collection'){redraw();return}
 const k=activeKey(),f=db.feeds[k],now=Date.now()
 if(!force&&f&&!f.partial&&!f.offline&&now-f.at*1000<3600000&&new Date(f.at*1000).toDateString()===dateKey){redraw();return}
 if(lang&&!f&&db.feeds[key()]){
  const base=db.feeds[key()],items=base.items.filter(r=>r.lang===lang)
  if(items.length)db.feeds[k]={...base,at:base.at,items,partial:true}
 }
 busy=true;redraw()
 try{
  const data=await api('feed?'+new URLSearchParams({key:key(),lang,force:force?'1':'0'}))
  db.feeds[k]=data
  if(seq!==s)return
  if(data.offline)error='GitHub 暂时无法连接，当前展示 '+timeStamp(data.at*1000)+' 的缓存。'
  else if(force)toast('已更新 '+data.items.length+' 个项目')
 }catch(err){
  if(seq!==s)return
  error=(err.message==='limit'?'GitHub 请求额度暂时用完。':'暂时无法连接 GitHub。')+(db.feeds[k]?'正在显示本地内容。':'')
 }
 if(seq===s){busy=false;redraw()}
}
function move(target){
 if(!db)return
 stream.waiting='';stream.batch=false;stopAudio();seq++;page=target;busy=false;error='';filter='';results=null;query=''
 clearSearch();closeMenu()
 if(panel.open)panel.close()
 window.scrollTo(0,0)
 if(page==='home')loadFeed()
 else redraw()
}

async function init(){
 try{
  $$('[data-i]').forEach(v=>v.innerHTML=ico(v.dataset.i))
  const readList=name=>fetch('/'+name+'.json').then(r=>r.json()).catch(()=>null)
  const [start,list,first]=await Promise.all([api('start'),readList('catalog'),readList('first')])
  db=start
  lib=db.library
  pref={...defaults,...lib.prefs,feed:'mix'}
  initStudy()
  initializeFields(list,first)
  applyTheme();picks()
  loadFeed()
  if(document.activeElement===search)searchUI()
  setInterval(async()=>{
   try{await api('ping');if(page==='home'&&!document.hidden&&!panel.open)rollover()}catch{}
  },30000)
 }catch(ex){console.error(ex);cards.innerHTML=empty('CircleAlert','本地服务没有响应','请从桌面重新打开逛逛 GitHub。','reload','重新连接')}
}
function rollover(){
 if(new Date().toDateString()!==dateKey){picks();loadFeed()}
 else if(!busy&&pref.feed!=='mix'&&pref.feed!=='collection'&&!error&&Date.now()-((db.feeds[activeKey()]?.at||0)*1000)>=3600000)loadFeed()
}
document.addEventListener('error',ev=>{if(ev.target.matches?.('.avatar img'))ev.target.hidden=true},true)
init()


function closeMenu(){
 menu.hidden=true
 $$('[data-a="menu"]').forEach(b=>b.setAttribute('aria-expanded','false'))
}
function showMenu(btn,k){
 if(!menu.hidden&&menu.dataset.for===k){closeMenu();return}
 closeMenu()
 const options={period:periods,lang:Object.fromEntries(['',...db.languages].map(v=>[v,v||'全部语言'])),group:Object.fromEntries(['',...new Set(db.collection.map(r=>r.group))].map(v=>[v,v||'全部分类'])),sort:{recent:'最近收藏',stars:'星标最多'}}[k]
 const val={period:pref.period,lang,group,sort}[k]
 menu.dataset.for=k
 menu.innerHTML=Object.entries(options).map(([v,t])=>'<button '+act('option',v)+' class="'+(val===v?'on':'')+'">'+(k==='lang'&&v?dot({lang:v}):'')+e(t)+(val===v?'<span class="tick">'+ico('Check',15)+'</span>':'')+'</button>').join('')
 menu.hidden=false;btn.setAttribute('aria-expanded','true')
 const rect=btn.getBoundingClientRect()
 const below=innerHeight-rect.bottom-14,above=rect.top-14,down=below>=Math.min(300,menu.scrollHeight)||below>=above
 menu.style.maxHeight=Math.min(down?below:above,385)+'px'
 menu.style.top=(down?rect.bottom+7:rect.top-7-menu.offsetHeight)+'px'
 menu.style.left=Math.max(9,Math.min(innerWidth-menu.offsetWidth-12,rect.right-menu.offsetWidth))+'px'
 const el=menu.querySelector('.on')
 if(el)menu.scrollTop=Math.max(0,el.offsetTop-65)
}
function choose(v){
 const k=menu.dataset.for
 closeMenu()
 if(k==='sort'){sort=v;redraw();return}
 if(k==='lang')lang=v
 if(k==='group')group=v
 if(k==='period')prefs({period:v})
 loadFeed()
}
function clearSearch(){
 search.value=''
 search.blur()
 searchUI(false)
}
let areaSuggestions=null
function searchUI(open=true){
 const q=search.value.trim()
 $('#box kbd').hidden=!!q;$('.clear').hidden=!q
 suggest.hidden=!open
 search.setAttribute('aria-expanded',String(open))
 search.removeAttribute('aria-activedescendant')
 chosen=-1
 if(!open||!db)return
 const nearby=findAreas(q),direct=nearby[0]?.score>=80
 areaSuggestions=direct?areaExamples(nearby[0].spec,q):null
 const matches=areaSuggestions||(q?match(fullList(),q,nearby.length?3:5):features.slice(0,3))
 const sections=nearby.map(({spec},i)=>areaButton(spec,direct&&i===0))
 if(q&&interestQuery(q)&&!direct&&sections.length<3)sections.push(areaButton(customArea(q)))
 const heading=t=>'<div class="suggest-label" role="presentation">'+t+'</div>'
 suggest.innerHTML=(!q?heading('按领域逛逛')+'<div class="area-chips">'+areaChips(['艺术创作','摄影影像','AI 专区'])+'</div>':
  sections.length?heading('相关分区')+sections.join(''):'')+
 (matches.length?heading(direct?'分区项目':q?'本地项目':'试试这些项目'):'')+
 matches.map(r=>'<button '+act('suggest',r.id)+'>'+avatar(r)+'<span class="who"><b class="title">'+e(r.id)+'</b><span>'+e(summary(r))+'</span></span></button>').join('')+
 (q?'<button class="find" '+act('search')+'>'+ico('Search',16)+'<span>在 GitHub 搜索 “'+e(q)+'”</span><kbd>'+(direct?'Ctrl + Enter':'Enter')+'</kbd></button>':'')
 suggest.querySelector('.suggest-label')?.insertAdjacentHTML('beforeend',
  '<span class="search-keys">'+keycap('↑↓')+'选择 '+keycap('Enter')+'确认 '+keycap('Esc')+'收起</span>')
 suggest.querySelectorAll('button').forEach((el,i)=>{
  el.id='suggestion-'+i;el.tabIndex=-1;el.setAttribute('role','option')
  el.setAttribute('aria-selected','false')
 })
 suggest.scrollTop=0
 watchImages(suggest)
 if(!pref.english)suggest.querySelectorAll('[data-a=suggest] .who>span').forEach((node,i)=>{
  const r=matches[i]
  if(r&&needTranslation(r))translateDescription(r,node,1).then(text=>{
   if(node.isConnected&&!pref.english&&text!==descriptionText(r))node.textContent=text
  })
 })
}
function searchKeys(evt){
 if(evt.isComposing||evt.keyCode===229||!db)return
 const items=$$('#suggest button')
 if(evt.key==='Escape'){search.blur();searchUI(false);evt.stopPropagation();return}
 if(evt.key==='Enter'){
  evt.preventDefault()
  const selected=items[chosen]||suggest.querySelector('.primary-area')
  if(!evt.ctrlKey&&!evt.metaKey&&selected&&!suggest.hidden)selected.click()
  else runSearch(search.value)
 }else if(['ArrowDown','ArrowUp'].includes(evt.key)&&items.length){
  evt.preventDefault()
  chosen=chosen===-1?(evt.key==='ArrowDown'?0:items.length-1):(chosen+(evt.key==='ArrowDown'?1:-1)+items.length)%items.length
  items.forEach((el,i)=>{
   el.classList.toggle('active',i===chosen)
   el.setAttribute('aria-selected',String(i===chosen))
  })
  const find=suggest.querySelector('.find kbd')
  if(find)find.textContent=items[chosen].matches('.find')?'Enter':'Ctrl + Enter'
  search.setAttribute('aria-activedescendant',items[chosen].id)
  items[chosen].scrollIntoView({block:'nearest'})
 }
}
async function runSearch(q,more=false){
 q=q.trim()
 if(!q)return
 const s=++seq
 stream.waiting='';stream.batch=false;search.blur();searchUI(false);page='search';query=q;busy=true;error=''
 if(!more){
  window.scrollTo(0,0)
  searchPage=1
  results={items:match(fullList(),q),local:true}
 }
 redraw()
 const requestPage=more?searchPage+1:1
 try{
  let data
  try{data=await api('search',{q,page:requestPage})}
  catch(ex){
   if(ex.message!=='network'||seq!==s)throw ex
   await new Promise(done=>setTimeout(done,750))
   if(seq!==s)return
   data=await api('search',{q,page:requestPage})
  }
  if(s!==seq)return
  const lookup=new Map(fullList().map(r=>[L(r.id),r]))
  data.items=data.items.map(r=>{
   const hit=lookup.get(L(r.id))
   return hit?.desc&&hit.desc!==hit.raw?{...hit,...r,desc:hit.desc}:r
  })
  searchPage=requestPage
  results={items:unique([...(more?results.items:[]),...data.items]),more:data.items.length>=22}
  if(!results.items.length&&match(fullList(),q).length){results={items:match(fullList(),q),local:true};error='GitHub 没有返回项目，下面显示本地匹配。'}
 }catch(ex){
  if(s!==seq)return
  error=(ex.message==='limit'?'GitHub 搜索次数已达上限，请稍后重试。':'搜索暂时无法连接 GitHub。')+(more?'':'已改为本地搜索。')
 }
 busy=false;redraw()
}
function shuffled(rs){
 const x=[...rs]
 for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}
 return x
}
function openProject(id,rs=shown){
 const r=record(id)
 if(!r)return
 stream.waiting='';followingList=inMix()&&rs===shown
 randomMode=false
 browse=rs.some(x=>x.id===id)?[...rs]:[r]
 pos=Math.max(0,browse.findIndex(x=>x.id===id))
 showProject(r)
}
function step(d){
 if(randomMode){if(d>0)randomPick();else randomBack();return}
 const next=pos+d
 if(followingList&&inMix()&&d>0&&next>=browse.length-3){
  if(shown.length>browse.length)browse=shown
  else appendCards()
  if(next>=browse.length){waitForProject('step');return}
 }
 if(next<0||next>=browse.length)return
 stream.waiting=''
 pos=next;showProject(browse[pos])
}
function panelActions(r){
 return external(url(r),ico('Github',18)+'在 GitHub 打开'+ico('ArrowUpRight',16),'primary')+
 (safeSite(r.site)?external(safeSite(r.site),ico('Globe',16)+'项目主页','secondary','title="'+e(safeSite(r.site))+'"'):'')+
 icon('copy','Link','复制项目链接','',17)+mark(r,false,true)
}
function notes(){
 const v=saved(detail.id)
 $('#notes').innerHTML=v?'<div class="row note-top"><strong>'+ico('PenLine',16)+'收藏笔记</strong><span id="note-state">仅保存在本机</span></div><textarea id="note" rows="2" maxlength="1200" placeholder="为什么收藏？记下之后想试的功能…">'+e(v.note||'')+'</textarea>':''
 $('#notes').hidden=!v
}
function updateDescription(){
 const raw=descriptionText(detail),zh=localizedDescription(detail)
 const btn=$('#show-source')
 $('#project-text').textContent=(showOriginal?raw:zh)||raw||summary(detail)
 btn.hidden=!(zh&&zh!==raw)&&!needTranslation(detail)
 btn.disabled=summaryPending
 btn.textContent=summaryPending?'翻译中…':showOriginal?'显示中文':zh?'查看原文':'重试翻译'
}
async function loadDescription(){
 if(summaryPending||showOriginal||!needTranslation(detail))return
 const r=detail,node=$('#project-text'),source=descriptionText(detail)
 summaryPending=true;updateDescription()
 const result=await translateDescription(r,node,3)
 if(r!==detail||!node.isConnected)return
 summaryPending=false
 if(source!==descriptionText(r)){updateDescription();loadDescription();return}
 if(result!==source&&hasHan(result))r.translation=result
 updateDescription()
}
function renderTopics(){
 $('#topics').innerHTML=(detail.topics||[]).slice(0,6).map(t=>{
  const name=topicLabel(t),label=showOriginal?t:name
  const hint=name===t?t:name+' · '+t
  return '<button '+act('topic',t)+' title="'+e(hint)+'">'+e(label)+'</button>'
 }).join('')
}
function about(){
 const r=detail
 $('#project-stats').innerHTML=stats(r,false)+(r.license&&r.license!=='NOASSERTION'?'<span class="license">'+e(r.license)+'</span>':'')
 $('#project-actions').innerHTML=panelActions(r)
 renderTopics()
 updateDescription()
}
let showOriginal=false,summaryPending=false,readyBlocks=null
async function showProject(r,retry=false){
 cleanupReader();showOriginal=!!pref.english;summaryPending=false;readyBlocks=null
 const g=++previewGen
 detail={...r}
 const name=r.id.split('/')[1],owner=r.id.split('/')[0]
 panel.innerHTML='<div class="paneltop row">'+(randomMode?trailBar():'<div class="row">'+panelKey('prev','ChevronLeft','上一个项目','K')+
 '<span>'+(followingList?'第 '+(pos+1)+' 个':(pos+1)+' / '+browse.length)+'</span>'+panelKey('next','ChevronRight','下一个项目','J')+'</div>')+(randomMode||followingList?streamBadge():'')+panelKey('dismiss','X','关闭','Esc')+'</div>'+
 '<div class="stream-wait" role="status" hidden></div><div class="panelbody"><div class="by">'+avatar(r)+'<div class="who"><span>'+e(owner)+'</span><h2>'+e(name)+'</h2></div></div>'+
 '<p id="project-text"></p><button class="text-btn" id="show-source" '+act('original')+' hidden>查看原文</button><div id="project-stats" class="row"></div><div id="topics"></div>'+
 '<div id="project-actions" class="row"></div>'+
 (r.tip?'<div class="tip"><strong>'+ico('Sparkles',17)+'可以这样玩</strong><p>'+e(r.tip)+'</p></div>':'')+
 '<div id="notes"></div><section class="readme"><div class="readme-bar row"><strong>'+ico('BookOpen',18)+'README</strong><button class="text-btn" id="readme-focus" aria-keyshortcuts="E" '+act('reader-focus')+' hidden>'+focusLabel(false)+'</button></div><div id="reader-controls"></div>'+
 '<div id="preview"><div class="blank"><span class="spin">'+ico('Loader',20)+'</span> 正在读取项目说明…</div></div>'+
 external(url(r)+'#readme','阅读完整 README '+ico('ArrowUpRight',15),'text-btn')+'</section></div>'
 panel.querySelector('[data-a=prev]').disabled=!pos
 panel.querySelector('[data-a=next]').disabled=pos===browse.length-1&&!randomMode&&!followingList
 about();notes()
 if(!panel.open)panel.showModal()
 watchImages(panel);warmNext(g)
 if(randomMode||followingList)refreshStatus()
 if(pref.keepHistory)persist('view',{row:{...r,translation:localizedDescription(r)||undefined}})
 loadDescription()
 const current=()=>g===previewGen&&panel.open
 const intro=setTimeout(()=>{
  if(current()&&r.raw)showReadme([],'loading')
 },85)
 try{
  const info=await readProject(r,current,false,retry)
  if(!current()||!info)return
  let changed=false
  for(const k of ['stars','forks','site','license','topics']){
   if((info[k]||info[k]===0)&&info[k]!==detail[k]){detail[k]=info[k];changed=true}
  }
  if(!detail.raw&&info.raw){detail.raw=info.raw;changed=true;loadDescription()}
  if(changed)about()
  if(studyBlocks.length&&($('#lookup')||playing||!window.getSelection()?.isCollapsed)){
   readyBlocks=info.blocks
   const notice=$('#preview .read-tip')
   if(notice)notice.innerHTML='<button class="text-btn" '+act('preview-ready')+'>README 已就绪，点击阅读</button>'
  }else showReadme(info.blocks)
 }catch(ex){
  if(!current())return
  if(ex instanceof TypeError||ex instanceof ReferenceError)console.warn('README',ex)
  if(r.raw)showReadme([],true)
  else $('#preview').innerHTML='<div class="blank">暂时读不到说明，已保留项目简介。<button '+act('preview-retry')+'>重试</button></div>'
 }finally{clearTimeout(intro)}
}
async function toggleSave(id){
 const r=record(id)
 if(!r)return
 const v=saved(id)
 const row={...r,translation:localizedDescription(r)||undefined}
 if(!await persist(v?'unsave':'save',{row}))return
 toast(v?'已取消收藏':'已存入收藏夹')
 if(panel.open&&detail.id===id){about();notes()}
 if(page==='saved')redraw(true)
 else $$('[data-a=save]').filter(el=>el.dataset.v===id&&!panel.contains(el)).forEach(el=>el.outerHTML=mark(r,hero.contains(el)))
}
let notePending=null
function flushNote(){
 if(!notePending)return saveQueue
 const v=notePending;notePending=null
 return persist('note',v).then(ok=>{if(ok&&!notePending&&detail?.id===v.id&&$('#note-state'))$('#note-state').textContent='笔记已保存'})
}
let noteTimer
function setNote(value){
 notePending={id:detail.id,text:value}
 $('#note-state').textContent='保存中…'
 clearTimeout(noteTimer)
 noteTimer=setTimeout(flushNote,360)
}


function settings(){
 const toggle=(name,title,body)=>'<div class="setting"><div><b>'+title+'</b><p>'+body+'</p></div><button role="switch" aria-label="'+title+'" aria-checked="'+!!pref[name]+'" class="switch" '+act('toggle',name)+'><i></i></button></div>'
 modal.innerHTML='<div class="row dialog-top"><h2>偏好设置</h2>'+icon('closeModal','X','关闭设置')+'</div>'+
 '<div class="setting"><b>外观</b><div class="options">'+['dark','light'].map((t,i)=>'<button class="'+(pref.theme===t?'on':'')+'" '+act('theme',t)+'>'+ico(i?'Sun':'Moon',16)+(i?'浅色':'深色')+'</button>').join('')+'</div></div>'+
 toggle('english','优先显示原文','关闭时使用中文导读，新的英文简介在本机翻译。')+
 toggle('keepHistory','记录浏览足迹','在本机保留最近看过的 250 个项目。')+
 toggle('unread','只看没逛过的','发现页自动隐藏足迹里已看过的项目。')+
 toggle('motion','界面动效','星光闪烁、卡片悬停与面板切换。')+
 '<div class="keyguide"><b>快捷键</b><div>'+
 [['/','搜索'],['↑ ↓','选择建议'],['Enter','确认'],['Ctrl + Enter','直搜 GitHub'],['Q / R','随机浏览后退 / 前进'],['J / K','下一个 / 上一个'],['E','专注阅读'],['S','收藏 / 取消收藏'],['Esc','关闭']].map(([k,t])=>'<span><kbd>'+k+'</kbd>'+t+'</span>').join('')+'</div></div>'+
 '<div class="fine">数据来自 GitHub 公开仓库。榜单每小时按需更新，隐藏部分成人内容、垃圾项目和攻击工具。绿色数字表示所选时段内新增的星标。中文机译仅供参考。收藏和笔记只保存在这台电脑上，不会修改 GitHub 账号。</div>'
 modal.insertAdjacentHTML('beforeend',external('/credits.txt','资源与开源许可 '+ico('ArrowUpRight',13),'text-btn credits'))
 if(!modal.open)modal.showModal()
}
function askClear(){
 modal.innerHTML='<div class="row dialog-top"><h2>清空浏览足迹？</h2>'+icon('closeModal','X','取消')+'</div><p>将删除这台电脑上的 '+lib.history.length+' 条足迹，已收藏的项目和笔记会保留。</p><div class="row confirm"><button class="secondary" '+act('closeModal')+'>取消</button><button class="primary" '+act('confirm')+'>确认清空</button></div>'
 modal.showModal()
}
function download(){
 if(!lib.saved.length){toast('还没有可导出的收藏');return}
 const blob=new Blob([JSON.stringify({app:'GuangGuangGitHub',version:1,saved:lib.saved},null,2)],{type:'application/json'})
 const a=document.createElement('a')
 a.download='逛逛GitHub-收藏-'+new Date().toLocaleDateString('sv-SE')+'.json'
 a.href=URL.createObjectURL(blob);a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
async function importData(f){
 if(!f)return
 try{
  if(f.size>7500000)throw new Error()
  const j=JSON.parse(await f.text())
  if(!Array.isArray(j.saved)||j.app!=='GuangGuangGitHub'||j.saved.length>2000)throw new Error()
  const n=lib.saved.length
  if(await persist('merge',{rows:j.saved})){
   redraw(true);toast('已导入 '+(lib.saved.length-n)+' 个新收藏，已有笔记保持不变')
  }
 }catch{toast('请使用逛逛 GitHub 导出的收藏文件')}
}
function onAction(a,v,btn){
 if(!db&&a!=='reload')return
 if(!['toggle','theme','menu','option'].includes(a))closeMenu()
 if(!['search','suggest'].includes(a))searchUI(false)
 if(panel.open)flushNote()
 switch(a){
 case 'reload':location.reload();break
 case 'home':leaveArea();break
 case 'nav':if(v==='home')leaveArea();else move(v);break
 case 'area':openArea(v);break
 case 'keyword':openArea('',v);break
 case 'refine':search.value=zone?.title||'';search.focus();search.select();break
 case 'tab':if(v!==pref.feed){resetDeck();pref.feed=v;lang='';group='';field='';zone=null;loadFeed()}break
 case 'field':fieldChange(v);break
 case 'reshuffle':newBatch();break
 case 'slide':slide=(slide+Number(v)+features.length)%features.length;banner(true);break
 case 'dot':slide=Number(v);banner(true);break
 case 'feature':openProject(features[slide].id,features);break
 case 'mode':prefs({mode:v});redraw();break
 case 'shuffle':db.collection=shuffled(db.collection);redraw(true);break
 case 'refresh':if(!busy)loadFeed(true);break
 case 'retry':page==='search'?runSearch(query):loadFeed(true);break
 case 'reset':lang='';group='';loadFeed();break
 case 'show-all':prefs({unread:false});redraw(true);break
 case 'original':
  showOriginal=!showOriginal&&!!localizedDescription(detail)
  renderTopics();updateDescription();loadDescription()
  break
 case 'menu':showMenu(btn,v);break
 case 'option':choose(v);break
 case 'settings':settings();break
 case 'theme':prefs({theme:v});settings();break
 case 'toggle':if(v==='keepHistory'&&pref.keepHistory)eraseTrail();prefs({[v]:!pref[v]});settings();redraw(true);break
 case 'top':window.scrollTo({top:0,behavior:pref.motion?'smooth':'instant'});break
 case 'cancel':if(page==='search')move('home');else clearSearch();break
 case 'search':runSearch(search.value);break
 case 'more':if(!busy)runSearch(query,true);break
 case 'suggest':{const rs=areaSuggestions||(search.value.trim()?match(fullList(),search.value):features);clearSearch();openProject(v,rs);break}
 case 'topic':panel.close();search.value='topic:'+v;runSearch(search.value);break
 case 'open':openProject(v);break
 case 'random':randomPick();break
 case 'prev':step(-1);break
 case 'next':step(1);break
 case 'dismiss':panel.close();break
 case 'closeModal':modal.close();break
 case 'save':btn.disabled=true;toggleSave(v).finally(()=>btn.disabled=false);break
 case 'copy':navigator.clipboard.writeText(url(detail)).then(()=>toast('已复制项目链接')).catch(()=>toast('复制失败，请从 GitHub 打开项目'));break
 default:studyAction(a,v,btn);break
 case 'preview-ready':if(readyBlocks){closeLookup();stopAudio();showReadme(readyBlocks);readyBlocks=null}break
 case 'preview-retry':showProject(detail,true);break
 case 'export':download();break
 case 'import':$('#import').click();break
 case 'clear':askClear();break
 case 'confirm':modal.close();eraseTrail();persist('clear').then(ok=>{if(ok){redraw();toast('已清空足迹')}});break
 }
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-a]')
 if(b){onAction(b.dataset.a,b.dataset.v,b);return}
 if(!ev.target.closest('#box'))searchUI(false)
 if(!ev.target.closest('#menu'))closeMenu()
 if(ev.target===panel||ev.target===modal){
  const r=ev.target.getBoundingClientRect()
  if(ev.clientX<r.left||ev.clientY<r.top||ev.clientX>r.right||ev.clientY>r.bottom)ev.target.close()
 }
})
panel.addEventListener('close',async()=>{
 if(panel.open)return
 stream.waiting='';followingList=false;cleanupReader();++previewGen
 processText()
 await flushNote()
 if(panel.open)return
 detail=null;randomMode=false
 if(page==='history'||page==='saved'||(page==='home'&&pref.unread))redraw()
 if(inMix()){continueBrowsing();refreshStatus();planFill()}
})
panel.addEventListener('input',ev=>{if(ev.target.id==='note')setNote(ev.target.value)})
document.addEventListener('input',ev=>{if(ev.target.id==='filter'){filter=ev.target.value;redraw(true)}})
$('#import').addEventListener('change',ev=>{importData(ev.target.files[0]);ev.target.value=''})
search.addEventListener('focus',()=>{closeMenu();if(db)searchUI()})
search.addEventListener('input',()=>searchUI())
search.addEventListener('keydown',searchKeys)
$('#box').addEventListener('focusout',ev=>{
 if(ev.relatedTarget&&!$('#box').contains(ev.relatedTarget))searchUI(false)
})
document.addEventListener('keydown',ev=>{
 if(!db||ev.metaKey||ev.ctrlKey||ev.altKey||ev.isComposing||modal.open)return
 const key=ev.key.toLowerCase()
 if(key==='escape'){
  stream.waiting='';stream.batch=false
  if(panel.open&&$('#lookup')){ev.preventDefault();closeLookup();return}
  if(panel.open&&panel.classList.contains('reading')){ev.preventDefault();focusReading();return}
  closeMenu();searchUI(false);return
 }
 if(['INPUT','TEXTAREA'].includes(ev.target.tagName))return
 if(panel.open&&key==='e'&&$('#readme-focus')&&!$('#readme-focus').hidden){ev.preventDefault();focusReading();return}
 if(!panel.open&&key==='/'){ev.preventDefault();search.focus();search.select();return}
 if(key==='q'||key==='r'){
  ev.preventDefault()
  if(!ev.repeat){
   flushNote();closeMenu();searchUI(false)
   if(key==='q')randomBack()
   else randomPick()
  }
  return
 }
 if(panel.open){
  if(key==='s'){ev.preventDefault();flushNote();toggleSave(detail.id)}
  if(['j','k','arrowright','arrowleft'].includes(key)){ev.preventDefault();flushNote();step(['j','arrowright'].includes(key)?1:-1)}
 }
})
window.addEventListener('scroll',()=>{$('.totop').hidden=scrollY<420;closeMenu()},{passive:true})
window.addEventListener('resize',closeMenu)
window.addEventListener('pagehide',()=>{
 viewBatch?.flush()
 if(notePending)fetch('/api/library',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'note',...notePending}),keepalive:true})
})
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden)viewBatch?.flush()
 if(!document.hidden&&db){
  try{
   await saveQueue
   lib=await api('library')
   if(!panel.open){if(page==='home')rollover();if(page==='words')renderWords(false,true);else if(page!=='search')redraw()}
  }catch{toast('本地服务已休眠，请双击桌面图标重新打开')}
 }
})


const compact=matchMedia('(max-width:900px)')
function sizeSearch(){search.placeholder=compact.matches?'搜领域 / 项目':'搜项目或领域，如艺术'}
compact.addEventListener('change',sizeSearch);sizeSearch()
