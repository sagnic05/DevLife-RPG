// --- NOTIFICATION & ANIMATION ENGINE ---
function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container');
    const notif = document.createElement('div');
    notif.classList.add('notification', type);
    notif.innerText = message;
    container.appendChild(notif);
    setTimeout(() => { notif.remove(); }, 3000);
}

function triggerArenaAnimation(animClass) {
    const arenaBox = document.getElementById('arena-box');
    arenaBox.classList.remove('anim-shake-red', 'anim-flash-green');
    void arenaBox.offsetWidth; 
    arenaBox.classList.add(animClass);
}

class Player {
    constructor() {
        this.level = 1;
        this.xp = 0;
        this.coins = 0;
        this.maxHp = 100;
        this.hp = 100;
        this.stats = { logic: 5, creativity: 5, speed: 5 };
        this.inventory = [];
        this.unlockedWorlds = ["Village", "HTML Kingdom", "Shop"];
        this.currentWorld = "Village";
        this.equippedTheme = "default"; 
    }

    addXP(amount) {
        this.xp += amount;
        this.checkLevelUp();
        this.saveData();
    }

    checkLevelUp() {
        const xpNeeded = this.level * 100;
        if (this.xp >= xpNeeded) {
            this.xp -= xpNeeded;
            this.level++;
            this.coins += 50;
            this.maxHp += 20; 
            this.hp = this.maxHp; 
            
            this.stats.logic += 2;
            this.stats.creativity += 1;
            this.stats.speed += 1;

            showNotification(`🎉 Level Up! You are now Level ${this.level}. Stats increased!`, 'success');
        }
    }

    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp < 0) this.hp = 0;
        updateUI();
    }

    saveData() {
        localStorage.setItem('devLifeRPG_save', JSON.stringify(this));
    }

    loadData() {
        const savedData = localStorage.getItem('devLifeRPG_save');
        if (savedData) {
            Object.assign(this, JSON.parse(savedData));
            if (!this.unlockedWorlds.includes('Shop')) this.unlockedWorlds.push('Shop');
        }
    }
}

const game = new Player();
game.loadData();

// --- PROFILE LOGIC ---
function openProfile() {
    document.getElementById('prof-logic').innerText = game.stats.logic;
    document.getElementById('prof-creativity').innerText = game.stats.creativity;
    document.getElementById('prof-speed').innerText = game.stats.speed;

    const invContainer = document.getElementById('prof-inventory');
    invContainer.innerHTML = ""; 
    
    if (game.inventory.length === 0) {
        invContainer.innerHTML = "<p>Your inventory is empty. Go buy something from the shop!</p>";
    } else {
        // Group multiple items (like potions) together visually
        const itemCounts = {};
        game.inventory.forEach(item => { itemCounts[item] = (itemCounts[item] || 0) + 1; });
        
        for (const [item, count] of Object.entries(itemCounts)) {
            const badge = document.createElement('div');
            badge.classList.add('inv-badge');
            const cleanName = item.replace(/_/g, ' ').toUpperCase();
            badge.innerText = count > 1 ? `${cleanName} (x${count})` : cleanName;
            invContainer.appendChild(badge);
        }
    }
    travelTo('Profile');
}

// --- SHOP & CONSUMABLE LOGIC ---
function applyTheme() {
    document.body.classList.remove('theme-retro', 'theme-cyberpunk', 'theme-light', 'theme-hacker', 'theme-block');
    if (game.equippedTheme !== "default") {
        document.body.classList.add(game.equippedTheme);
    }
}

function buyTheme(themeId, cost) {
    if (themeId === "default") {
        game.equippedTheme = "default";
        game.saveData(); applyTheme();
        showNotification("🎨 Default theme restored.", 'info');
        return;
    }
    if (game.inventory.includes(themeId)) {
        game.equippedTheme = themeId;
        game.saveData(); applyTheme();
        showNotification("🎨 Theme equipped!", 'success');
        return;
    }
    if (game.coins >= cost) {
        game.coins -= cost;
        game.inventory.push(themeId);
        game.equippedTheme = themeId;
        game.saveData(); updateUI(); applyTheme();
        showNotification("🛍️ Theme purchased and equipped!", 'success');
    } else {
        showNotification(`❌ Not enough coins! You need ${cost - game.coins} more.`, 'error');
    }
}

function buyItem(itemId, cost) {
    if (game.coins >= cost) {
        game.coins -= cost;
        game.inventory.push(itemId);
        game.saveData(); updateUI();
        showNotification("🧪 Potion added to your inventory!", 'success');
    } else {
        showNotification(`❌ Not enough coins! You need ${cost - game.coins} more.`, 'error');
    }
}

function buyEquipment(equipId, cost, statToBoost, boostAmount) {
    if (game.inventory.includes(equipId)) {
        showNotification("🛡️ You already own this equipment!", 'info'); return;
    }
    if (game.coins >= cost) {
        game.coins -= cost;
        game.inventory.push(equipId);
        game.stats[statToBoost] += boostAmount;
        game.saveData(); updateUI();
        showNotification(`👑 Equipment purchased! ${statToBoost.toUpperCase()} increased by ${boostAmount}!`, 'success');
    } else {
        showNotification(`❌ Not enough coins! You need ${cost - game.coins} more.`, 'error');
    }
}

function usePotion() {
    const potionIndex = game.inventory.indexOf('potion_syntax');
    if (potionIndex > -1) {
        game.inventory.splice(potionIndex, 1); // Remove 1 potion
        game.saveData();
        showNotification("🧪 You drank a Syntax Potion!", "success");
        
        // Inject the hint into the UI
        document.getElementById('challenge-desc').innerHTML += `<br><br><strong style="color:var(--accent-yellow);">💡 HINT:</strong> ${currentChallenge.hint}`;
        
        // Hide button if out of potions
        if (!game.inventory.includes('potion_syntax')) {
            document.getElementById('potion-btn').style.display = 'none';
        }
    }
}

// --- UI & NAVIGATION ---
function updateUI() {
    document.getElementById('ui-level').innerText = game.level;
    document.getElementById('ui-xp').innerText = game.xp;
    document.getElementById('ui-coins').innerText = game.coins;
    document.getElementById('ui-hp').innerText = game.hp; 
    const playerHpBar = document.getElementById('player-hp-bar');
    if (playerHpBar) { playerHpBar.max = game.maxHp; playerHpBar.value = game.hp; }
}

function trainLogic() { game.addXP(50); updateUI(); }

function travelTo(targetWorld) {
    if (game.unlockedWorlds.includes(targetWorld)) {
        document.getElementById(`location-${game.currentWorld}`).classList.remove('active');
        game.currentWorld = targetWorld;
        document.getElementById(`location-${game.currentWorld}`).classList.add('active');
        game.saveData();
    } else {
        showNotification("🔒 You haven't unlocked this area yet!", 'error');
    }
}

function initializeWorld() {
    document.querySelectorAll('.location').forEach(el => el.classList.remove('active'));
    document.getElementById(`location-${game.currentWorld}`).classList.add('active');
    updateUI(); applyTheme(); 
}
initializeWorld();


// ==========================================
// --- SMART DOM-VALIDATION ARENA ---
// ==========================================
let currentChallenge = null;
let currentChallengeId = null; 
let currentBossHp = 0;

const challenges = {
    'headings': {
        type: 'standard', title: "Challenge 1: The Headings",
        description: "Create an H1 tag that says 'Hello World'.",
        hint: "Don't forget to close your tag using &lt;/h1&gt;!",
        rewardXP: 100,
        validator: (userCode, doc) => {
            const h1 = doc.querySelector('h1');
            return h1 && h1.textContent.replace(/\s+/g, '').toLowerCase().includes('helloworld');
        }
    },
    'images': {
        type: 'standard', title: "Challenge 2: The Image",
        description: "Summon a visual element! Create a standard <img> tag.",
        hint: "An image tag is self-closing.",
        rewardXP: 120,
        validator: (userCode, doc) => { return doc.querySelector('img') !== null; }
    },
    'boss1': {
        type: 'boss', bossName: "The Broken Document", title: "BOSS: The Broken Document",
        description: "The boss attacks! Defend by creating a paragraph tag <p> containing the word 'Shield'.",
        hint: "A paragraph is a block of text wrapped in &lt;p&gt; and &lt;/p&gt; tags.",
        bossMaxHp: 50, bossDamage: 30, rewardXP: 300, rewardCoins: 100,
        validator: (userCode, doc) => {
            const p = doc.querySelector('p');
            return p && p.textContent.toLowerCase().includes('shield');
        }
    },
    'boss2': {
        type: 'boss', bossName: "The Chaos Designer", title: "BOSS: The Chaos Designer",
        description: "The layout is crumbling! Type 'display: flex;' to block the attack.",
        hint: "Ensure you use a colon (:) between the property and value, and close with a semicolon (;).",
        bossMaxHp: 100, bossDamage: 40, rewardXP: 500, rewardCoins: 250,
        validator: (userCode, doc) => {
            return userCode.replace(/\s+/g, '').toLowerCase().includes('display:flex');
        }
    },
    'js_var': {
        type: 'standard', title: "Challenge 1: The Data Store",
        description: "JavaScript City needs memory! Create a variable named 'power' and set it to 100.",
        hint: "Use the 'let' or 'const' keyword, followed by the variable name, an equals sign, and the number.",
        rewardXP: 200,
        validator: (userCode, doc) => {
            const cleanCode = userCode.replace(/\s+/g, '');
            return cleanCode.includes('letpower=100') || cleanCode.includes('constpower=100') || cleanCode.includes('varpower=100');
        }
    },
    'boss3': {
        type: 'boss', bossName: "The Infinite Loop", title: "BOSS: The Infinite Loop",
        description: "Logic incoming! Defend by writing a for-loop that runs exactly 5 times. (e.g. for(let i=0; i<5; i++))",
        hint: "A standard loop looks like: for (let i = 0; i < 5; i++) {}",
        bossMaxHp: 150, bossDamage: 50, rewardXP: 1000, rewardCoins: 500,
        validator: (userCode, doc) => {
            const cleanCode = userCode.replace(/\s+/g, '');
            // We check for the strict signature of a 5-step loop
            return cleanCode.includes('for(leti=0;i<5;i++)') || cleanCode.includes('for(letx=0;x<5;x++)');
        }
    }
};

function startChallenge(challengeId) {
    currentChallengeId = challengeId;
    currentChallenge = challenges[challengeId];
    
    document.getElementById('challenge-title').innerText = currentChallenge.title;
    document.getElementById('challenge-desc').innerHTML = currentChallenge.description; // using innerHTML in case we inject hints
    
    // Show Potion button if they own one
    const potionBtn = document.getElementById('potion-btn');
    if (game.inventory.includes('potion_syntax')) {
        potionBtn.style.display = 'inline-block';
    } else {
        potionBtn.style.display = 'none';
    }

    document.getElementById('code-input').value = ""; 
    const iframe = document.getElementById('code-output');
    iframe.contentDocument.open();
    iframe.contentDocument.write("");
    iframe.contentDocument.close();

    const battleHud = document.getElementById('battle-hud');
    if (currentChallenge.type === 'boss') {
        battleHud.style.display = 'flex';
        document.getElementById('boss-name').innerText = currentChallenge.bossName;
        currentBossHp = currentChallenge.bossMaxHp;
        const bossBar = document.getElementById('boss-hp-bar');
        bossBar.max = currentChallenge.bossMaxHp;
        bossBar.value = currentBossHp;
        updateUI(); 
    } else {
        battleHud.style.display = 'none';
    }

    document.getElementById(`location-${game.currentWorld}`).classList.remove('active');
    document.getElementById('location-Arena').classList.add('active');
}

function fleeArena() {
    document.getElementById('location-Arena').classList.remove('active');
    document.getElementById(`location-${game.currentWorld}`).classList.add('active');
}

function runCode() {
    const userCode = document.getElementById('code-input').value;
    const iframe = document.getElementById('code-output');
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    doc.write(userCode);
    doc.close();
}

function submitCode() {
    const userCode = document.getElementById('code-input').value;
    const iframe = document.getElementById('code-output');
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    
    runCode();

    const isCorrect = currentChallenge.validator(userCode, doc);
    
    if (isCorrect) {
        triggerArenaAnimation('anim-flash-green');

        if (currentChallenge.type === 'boss') {
            currentBossHp -= 50; 
            document.getElementById('boss-hp-bar').value = currentBossHp;
            
            if (currentBossHp <= 0) {
                showNotification(`💥 You defeated ${currentChallenge.bossName}! (+${currentChallenge.rewardXP} XP)`, 'success');
                
                if (currentChallengeId === 'boss1' && !game.unlockedWorlds.includes('CSS Forest')) {
                    game.unlockedWorlds.push('CSS Forest');
                    setTimeout(() => showNotification("🌟 New Area Unlocked: CSS Forest!", 'info'), 500);
                }
                if (currentChallengeId === 'boss2' && !game.unlockedWorlds.includes('JavaScript City')) {
                    game.unlockedWorlds.push('JavaScript City');
                    setTimeout(() => showNotification("⚡ New Area Unlocked: JavaScript City!", 'info'), 500);
                }

                game.addXP(currentChallenge.rewardXP);
                game.coins += currentChallenge.rewardCoins;
                updateUI();
                setTimeout(() => fleeArena(), 800); 
            } else {
                showNotification("⚔️ Direct hit! The boss takes damage!", 'info');
            }
        } else {
            showNotification(`🎉 Success! (+${currentChallenge.rewardXP} XP)`, 'success');
            game.addXP(currentChallenge.rewardXP);
            updateUI();
            setTimeout(() => fleeArena(), 800);
        }

    } else {
        triggerArenaAnimation('anim-shake-red');

        // NEW MECHANIC: Check if logic stat reduces damage
        if (currentChallenge.type === 'boss') {
            // High logic gives a slight damage reduction!
            let damageTaken = currentChallenge.bossDamage - Math.floor(game.stats.logic / 2);
            if (damageTaken < 5) damageTaken = 5; // Minimum 5 damage

            showNotification(`❌ Incorrect! ${currentChallenge.bossName} attacks you for ${damageTaken} damage!`, 'error');
            game.takeDamage(damageTaken);
            
            if (game.hp <= 0) {
                setTimeout(() => showNotification("💀 You have been defeated! Fleeing the arena to recover...", 'error'), 500);
                game.hp = game.maxHp; 
                updateUI();
                setTimeout(() => fleeArena(), 1000);
            }
        } else {
            showNotification("❌ The code is broken! Try again.", 'error');
        }
    }
}